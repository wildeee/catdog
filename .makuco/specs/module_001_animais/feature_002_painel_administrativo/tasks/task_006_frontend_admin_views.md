# TASK-CATDOG-006 — Frontend: views do painel administrativo

**Root**: `src/frontend/`
**Branch**: `feature/TASK-CATDOG-006-frontend-admin-views`
**Spec**: `.makuco/specs/module_001_animais/feature_002_painel_administrativo/spec_context.md`
**Part**: 6 de 7 — Frontend Views Admin
**Generated**: 2026-06-01

---

## Context

As views placeholder de `/admin/login`, `/admin` e `/admin/animals/new|:id/edit` foram criadas em TASK-005. Esta TASK implementa o conteúdo funcional completo de cada view, o service HTTP `admin-animal.service.ts`, o store `useAdminAnimalStore` e o componente `AdminPhotoUpload.vue`. Toda a UI usa Vuetify 3 — seguir o mesmo padrão visual de `AnimalListView.vue` e `AnimalDetailView.vue`.

---

## Scope

**In:**
- Criar `src/frontend/src/services/admin-animal.service.ts` — CRUD HTTP para `/api/admin/animals` e upload para `/api/admin/photos/upload`
- Criar `src/frontend/src/stores/adminAnimalStore.ts` — Pinia store para lista admin e operações CRUD
- Criar `src/frontend/src/components/admin/AdminPhotoUpload.vue` — componente de upload/remoção de fotos
- Preencher `src/frontend/src/views/admin/AdminLoginView.vue`
- Preencher `src/frontend/src/views/admin/AdminListView.vue`
- Preencher `src/frontend/src/views/admin/AdminAnimalFormView.vue`
- Criar `src/frontend/src/types/admin.types.ts` — tipos de domínio admin (com phone, sem DonorPublic)

**Out:**
- Views e stores públicos — não modificar
- `App.vue` — não adicionar header/nav para admin
- `router/index.ts` — não modificar (rotas já criadas em TASK-005)

---

## Files

| Action | Path | Why (≤5 words) |
|---|---|---|
| `create` | `src/frontend/src/types/admin.types.ts` | tipos admin com phone |
| `create` | `src/frontend/src/services/admin-animal.service.ts` | chamadas CRUD e upload |
| `create` | `src/frontend/src/stores/adminAnimalStore.ts` | estado CRUD admin |
| `create` | `src/frontend/src/components/admin/AdminPhotoUpload.vue` | upload/remoção de fotos |
| `modify` | `src/frontend/src/views/admin/AdminLoginView.vue` | implementar view de login |
| `modify` | `src/frontend/src/views/admin/AdminListView.vue` | implementar listagem admin |
| `modify` | `src/frontend/src/views/admin/AdminAnimalFormView.vue` | implementar formulário |

---

## Implementation

### `admin.types.ts` *(create)*

**Reference pattern**: `src/frontend/src/types/animal.types.ts`

**Differences from reference**:
- Interface `DonorAdmin` inclui `phone: string` além de `name` e `city`
- Interface `AdoptableAnimalAdmin` estende a estrutura pública mas usa `DonorAdmin`
- Interface `CreateAnimalPayload` e `UpdateAnimalPayload` espelham os tipos do backend (`admin-animal.types.ts` de TASK-003)

### `admin-animal.service.ts` *(create)*

**Reference pattern**: `src/frontend/src/services/animal.service.ts`

**Differences from reference**:
- Todas as chamadas usam `credentials: 'include'` (cookie de sessão)
- `fetchAllAnimals(): Promise<AdoptableAnimalAdmin[]>` — `GET /api/admin/animals`
- `createAnimal(payload: CreateAnimalPayload): Promise<AdoptableAnimalAdmin>` — `POST /api/admin/animals`
- `updateAnimal(id: string, payload: UpdateAnimalPayload): Promise<AdoptableAnimalAdmin>` — `PUT /api/admin/animals/:id`
- `deleteAnimal(id: string): Promise<void>` — `DELETE /api/admin/animals/:id`
- `uploadPhoto(file: File): Promise<{ url: string }>` — `POST /api/admin/photos/upload` com `FormData` campo `photo`

### `adminAnimalStore.ts` *(create)*

**Reference pattern**: `src/frontend/src/stores/animalStore.ts` (composition API, loading/error pattern)

**Differences from reference**:
- State: `animals: ref<AdoptableAnimalAdmin[]>([])`, `loading`, `error`
- Operações: `loadAnimals()`, `createAnimal(payload)`, `updateAnimal(id, payload)`, `deleteAnimal(id)`
- `deleteAnimal` atualiza `animals.value` removendo localmente o item após sucesso (sem reload da lista)
- `createAnimal` faz push do novo animal retornado ao array local

### `AdminPhotoUpload.vue` *(create)*

Componente sem referência direta — padrão novo.

Props: `modelValue: Photo[]` (array de fotos atual), `minPhotos: number = 1`
Emits: `update:modelValue` com o novo array

Comportamento:
- Exibe as fotos atuais em linha (thumbnails `<v-img>` 80x80px) com botão de remoção individual (`mdi-close`)
- Remoção da última foto quando `modelValue.length === 1` exibe `<v-alert type="warning">O animal deve ter ao menos uma foto.</v-alert>` e não emite o evento de remoção
- Botão "Adicionar foto" (`<v-btn>` com `mdi-camera`) abre `<input type="file" accept="image/*" hidden>` via `ref`
- Ao selecionar arquivo: chama `adminAnimalService.uploadPhoto(file)`, ao receber URL emite `update:modelValue` com o novo array
- Durante upload: exibe `<v-progress-circular>` no slot do botão; desabilita o botão
- Erro de upload: exibe `<v-alert type="error">` com mensagem retornada pelo backend

### `AdminLoginView.vue` *(modify)*

**Reference pattern**: `src/frontend/src/views/AnimalListView.vue` (estrutura `<v-container>` + `<v-card>` centralizado)

**Differences from reference**:
- Formulário centralizado com `<v-card>` de largura máxima 400px
- Campos: `<v-text-field label="Usuário">` e `<v-text-field label="Senha" type="password">`
- Botão submit chama `adminAuthStore.login(username, password)` e em sucesso usa `router.push({ name: 'admin-list' })`
- Exibe `<v-alert type="error">` quando `adminAuthStore.error` não é null
- Validação de campos obrigatórios com `rules` do Vuetify antes de chamar o store

### `AdminListView.vue` *(modify)*

**Reference pattern**: `src/frontend/src/views/AnimalListView.vue` (estrutura `<v-container>` + `v-for`)

**Differences from reference**:
- Título: "Painel Administrativo"
- Botão "Cadastrar animal" (`<v-btn color="primary" :to="{ name: 'admin-animal-new' }">`) no topo
- Botão "Sair" (`<v-btn variant="text"`) no topo chama `adminAuthStore.logout()` e redireciona para `/admin/login`
- Lista usa `<v-data-table>` do Vuetify com colunas: Nome, Tipo, Cidade, Estado, Status
- Cada linha tem botões de ação: "Editar" (`router.push({ name: 'admin-animal-edit', params: { id } })`) e "Remover"
- "Remover" abre `<v-dialog>` de confirmação antes de chamar `adminAnimalStore.deleteAnimal(id)`
- Tipo exibido em PT-BR: `dog → Cachorro`, `cat → Gato`; Status: `available → Disponível`, `adopted → Adotado`
- Estado vazio: componente `<EmptyState>` existente com mensagem "Nenhum animal cadastrado ainda."

### `AdminAnimalFormView.vue` *(modify)*

View única para cadastro E edição — diferenciados por `route.name === 'admin-animal-edit'`.

**Reference pattern**: estrutura `<v-form>` do Vuetify com `<v-text-field>`, `<v-select>`, `<v-btn>`.

**Differences from reference**:
- Título dinâmico: "Cadastrar animal" ou "Editar animal" baseado na rota
- Ao montar em modo edição: carrega animal por ID via `GET /api/admin/animals` e pré-popula o formulário
- Campos com `<v-select>` para Tipo, Sexo, Porte (opções em PT-BR com valor em inglês para payload)
- Campo Estado: `<v-text-field>` com `maxlength="2"` e transform para uppercase via `@input`
- Campo Idade: `<v-text-field type="number" min="0">`
- Seção de fotos: usa `<AdminPhotoUpload v-model="form.photos" />`
- `<v-btn type="submit">` chama `adminAnimalStore.createAnimal()` ou `adminAnimalStore.updateAnimal()` conforme modo
- Em sucesso: exibe `<v-snackbar>` com mensagem "Animal cadastrado com sucesso." ou "Animal atualizado com sucesso." e redireciona para `/admin`
- Botão "Voltar" (`<v-btn variant="text" :to="{ name: 'admin-list' }">`)

---

## Acceptance Criteria

- [ ] **Given** admin na `/admin/login`, **When** preenche usuário/senha corretos e submete, **Then** redireciona para `/admin`.
- [ ] **Given** admin na `/admin/login`, **When** submete com senha errada, **Then** `<v-alert type="error">` exibido, permanece na tela.
- [ ] **Given** admin em `/admin`, **When** lista carregada, **Then** todos os animais (disponíveis e adotados) exibidos na tabela com colunas Nome, Tipo, Cidade, Estado, Status em PT-BR.
- [ ] **Given** lista vazia, **When** `loadAnimals()` retorna `[]`, **Then** `<EmptyState>` exibido com mensagem "Nenhum animal cadastrado ainda.".
- [ ] **Given** admin clica "Remover" e confirma, **When** `deleteAnimal()` resolve, **Then** animal removido da tabela sem reload de página e `<v-snackbar>` "Animal removido com sucesso." exibido.
- [ ] **Given** admin clica "Remover" e cancela o dialog, **Then** nenhuma chamada HTTP realizada e animal permanece na tabela.
- [ ] **Given** formulário de cadastro preenchido com 1 foto, **When** submete, **Then** `POST /api/admin/animals` chamado com `credentials: 'include'` e admin redirecionado para `/admin` com snackbar de sucesso.
- [ ] **Given** formulário sem foto, **When** `<AdminPhotoUpload>` com array vazio e form submetido, **Then** submissão bloqueada (sem chamada HTTP).
- [ ] **Given** `<AdminPhotoUpload>` com 1 foto, **When** admin tenta remover, **Then** alerta "O animal deve ter ao menos uma foto." exibido e foto permanece.
- [ ] **Given** formulário de edição, **When** montado com `:id` válido, **Then** todos os campos pré-populados com dados do animal existente.
- [ ] **Given** admin clica "Sair", **When** `logout()` resolve, **Then** redireciona para `/admin/login`.
- [ ] `tsc --noEmit` no frontend sem erros.

---

## Dependencies

- **Requires**: TASK-CATDOG-003 (endpoints CRUD), TASK-CATDOG-004 (endpoint upload), TASK-CATDOG-005 (store auth, rotas, views placeholder)
- **Blocks**: TASK-CATDOG-007 (testes das views e composables)