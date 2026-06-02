# TASK-CATDOG-005 — Frontend: rotas admin, navigation guard e store de autenticação

**Root**: `src/frontend/`
**Branch**: `feature/TASK-CATDOG-005-frontend-admin-router-auth`
**Spec**: `.makuco/specs/module_001_animais/feature_002_painel_administrativo/spec_context.md`
**Part**: 5 de 7 — Frontend Auth e Roteamento
**Generated**: 2026-06-01

---

## Context

O frontend não tem rotas admin nem controle de sessão. Esta TASK cria o Pinia store `useAdminAuthStore` (login/logout/estado de autenticação), o serviço HTTP `admin-auth.service.ts`, as rotas `/admin/*` no Vue Router e o `beforeEach` navigation guard que redireciona para `/admin/login` quando não autenticado. RN-09: a URL `/admin` não é linkada em nenhuma parte da interface pública — nenhum link deve ser adicionado ao `App.vue` ou views públicas.

---

## Scope

**In:**
- Criar `src/frontend/src/services/admin-auth.service.ts` — chamadas HTTP a `/api/admin/auth/login` e `/api/admin/auth/session`
- Criar `src/frontend/src/stores/adminAuthStore.ts` — Pinia store com `isAuthenticated`, `login()`, `logout()`
- Modificar `src/frontend/src/router/index.ts` — adicionar rotas `/admin/login`, `/admin`, `/admin/animals/new`, `/admin/animals/:id/edit` e navigation guard
- Criar `src/frontend/src/views/admin/AdminLoginView.vue` — view placeholder (implementação completa em TASK-006)
- Criar `src/frontend/src/views/admin/AdminListView.vue` — view placeholder
- Criar `src/frontend/src/views/admin/AdminAnimalFormView.vue` — view placeholder

**Out:**
- Implementação de conteúdo das views admin (TASK-006)
- `App.vue` — não adicionar links para `/admin`
- Views públicas — não modificar

---

## Files

| Action | Path | Why (≤5 words) |
|---|---|---|
| `create` | `src/frontend/src/services/admin-auth.service.ts` | chamadas HTTP de auth |
| `create` | `src/frontend/src/stores/adminAuthStore.ts` | estado de sessão admin |
| `modify` | `src/frontend/src/router/index.ts` | rotas e guard admin |
| `create` | `src/frontend/src/views/admin/AdminLoginView.vue` | view placeholder login |
| `create` | `src/frontend/src/views/admin/AdminListView.vue` | view placeholder listagem |
| `create` | `src/frontend/src/views/admin/AdminAnimalFormView.vue` | view placeholder formulário |

---

## Implementation

### `admin-auth.service.ts` *(create)*

**Reference pattern**: `src/frontend/src/services/animal.service.ts` (padrão fetch + response.ok guard).

**Differences from reference**:
- `login(username: string, password: string): Promise<void>` — `POST /api/admin/auth/login` com `{ username, password }` no body JSON; lança `Error('Usuário ou senha incorretos.')` se `!response.ok`
- `logout(): Promise<void>` — `DELETE /api/admin/auth/session`; ignora erros silenciosamente (sessão já pode não existir)
- `checkSession(): Promise<boolean>` — `GET /api/admin/animals` com `credentials: 'include'`; retorna `true` se `200`, `false` se `401`; usado pelo store no `init()`
- Todas as chamadas usam `credentials: 'include'` (necessário para o cookie de sessão ser enviado/recebido)

### `adminAuthStore.ts` *(create)*

**Reference pattern**: `src/frontend/src/stores/animalStore.ts` (padrão Pinia composition API).

**Differences from reference**:
- State: `isAuthenticated = ref(false)`, `loading = ref(false)`, `error = ref<string | null>(null)`
- `init(): Promise<void>` — chama `checkSession()` e seta `isAuthenticated`; chamado no `beforeEach` do router uma única vez
- `login(username, password): Promise<void>` — chama `adminAuthService.login()`; seta `isAuthenticated = true` em sucesso; captura erro e seta `error`
- `logout(): Promise<void>` — chama `adminAuthService.logout()`; seta `isAuthenticated = false`

### `router/index.ts` *(modify)*

**Reference pattern**: rotas existentes no mesmo arquivo.

**Changes**:
- Adicionar 4 rotas no array (lazy-load com `() => import(...)`):
  ```typescript
  { path: '/admin/login', name: 'admin-login', component: () => import('../views/admin/AdminLoginView.vue'), meta: { requiresAuth: false } },
  { path: '/admin', name: 'admin-list', component: () => import('../views/admin/AdminListView.vue'), meta: { requiresAuth: true } },
  { path: '/admin/animals/new', name: 'admin-animal-new', component: () => import('../views/admin/AdminAnimalFormView.vue'), meta: { requiresAuth: true } },
  { path: '/admin/animals/:id/edit', name: 'admin-animal-edit', component: () => import('../views/admin/AdminAnimalFormView.vue'), meta: { requiresAuth: true } },
  ```
- Adicionar `meta: { requiresAuth: false }` à rota 404 existente para não disparar o guard
- Adicionar navigation guard com `router.beforeEach`:
  ```typescript
  router.beforeEach(async (to) => {
    const adminAuthStore = useAdminAuthStore();
    if (!adminAuthStore.isAuthenticated) {
      await adminAuthStore.init();
    }
    if (to.meta.requiresAuth && !adminAuthStore.isAuthenticated) {
      return { name: 'admin-login' };
    }
    if (to.name === 'admin-login' && adminAuthStore.isAuthenticated) {
      return { name: 'admin-list' };
    }
  });
  ```
- Usar `useAdminAuthStore` importado de `~/stores/adminAuthStore`

### Views placeholder *(create)*

Cada view placeholder é um `.vue` mínimo (sem `<script>` ou apenas `<script setup lang="ts">` vazio) com `<template><div><!-- implementado em TASK-006 --></div></template>`. Isso permite que o router e o guard sejam testáveis antes da TASK-006.

---

## Acceptance Criteria

- [ ] **Given** URL `/admin` acessada sem sessão, **When** navigation guard executa, **Then** Vue Router redireciona para `/admin/login`.
- [ ] **Given** URL `/admin/login` acessada com sessão válida (backend retorna 200), **When** guard executa, **Then** redireciona para `/admin`.
- [ ] **Given** `adminAuthStore.login('admin', 'admin')` chamado com backend rodando, **When** resolvido, **Then** `isAuthenticated === true` e cookie de sessão presente no browser.
- [ ] **Given** `adminAuthStore.logout()` chamado, **When** resolvido, **Then** `isAuthenticated === false`.
- [ ] **Given** `adminAuthStore.login()` chamado com senha errada, **When** resolvido, **Then** `error` no store contém mensagem e `isAuthenticated === false`.
- [ ] `App.vue` — nenhum link `<RouterLink>` para `/admin` presente (RN-09).
- [ ] `tsc --noEmit` no frontend sem erros após as alterações.

---

## Authorization

- Navigation guard (`meta.requiresAuth: true`) redireciona para `/admin/login` quando `isAuthenticated === false`.
- Backend sempre valida a sessão independentemente — o guard é apenas UX; a segurança real está no `requireAdminSession` do backend (TASK-002).

---

## Dependencies

- **Requires**: TASK-CATDOG-002 (endpoints `/api/admin/auth/login` e `/api/admin/auth/session` disponíveis)
- **Blocks**: TASK-CATDOG-006 (views admin dependem do store e rotas criados aqui)