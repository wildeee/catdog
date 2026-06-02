# TASK-CATDOG-007 — Testes do backend admin (service + controller auth)

**Root**: `src/backend/`
**Branch**: `feature/TASK-CATDOG-007-backend-tests`
**Spec**: `.makuco/specs/module_001_animais/feature_002_painel_administrativo/spec_context.md`
**Part**: 7 de 7 — Testes Backend
**Generated**: 2026-06-01

---

## Context

Esta TASK cobre os testes unitários do backend criado nas TASKs 001–004, atingindo a cobertura mínima de 80% exigida pelo SonarQube gate. O padrão de teste existente é `animal.service.spec.ts` (Vitest + `vi.mock`). Testes de controller usam `supertest` contra a instância `app` exportada de `index.ts`.

---

## Scope

**In:**
- Criar `src/backend/src/domains/admin/auth/admin-auth.service.spec.ts` — testes unitários do service de auth
- Criar `src/backend/src/domains/admin/animals/admin-animal.service.spec.ts` — testes unitários do service de CRUD admin
- Criar `src/backend/src/domains/admin/auth/admin-auth.controller.spec.ts` — testes de integração dos endpoints de login/logout via supertest
- Instalar `supertest` e `@types/supertest` como devDependencies

**Out:**
- Testes do domínio público `animals/` — não modificar `animal.service.spec.ts`
- Testes de upload de foto (TASK-004) — fora do escopo de cobertura MVP
- Testes de frontend — cobertos eventualmente em task separada

---

## Files

| Action | Path | Why (≤5 words) |
|---|---|---|
| `create` | `src/backend/src/domains/admin/auth/admin-auth.service.spec.ts` | testes unitários auth service |
| `create` | `src/backend/src/domains/admin/animals/admin-animal.service.spec.ts` | testes unitários CRUD service |
| `create` | `src/backend/src/domains/admin/auth/admin-auth.controller.spec.ts` | testes integração endpoints auth |

---

## Implementation

### `admin-auth.service.spec.ts` *(create)*

**Reference pattern**: `src/backend/src/domains/animals/animal.service.spec.ts` (Vitest + `vi.mock`, `describe/it/expect`, `beforeEach` com `vi.clearAllMocks()`)

**Differences from reference**:
- Mockar `bcryptjs` com `vi.mock('bcryptjs')` — não executar hash real nos testes
- Cenários obrigatórios:
  - `verifyAdminCredentials('admin', 'admin')` com `bcrypt.compare` mockado para `true` → retorna `true`
  - `verifyAdminCredentials('admin', 'errada')` com `bcrypt.compare` mockado para `false` → retorna `false`
  - `verifyAdminCredentials('outro', 'qualquer')` → retorna `false` sem chamar `bcrypt.compare` (guard clause)
- Setar `process.env.ADMIN_USERNAME = 'admin'` e `process.env.ADMIN_PASSWORD_HASH = '$hash'` no `beforeEach`

### `admin-animal.service.spec.ts` *(create)*

**Reference pattern**: `animal.service.spec.ts` — mesmo padrão de `vi.mock('./admin-animal.repository')`

**Differences from reference**:
- Mock factory `makeAnimal` inclui `donor` com `phone: '(41) 99999-0000'`
- Cenários obrigatórios:
  - `createAnimal` com `photos: []` → lança `ValidationException('Adicione ao menos uma foto para continuar.')`
  - `createAnimal` com 1 foto → chama repository `create` e retorna o animal
  - `updateAnimal` com `photos: []` → lança `ValidationException`
  - `updateAnimal` com fotos → chama repository `update`
  - `deleteAnimal` com ID inexistente (`repository.remove` retorna `null`) → lança `NotFoundException`
  - `deleteAnimal` com ID válido → chama `repository.remove` e retorna sem erro
  - `listAllAnimals` → delega ao repository sem filtros

### `admin-auth.controller.spec.ts` *(create)*

Sem referência direta no codebase — primeiro teste de controller via supertest.

Setup:
```typescript
import request from 'supertest';
import { app } from '../../../index';
import * as adminAuthService from './admin-auth.service';

vi.mock('./admin-auth.service');
```

Cenários obrigatórios:
- `POST /api/admin/auth/login` com `{ username: 'admin', password: 'admin' }` e `verifyAdminCredentials` mockado para `true` → `200` com `Set-Cookie` header
- `POST /api/admin/auth/login` com `verifyAdminCredentials` mockado para `false` → `401 { message: 'Usuário ou senha incorretos.' }`
- `DELETE /api/admin/auth/session` sem sessão → `200` (logout idempotente)
- `GET /api/admin/animals` sem sessão → `401` (via `requireAdminSession`)

Para o teste do `GET /api/admin/animals` sem sessão, não é necessário mockar o repository — o middleware `requireAdminSession` deve barrar antes.

---

## Acceptance Criteria

- [ ] `vitest run --coverage` com cobertura ≥ 80% em `admin-auth.service.ts` e `admin-animal.service.ts`.
- [ ] Todos os cenários descritos passam sem erro.
- [ ] `POST /api/admin/auth/login` com credenciais válidas retorna `200` no teste de integração.
- [ ] `POST /api/admin/auth/login` com credenciais inválidas retorna `401`.
- [ ] `GET /api/admin/animals` sem sessão retorna `401` no teste de integração.
- [ ] Nenhum teste conecta ao MongoDB real — repositórios são mockados com `vi.mock`.
- [ ] SonarQube gate passa (zero bloqueadores, cobertura OK).

---

## Dependencies

- **Requires**: TASK-CATDOG-002, TASK-CATDOG-003 (código a ser testado já existe)
- **Blocks**: nenhuma (última TASK do plano)