# TASK-CATDOG-001 — Public Animal Listing for Adoption

**Root**: `src/`
**Branch**: `feature/TASK-CATDOG-001-listagem-animais-adocao`
**Spec**: `.makuco/specs/module_001_animais/feature_001_listagem_animais/spec_context.md`
**Part**: 1 of 1 — Full feature (backend + frontend + seed)
**Generated**: `2026-05-27`

---

## Context

First feature of the CatDog platform: a public, unauthenticated listing of available animals for adoption with filters (state, city, type) reflected in the URL, a detail page with photo carousel and donor data, and an idempotent seed.
The entire codebase is being created from scratch — `src/backend/` and `src/frontend/` are empty directories.
The critical constraint is RN-05: only animals with at least 1 photo and status `available` appear on any public endpoint.

---

## Scope

**In:**
- Mongoose schemas for `AdoptableAnimal` (photos embedded) and `Donor`
- Backend REST endpoints: `GET /api/animals` (with filters) and `GET /api/animals/:id`
- Backend service to extract unique cities per state for the city filter (RN-02)
- Backend endpoint `GET /api/animals/states-cities` returning available states and their cities
- Idempotent seed script inserting 20–50 animals across at least 3 Brazilian states
- Frontend Vue Router setup with routes `/animals` and `/animals/:id`
- Pinia store for animal listing and filter state
- Frontend service (HTTP client) calling the backend
- `AnimalListView` — filter panel + responsive card grid
- `AnimalDetailView` — full detail + photo carousel + donor section
- `AnimalCard` component
- `AnimalFilters` component synchronized with URL query string
- `PhotoCarousel` component with swipe support on mobile
- `EmptyState` component (reusable)
- Unit tests for `AnimalService` (filter + RN-05 enforcement) and `AnimalFilters` composable (URL sync)

**Out:**
- Animal registration or editing (admin area)
- Adoption request form or donor contact (email/phone)
- Pagination or infinite scroll
- Photo upload
- Authentication or user accounts
- Admin area or any protected route
- Filters by breed, size, sex, or age range
- External API integrations (maps, CEP, social)

---

## Ubiquitous Language

| Business Term (PT) | Code Mapping |
|---|---|
| Animal para adoção | `AdoptableAnimal` (Mongoose model + TS interface) |
| Doador | `Donor` (Mongoose model + TS interface) |
| Foto | `Photo` (embedded sub-document in `AdoptableAnimal`) |
| Status disponível | `AnimalStatus.available` |
| Tipo cão / gato | `AnimalType.dog` / `AnimalType.cat` |
| Estado (UF) | `state` field — 2-letter uppercase string (`"PR"`, `"SP"`, `"MG"`) |
| Filtros ativos | URL query params: `?state=PR&city=Londrina&type=dog` |

---

## Files

| Action | Path | Why (≤5 words) |
|---|---|---|
| `create` | `src/backend/src/domains/donors/donor.schema.ts` | Donor Mongoose schema |
| `create` | `src/backend/src/domains/animals/animal.schema.ts` | AdoptableAnimal Mongoose schema |
| `create` | `src/backend/src/domains/animals/animal.repository.ts` | DB queries with filters |
| `create` | `src/backend/src/domains/animals/animal.service.ts` | business logic + city extraction |
| `create` | `src/backend/src/domains/animals/animal.controller.ts` | REST route handlers |
| `create` | `src/backend/src/shared/db.ts` | MongoDB connection helper |
| `create` | `src/backend/src/index.ts` | app entry point |
| `create` | `src/backend/src/domains/animals/animal.seed.ts` | idempotent seed script |
| `create` | `src/backend/src/domains/animals/animal.service.spec.ts` | service unit tests |
| `create` | `src/frontend/src/services/animal.service.ts` | HTTP calls to backend |
| `create` | `src/frontend/src/stores/animalStore.ts` | Pinia store for list + filters |
| `create` | `src/frontend/src/composables/useAnimalFilters.ts` | URL query param sync logic |
| `create` | `src/frontend/src/components/animals/AnimalCard.vue` | single animal card |
| `create` | `src/frontend/src/components/animals/AnimalFilters.vue` | filter panel |
| `create` | `src/frontend/src/components/animals/PhotoCarousel.vue` | photo carousel |
| `create` | `src/frontend/src/components/common/EmptyState.vue` | empty/no-results state |
| `create` | `src/frontend/src/views/AnimalListView.vue` | listing page |
| `create` | `src/frontend/src/views/AnimalDetailView.vue` | detail page |
| `create` | `src/frontend/src/router/index.ts` | Vue Router routes |
| `create` | `src/frontend/src/composables/useAnimalFilters.spec.ts` | composable unit tests |

---

## Implementation

### `donor.schema.ts` *(create)*

No reference pattern exists yet. Define from scratch.

- Mongoose Schema for `Donor` with fields: `name: string` (required), `city: string` (required).
- Export both the schema and the Mongoose model as `DonorModel`.
- No email, phone, or contact fields — RN-04 forbids exposing contact data on public endpoints.

### `animal.schema.ts` *(create)*

No reference pattern exists yet. Define from scratch.

- Enums (TypeScript `const enum` or plain `enum`):
  - `AnimalType`: `dog = "dog"`, `cat = "cat"`
  - `AnimalStatus`: `available = "available"`, `adopted = "adopted"`
  - `AnimalSex`: `male = "male"`, `female = "female"`
  - `AnimalSize`: `small = "small"`, `medium = "medium"`, `large = "large"`
- Photo sub-document schema: `{ url: string, order: number }` — no separate collection.
- `AdoptableAnimal` schema fields:
  - `name: string` (required)
  - `type: AnimalType` (required)
  - `status: AnimalStatus` (required, default `available`)
  - `sex: AnimalSex` (required)
  - `size: AnimalSize` (required)
  - `age: number` (months, required) — display logic in frontend: `< 12` → show months; `>= 12` → show years
  - `city: string` (required)
  - `state: string` (required, 2-letter uppercase)
  - `description: string` (optional)
  - `photos: [PhotoSchema]` (required, validate `photos.length >= 1`)
  - `donor: ObjectId` (ref `Donor`, required)
  - `slug: string` (required, unique) — used as idempotency key in seed
- Export `AdoptableAnimalModel`.

### `animal.repository.ts` *(create)*

No reference pattern exists yet.

- `findAvailable(filters: { state?: string; city?: string; type?: AnimalType }): Promise<AdoptableAnimal[]>`
  - Always filter: `status: AnimalStatus.available` AND `photos.0` exists (enforces RN-05 at query level using `{ 'photos.0': { $exists: true } }`).
  - Apply `state`, `city`, `type` filters only when provided.
  - Populate `donor` with fields `name city` only (never return full donor document — RN-04).
- `findById(id: string): Promise<AdoptableAnimal | null>`
  - Find by `_id`. Populate `donor` with `name city` only. Return `null` if not found.
- `findAvailableStatesCities(): Promise<{ state: string; cities: string[] }[]>`
  - Aggregate to return distinct states with their distinct cities where `status = available` and `photos.0` exists (RN-02).

### `animal.service.ts` *(create)*

No reference pattern exists yet.

- `listAvailableAnimals(filters)` — delegates to repository, returns animals.
- `getAnimalById(id: string)` — delegates to repository; throws `NotFoundException` (custom error with HTTP 404) when result is `null`.
- `getAvailableStatesCities()` — delegates to repository aggregation.
- No business logic beyond delegation and the 404 guard — all data filtering is repository-level.

### `animal.controller.ts` *(create)*

No reference pattern exists yet.

- `GET /api/animals` — reads query params `state`, `city`, `type`; calls `listAvailableAnimals`; returns 200 with array.
- `GET /api/animals/states-cities` — calls `getAvailableStatesCities`; returns 200 with `{ state, cities[] }[]`. **This route must be registered BEFORE `/api/animals/:id`** to avoid Express treating `states-cities` as an `:id` param.
- `GET /api/animals/:id` — calls `getAnimalById`; catches `NotFoundException` and returns 404 with `{ message: "Animal não encontrado." }`.
- No authentication middleware on any of these routes.

### `db.ts` *(create)*

- Single function `connectDatabase(uri: string): Promise<void>` using `mongoose.connect`.
- Called once in `index.ts` before starting the HTTP server.

### `index.ts` *(create)*

- Express app initialization.
- Register animal router at `/api/animals`.
- Call `connectDatabase` with `MONGODB_URI` env var.
- Start HTTP server on `PORT` env var (default `3000`).

### `animal.seed.ts` *(create)*

- Idempotent: for each animal in the dataset, use `AdoptableAnimalModel.findOneAndUpdate({ slug }, data, { upsert: true, new: true })`.
- Dataset: 20–50 animals (mix of dogs and cats), distributed across at least 3 states (e.g. `PR`, `SP`, `MG`).
- Each animal linked to a donor from a fictional donor dataset (upsert donors too by name+city).
- Each animal has 2–4 photo URLs pointing to royalty-free placeholder images (e.g. `https://placedog.net/400/300?id=N` for dogs, `https://placekitten.com/400/300` for cats).
- Executable as a standalone script: `ts-node src/backend/src/domains/animals/animal.seed.ts`.

### `animal.service.spec.ts` *(create)*

No reference pattern exists yet.

- Unit tests using Vitest.
- Mock `animal.repository.ts` entirely (no real DB).
- Test cases:
  - `listAvailableAnimals` with no filters returns all available animals.
  - `listAvailableAnimals` with `type=dog` returns only dogs.
  - `getAnimalById` with a valid ID returns the animal.
  - `getAnimalById` with unknown ID throws `NotFoundException`.

### `animal.service.ts` (frontend) *(create)*

No reference pattern exists yet.

- Thin HTTP client using `fetch` or `axios`.
- `fetchAnimals(filters: AnimalFilters): Promise<AdoptableAnimal[]>` — calls `GET /api/animals` with query params.
- `fetchAnimalById(id: string): Promise<AdoptableAnimal>` — calls `GET /api/animals/:id`; throws on 404.
- `fetchStatesCities(): Promise<StateCities[]>` — calls `GET /api/animals/states-cities`.
- Base URL from `import.meta.env.VITE_API_URL`.

### `animalStore.ts` *(create)*

Pinia store. No reference pattern exists yet.

- State: `animals: AdoptableAnimal[]`, `loading: boolean`, `error: string | null`, `statesCities: StateCities[]`.
- Actions: `loadAnimals(filters)` — calls frontend service, sets `animals` and `loading`; `loadStatesCities()`.
- No filter state stored here — filters live in the URL (managed by `useAnimalFilters`).

### `useAnimalFilters.ts` *(create)*

Composable. No reference pattern exists yet.

- Reads and writes `state`, `city`, `type` from/to Vue Router query params using `useRoute` and `useRouter`.
- Returns reactive `filters` object and `updateFilter(key, value)` function.
- When `state` changes, reset `city` to `undefined` (RN-02: city depends on state).
- Used by `AnimalFilters.vue` and `AnimalListView.vue`.

### `AnimalCard.vue` *(create)*

No reference pattern exists yet.

- Props: `animal: AdoptableAnimal`.
- Displays: main photo (`photos[0].url`) with `alt="[animal.name] - [type label]"` (accessibility RNF-02), name (truncated with CSS `text-overflow: ellipsis`), type label (PT: "Cão" / "Gata"), city + state, age (computed: months if `< 12`, years if `>= 12`), sex label (PT).
- Entire card is a `<RouterLink :to="'/animals/' + animal._id">` — no nested interactive elements.
- No delete or admin controls.

### `AnimalFilters.vue` *(create)*

No reference pattern exists yet.

- Uses `useAnimalFilters` composable for reading/writing URL query params.
- Three `<v-select>` fields: Estado (UF), Cidade (disabled until state is selected), Tipo.
- City options come from `statesCities` filtered by selected state — not a free-text input.
- Emits no custom events — all state changes go directly to URL via composable.
- Selecting a new state resets city selection (RN-02).
- Includes a "Limpar filtros" button that resets all three filters.

### `PhotoCarousel.vue` *(create)*

No reference pattern exists yet.

- Props: `photos: Photo[]`.
- Uses Vuetify `<v-carousel>` with `show-arrows="hover"`.
- When `photos.length === 1`: set `:show-arrows="false"` and hide delimiter dots (`hide-delimiters`).
- Each slide renders `<v-img :src="photo.url" :alt="'Foto ' + (index + 1)"`.
- Swipe on mobile handled natively by Vuetify `v-carousel` touch events — no additional library needed.

### `EmptyState.vue` *(create)*

No reference pattern exists yet.

- Props: `message: string`.
- Renders a centered block with an icon and the message text.
- Used for both "Nenhum animal encontrado com esses filtros." and "Nenhum animal disponível no momento. Volte em breve!".

### `AnimalListView.vue` *(create)*

No reference pattern exists yet.

- On mount: calls `store.loadStatesCities()` and `store.loadAnimals(currentFilters)`.
- Watches `filters` (from `useAnimalFilters`) — on change, calls `store.loadAnimals(filters)`.
- Layout: `<AnimalFilters>` above a responsive `<v-row>` grid of `<AnimalCard>` components.
- Responsive grid: `cols="12"` (mobile), `sm="6"` (tablet), `md="4"` (desktop), `lg="3"` (wide).
- Renders `<EmptyState>` when `store.animals.length === 0` and not loading.
- Message selection: if any filter is active → "Nenhum animal encontrado com esses filtros." else "Nenhum animal disponível no momento. Volte em breve!".
- Page `<title>` and `<meta name="description">` set via Vue `<Head>` or document manipulation (RNF-04).

### `AnimalDetailView.vue` *(create)*

No reference pattern exists yet.

- On mount: calls `store.getAnimalById(route.params.id)`.
- On 404 error from service: redirects to a 404 page or renders inline "Animal não encontrado." message.
- Layout sections:
  1. `<PhotoCarousel :photos="animal.photos">` at top.
  2. Animal metadata: name (h1), type, sex, age, size, city + state, description.
  3. Donor section: "Informações do Doador" heading, donor name and city — no email or phone (RN-04).
- No adoption form or contact button.

### `router/index.ts` *(create)*

No reference pattern exists yet.

- Route `/animals` → `AnimalListView` (lazy-loaded).
- Route `/animals/:id` → `AnimalDetailView` (lazy-loaded).
- Route `/:pathMatch(.*)*` → 404 component or redirect.
- Default redirect from `/` → `/animals`.

### `useAnimalFilters.spec.ts` *(create)*

No reference pattern exists yet.

- Vitest unit tests with mocked `useRoute` and `useRouter`.
- Test cases:
  - Initial state reads filters from mock route query.
  - `updateFilter('state', 'PR')` pushes correct query to router.
  - Changing state resets city to `undefined`.

---

## Acceptance Criteria

- [ ] **Given** the database is populated via seed, **When** `GET /api/animals` is called with no filters, **Then** only animals with `status = available` AND at least 1 photo are returned.
- [ ] **Given** available animals exist with type `dog` and `cat`, **When** `GET /api/animals?type=dog` is called, **Then** only dogs are returned.
- [ ] **Given** state `PR` is selected, **When** `GET /api/animals?state=PR&city=Londrina` is called, **Then** only animals from Londrina/PR are returned.
- [ ] **Given** no animal matches the filter combination, **When** the API returns an empty array, **Then** the frontend renders `EmptyState` with "Nenhum animal encontrado com esses filtros."
- [ ] **Given** the database has no available animals, **When** the listing page loads, **Then** `EmptyState` shows "Nenhum animal disponível no momento. Volte em breve!"
- [ ] **Given** active filters (state=PR, city=Londrina, type=dog), **When** the URL is copied and opened in a new tab, **Then** the same filtered listing is rendered.
- [ ] **Given** a valid animal ID, **When** `GET /api/animals/:id` is called, **Then** the response includes all animal fields plus donor `name` and `city` — no donor email or phone present in the response.
- [ ] **Given** an invalid animal ID, **When** `GET /api/animals/:id` is called, **Then** the backend returns HTTP 404 with `{ "message": "Animal não encontrado." }`.
- [ ] **Given** the detail page receives a 404, **When** rendered, **Then** the user sees "Animal não encontrado." without a JS crash.
- [ ] **Given** an animal with 4 photos, **When** the detail page loads, **Then** `PhotoCarousel` displays navigation arrows and delimiter dots, and clicking next cycles through photos.
- [ ] **Given** an animal with 1 photo, **When** the detail page loads, **Then** `PhotoCarousel` shows no navigation arrows and no delimiter dots.
- [ ] **Given** a mobile viewport, **When** the user swipes on `PhotoCarousel`, **Then** photos advance in swipe direction.
- [ ] **Given** a 375px viewport, **When** the listing page loads, **Then** cards are in a single column with no horizontal overflow and all filter fields are usable.
- [ ] **Given** a 1280px viewport, **When** the listing page loads, **Then** cards are in a 4-column grid.
- [ ] **Given** an empty database, **When** the seed script is run, **Then** between 20 and 50 animals are inserted across at least 3 states (`PR`, `SP`, `MG`), each with at least 1 photo and a linked donor.
- [ ] **Given** the seed has already run, **When** the seed script is run again, **Then** the total count of animals does not increase (idempotent upsert by `slug`).
- [ ] **Given** an animal name with more than 60 characters, **When** rendered in `AnimalCard`, **Then** the text is truncated with ellipsis without breaking the card layout.
- [ ] All animal images in `AnimalCard` and `PhotoCarousel` have descriptive `alt` attributes.
- [ ] `GET /api/animals/states-cities` returns before `/api/animals/:id` is matched by Express (route registration order verified).
- [ ] `AnimalService` unit tests pass with mocked repository; `useAnimalFilters` composable tests pass with mocked router.

---

## API Notes

- **Endpoint 1**: `GET /api/animals`
  - **Query params**: `state` (string, optional), `city` (string, optional), `type` (`"dog"` | `"cat"`, optional)
  - **Success**: `200` — `AdoptableAnimal[]` with `donor: { name, city }` populated
  - **Errors**: none expected (empty array when no results)

- **Endpoint 2**: `GET /api/animals/:id`
  - **Input**: `id` path param (MongoDB ObjectId string)
  - **Success**: `200` — single `AdoptableAnimal` with `donor: { name, city }` populated
  - **Errors**: `404` — `{ message: "Animal não encontrado." }`

- **Endpoint 3**: `GET /api/animals/states-cities`
  - **Input**: none
  - **Success**: `200` — `[{ state: string, cities: string[] }]`
  - **Errors**: none expected

---

## Dependencies

- **Requires**: none — this is the first feature of the platform; all files are net new.
- **Blocks**: future features that depend on `AdoptableAnimal` and `Donor` schemas (admin area, adoption form).
