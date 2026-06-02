# TASK-CATDOG-003 — CRUD admin de animais no backend

**Root**: `src/backend/`
**Branch**: `feature/TASK-CATDOG-003-admin-crud-animals-backend`
**Spec**: `.makuco/specs/module_001_animais/feature_002_painel_administrativo/spec_context.md`
**Part**: 3 de 7 — CRUD Admin Backend
**Generated**: 2026-06-01

---

## Context

O backend tem apenas endpoints públicos de leitura para animais. Esta TASK cria o domínio `admin/animals` com service, repository e controller que implementam listagem completa (todos os status), criação, edição e remoção — tudo protegido por `requireAdminSession` (TASK-002). A criação de animal envolve upsert de Donor com `phone` (TASK-001). Upload de fotos é tratado em TASK-004; aqui as `photos` chegam como array de `{ url, order }` já resolvido.

---

## Scope

**In:**
- Criar `src/backend/src/domains/admin/animals/admin-animal.repository.ts` — queries Mongoose admin (sem filtro de status, com phone do donor)
- Criar `src/backend/src/domains/admin/animals/admin-animal.service.ts` — regras de negócio (validação de ao menos 1 foto, geração de slug, status inicial "available")
- Criar `src/backend/src/domains/admin/animals/admin-animal.controller.ts` — router protegido com `requireAdminSession`
- Modificar `src/backend/src/index.ts` — registrar `/api/admin/animals`
- Criar interface `CreateAnimalInput` e `UpdateAnimalInput` em `src/backend/src/domains/admin/animals/admin-animal.types.ts`

**Out:**
- `src/backend/src/domains/animals/` (domínio público) — não modificar nenhum arquivo
- Upload de arquivos (TASK-004) — endpoints de foto são separados; aqui `photos` é recebido como array já populado com URLs
- Geração de URL de foto — responsabilidade de TASK-004

---

## Ubiquitous Language

| Business Term | Code Mapping |
|---|---|
| Doador de contato | `Donor` + campo `phone` (TASK-001) |
| Slug do animal | gerado automaticamente: `slugify(name + '-' + city + '-' + state)` em lowercase sem acentos |
| Status inicial | `AnimalStatus.available` (enum existente em `animal.schema.ts`) |

---

## Files

| Action | Path | Why (≤5 words) |
|---|---|---|
| `create` | `src/backend/src/domains/admin/animals/admin-animal.types.ts` | tipos de input do CRUD |
| `create` | `src/backend/src/domains/admin/animals/admin-animal.repository.ts` | queries admin (sem filtro status) |
| `create` | `src/backend/src/domains/admin/animals/admin-animal.service.ts` | regras de negócio admin |
| `create` | `src/backend/src/domains/admin/animals/admin-animal.controller.ts` | router protegido |
| `modify` | `src/backend/src/index.ts` | registrar rota admin animals |

---

## Implementation

### `admin-animal.types.ts` *(create)*

```typescript
import { AnimalSex, AnimalSize, AnimalType } from '../../animals/animal.schema';
import { Photo } from '../../animals/animal.schema';

export interface CreateAnimalInput {
  name: string;
  type: AnimalType;
  sex: AnimalSex;
  size: AnimalSize;
  age: number;
  city: string;
  state: string;
  description?: string;
  photos: Photo[];            // array com ao menos 1 item — validado no service
  donorName: string;
  donorCity: string;
  donorPhone: string;
}

export interface UpdateAnimalInput extends Partial<Omit<CreateAnimalInput, 'photos'>> {
  photos?: Photo[];
}
```

### `admin-animal.repository.ts` *(create)*

**Reference pattern**: `src/backend/src/domains/animals/animal.repository.ts`

**Differences from reference**:
- `findAll()`: retorna todos os animais (sem filtro de `status`), populando donor com `'name city phone'` (inclui phone — campo admin)
- `create(input: CreateAnimalInput)`: faz upsert de `Donor` por `{ name: input.donorName, city: input.donorCity }` com `phone`, depois cria `AdoptableAnimalModel` com `status: AnimalStatus.available`
- `update(id: string, input: UpdateAnimalInput)`: usa `findByIdAndUpdate` com `{ new: true, runValidators: true }`
- `remove(id: string)`: usa `findByIdAndDelete`; retorna `null` se não encontrado
- Importar `DonorModel` de `~/domains/donors/donor.schema`

### `admin-animal.service.ts` *(create)*

**Reference pattern**: `src/backend/src/domains/animals/animal.service.ts`

**Differences from reference**:
- `createAnimal(input: CreateAnimalInput)`: valida `input.photos.length >= 1` antes de chamar repository — lança `ValidationException` se falhar (ver abaixo); garante slug único via `generateSlug(name, city, state)` — função auxiliar pura exportada do mesmo arquivo
- `updateAnimal(id: string, input: UpdateAnimalInput)`: se `input.photos` presente, valida `>= 1` foto; lança `NotFoundException` se animal não encontrado após update
- `deleteAnimal(id: string)`: lança `NotFoundException` se `remove` retornar `null`
- `listAllAnimals()`: delega diretamente ao repository sem filtros adicionais

Criar `ValidationException` em `src/backend/src/shared/errors.ts` (adicionar à classe existente):
```typescript
export class ValidationException extends Error {
  public readonly statusCode = 422;
  constructor(message: string) {
    super(message);
    this.name = 'ValidationException';
    Object.setPrototypeOf(this, ValidationException.prototype);
  }
}
```

Função `generateSlug` — sem biblioteca externa, apenas `toLowerCase()` + `.replace(/[^a-z0-9]+/g, '-')` + trim de hífens nas bordas + sufixo com timestamp para unicidade em colisões.

### `admin-animal.controller.ts` *(create)*

**Reference pattern**: `src/backend/src/domains/animals/animal.controller.ts`

**Differences from reference**:
- Primeira linha do router: `router.use(requireAdminSession)` — protege todas as rotas deste arquivo
- `GET /` → `listAllAnimals()` → `200 animals[]`
- `POST /` → lê body como `CreateAnimalInput` → `createAnimal(input)` → `201 animal`
- `PUT /:id` → lê body como `UpdateAnimalInput` → `updateAnimal(id, input)` → `200 animal`
- `DELETE /:id` → `deleteAnimal(id)` → `204` sem body
- Tratar `ValidationException` → `422 { message }` além do `NotFoundException` existente → `404`

### `index.ts` *(modify)*

**Reference pattern**: `app.use('/api/admin/auth', adminAuthRouter)` adicionado em TASK-002.

**Changes**:
- Importar `adminAnimalRouter` de `~/domains/admin/animals/admin-animal.controller`
- Adicionar `app.use('/api/admin/animals', adminAnimalRouter)` logo após a linha do auth router

---

## Acceptance Criteria

- [ ] **Given** sessão válida, **When** `GET /api/admin/animals`, **Then** `200` com array de todos os animais (disponíveis e adotados), cada um com `donor.phone` presente.
- [ ] **Given** sessão válida e body com 1 foto, **When** `POST /api/admin/animals`, **Then** `201` com animal criado com `status: 'available'` e slug gerado automaticamente.
- [ ] **Given** sessão válida e body sem fotos (`photos: []`), **When** `POST /api/admin/animals`, **Then** `422 { message: 'Adicione ao menos uma foto para continuar.' }`.
- [ ] **Given** sessão válida, **When** `PUT /api/admin/animals/:id` com campos válidos, **Then** `200` com animal atualizado; alterações visíveis em `GET /api/animals` (listagem pública).
- [ ] **Given** sessão válida e `photos: []` no PUT, **When** chamado, **Then** `422`.
- [ ] **Given** sessão válida, **When** `DELETE /api/admin/animals/:id` com ID existente, **Then** `204` e animal ausente em `GET /api/animals`.
- [ ] **Given** sem sessão (sem cookie), **When** qualquer rota `/api/admin/animals/*`, **Then** `401`.
- [ ] `donor.phone` **nunca** aparece em `GET /api/animals` ou `GET /api/animals/:id` (rotas públicas inalteradas).

---

## API Notes

- `GET /api/admin/animals` — `200 AdoptableAnimal[]` (com `donor.phone`)
- `POST /api/admin/animals` — body: `CreateAnimalInput` — `201 AdoptableAnimal`
- `PUT /api/admin/animals/:id` — body: `UpdateAnimalInput` — `200 AdoptableAnimal`
- `DELETE /api/admin/animals/:id` — `204` sem body
- Erros: `401` sem sessão; `404` ID inexistente; `422` validação de foto

---

## Dependencies

- **Requires**: TASK-CATDOG-001 (`DonorAdmin` com phone), TASK-CATDOG-002 (`requireAdminSession` e `index.ts` com session middleware)
- **Blocks**: TASK-CATDOG-006 (frontend consome estas rotas), TASK-CATDOG-007 (testes deste service e controller)