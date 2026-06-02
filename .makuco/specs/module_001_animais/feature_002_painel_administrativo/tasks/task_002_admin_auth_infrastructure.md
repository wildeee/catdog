# TASK-CATDOG-002 — Infraestrutura de autenticação admin (sessão + bcrypt)

**Root**: `src/backend/`
**Branch**: `feature/TASK-CATDOG-002-admin-auth-infrastructure`
**Spec**: `.makuco/specs/module_001_animais/feature_002_painel_administrativo/spec_context.md`
**Part**: 2 de 7 — Autenticação
**Generated**: 2026-06-01

---

## Context

O backend não tem nenhum mecanismo de sessão ou hash de senha. Esta TASK instala `express-session` + `bcryptjs`, cria o serviço de autenticação admin com credenciais fixas hashed, monta o router de auth (`POST /api/admin/auth/login`, `DELETE /api/admin/auth/session`) e o middleware `requireAdminSession` reutilizado em TASK-003. RNF-02: senha nunca armazenada em texto claro — o hash bcrypt é gerado e embutido em tempo de build/configuração (variável de ambiente ou constante interna).

---

## Scope

**In:**
- Instalar `express-session`, `bcryptjs` e seus tipos (`@types/express-session`, `@types/bcryptjs`)
- Criar `src/backend/src/shared/session.ts` — configuração do middleware `express-session`
- Criar `src/backend/src/domains/admin/auth/admin-auth.service.ts` — lógica de verificação de credenciais
- Criar `src/backend/src/domains/admin/auth/admin-auth.controller.ts` — router com `POST /login` e `DELETE /session`
- Criar `src/backend/src/shared/middleware/require-admin-session.ts` — middleware de proteção de rotas
- Modificar `src/backend/src/index.ts` — registrar `sessionMiddleware` e o router `/api/admin/auth`
- Adicionar `SESSION_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH` ao `.env` e documentar no `.env.example` (se existir)
- Estender `express-session` via module augmentation para adicionar `adminAuthenticated: boolean` ao tipo `SessionData`

**Out:**
- Rotas públicas `/api/animals/*` — não adicionar nenhum middleware de auth
- Lógica de CRUD de animais (TASK-003)
- Upload de fotos (TASK-004)

---

## Ubiquitous Language

| Business Term | Code Mapping |
|---|---|
| Sessão admin | `req.session.adminAuthenticated: boolean` |
| Credenciais fixas | `ADMIN_USERNAME` + `ADMIN_PASSWORD_HASH` lidos de `process.env` |
| Hash de senha | bcryptjs `bcrypt.compare(plainPassword, hash)` |

---

## Files

| Action | Path | Why (≤5 words) |
|---|---|---|
| `create` | `src/backend/src/shared/session.ts` | configurar express-session middleware |
| `create` | `src/backend/src/shared/middleware/require-admin-session.ts` | guard de rotas admin |
| `create` | `src/backend/src/domains/admin/auth/admin-auth.service.ts` | lógica de verificação de credenciais |
| `create` | `src/backend/src/domains/admin/auth/admin-auth.controller.ts` | endpoints login e logout |
| `modify` | `src/backend/src/index.ts` | registrar session middleware e router auth |

---

## Implementation

### `shared/session.ts` *(create)*

Exporta função `createSessionMiddleware()` que retorna o middleware configurado:
```typescript
import session from 'express-session';

export function createSessionMiddleware() {
  return session({
    secret: process.env.SESSION_SECRET ?? 'catdog-dev-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 8 * 60 * 60 * 1000, // 8h
    },
  });
}
```
Module augmentation para tipagem (no mesmo arquivo ou em `src/backend/src/types/session.d.ts`):
```typescript
declare module 'express-session' {
  interface SessionData {
    adminAuthenticated?: boolean;
  }
}
```

### `shared/middleware/require-admin-session.ts` *(create)*

Segue o padrão de middleware Express existente em `animal.controller.ts` (NextFunction). Retorna `401` com `{ message: 'Não autenticado.' }` quando `req.session.adminAuthenticated !== true`. Não redireciona — o frontend é responsável pelo redirect (RNF-01 é responsabilidade da navigation guard Vue).

### `domains/admin/auth/admin-auth.service.ts` *(create)*

Sem referência direta no codebase — padrão novo de domínio admin.
- Exporta função `verifyAdminCredentials(username: string, password: string): Promise<boolean>`
- Lê `ADMIN_USERNAME` e `ADMIN_PASSWORD_HASH` de `process.env`; senão usa fallbacks de desenvolvimento
- Usa `bcrypt.compare(password, hash)` — nunca compara texto claro
- Retorna `false` imediatamente se `username !== ADMIN_USERNAME` (guard clause, sem compare desnecessário)

Para gerar o hash inicial em desenvolvimento, o agente de implementação deve documentar no arquivo o comando one-liner:
```
// Para gerar ADMIN_PASSWORD_HASH: node -e "require('bcryptjs').hash('admin', 10).then(console.log)"
```

### `domains/admin/auth/admin-auth.controller.ts` *(create)*

**Reference pattern**: `src/backend/src/domains/animals/animal.controller.ts` (padrão Router Express + try/catch + next(error)).

**Differences from reference**:
- `POST /login`: lê `{ username, password }` do `req.body`; chama `verifyAdminCredentials`; se válido seta `req.session.adminAuthenticated = true` e responde `200 { message: 'Autenticado com sucesso.' }`; se inválido `401 { message: 'Usuário ou senha incorretos.' }`
- `DELETE /session`: destrói `req.session` via `req.session.destroy()` e responde `200 { message: 'Sessão encerrada.' }`
- Não expõe detalhes de qual campo está errado (username vs password)

### `index.ts` *(modify)*

**Reference pattern**: linhas existentes `app.use(cors())`, `app.use(express.json())`, `app.use('/api/animals', animalRouter)`.

**Changes**:
- Importar `createSessionMiddleware` de `~/shared/session`
- Importar `adminAuthRouter` de `~/domains/admin/auth/admin-auth.controller`
- Adicionar `app.use(createSessionMiddleware())` **antes** de qualquer router
- Adicionar `app.use('/api/admin/auth', adminAuthRouter)` após o session middleware e antes de `app.use('/api/animals', animalRouter)`

---

## Acceptance Criteria

- [ ] **Given** `POST /api/admin/auth/login` com `{ username: 'admin', password: 'admin' }`, **When** chamado, **Then** resposta `200` e cookie de sessão presente no response header.
- [ ] **Given** `POST /api/admin/auth/login` com senha incorreta, **When** chamado, **Then** `401` com `{ message: 'Usuário ou senha incorretos.' }`.
- [ ] **Given** sessão válida no cookie, **When** `DELETE /api/admin/auth/session` chamado, **Then** `200` e sessão destruída (cookie expirado ou removido).
- [ ] **Given** requisição sem cookie de sessão, **When** `requireAdminSession` aplicado em qualquer rota, **Then** `401 { message: 'Não autenticado.' }`.
- [ ] **Given** `NODE_ENV=production`, **When** cookie criado, **Then** flag `secure: true` presente.
- [ ] `ADMIN_PASSWORD_HASH` nunca contém o texto `"admin"` em texto claro — apenas o hash bcrypt.
- [ ] `tsc --noEmit` sem erros após as alterações.

---

## API Notes

- **Endpoint login**: `POST /api/admin/auth/login`
  - **Input**: `{ username: string; password: string }` no body JSON
  - **Success**: `200` — `{ message: 'Autenticado com sucesso.' }` + `Set-Cookie` header
  - **Errors**: `401` — credenciais inválidas; `400` — campos ausentes no body

- **Endpoint logout**: `DELETE /api/admin/auth/session`
  - **Input**: cookie de sessão (header automático)
  - **Success**: `200` — `{ message: 'Sessão encerrada.' }`

---

## Dependencies

- **Requires**: nenhuma (independente de TASK-001)
- **Blocks**: TASK-CATDOG-003 (usa `requireAdminSession` nas rotas CRUD), TASK-CATDOG-005 (frontend faz chamada a estes endpoints)