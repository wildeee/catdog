# Architecture

## Pattern

**Layered monolith** with a clear public/admin boundary.

- Backend: domain-organized REST API (controllers → services → repositories → MongoDB via Mongoose).
- Frontend: Vue 3 SPA consuming the REST API; public pages are open, admin area is protected.

Source: `.makuco/architecture/architecture_definition_context.md`

## Layers

| Layer | Location | Responsibility |
|---|---|---|
| Presentation | `src/frontend/src/views/` | Vue pages and Vuetify UI |
| State | `src/frontend/src/stores/` | Pinia stores; client-side state |
| API client | `src/frontend/src/services/` | HTTP calls to backend |
| Controller | `src/backend/src/domains/*/controller.ts` | HTTP routing, request parsing |
| Service / Use case | `src/backend/src/domains/*/service.ts` | Business rules, orchestration |
| Repository | `src/backend/src/domains/*/repository.ts` | Mongoose queries |
| Schema | `src/backend/src/domains/*/schema.ts` | Mongoose document definitions |

## Domain Organization

Business domains map directly to folders under `src/backend/src/domains/`:

- `animals` — AdoptableAnimal entity: name, type, sex, age, size, city, state, description, status, photos, donor ref
- `donors` — Donor entity: name, city
- `photos` — Photo entity: url, animalId (embedded in animal or separate collection TBD)

## API Style

REST. Frontend consumes the backend via `src/frontend/src/services/`.

## Data Flow (read path — listing page)

```
Browser → Vue Router → view component
→ Pinia store (or direct service call)
→ frontend service (fetch/axios)
→ GET /api/animals?state=PR&city=Londrina&type=dog
→ AnimalController → AnimalService → AnimalRepository
→ MongoDB (Mongoose)
→ JSON response → store → reactive UI update
```

## Key Architectural Constraints

- Public routes require no authentication (visitor-anonymous access).
- Admin routes are protected (authentication out of scope for this feature).
- No SSR required for MVP phase.
- All services run in Docker containers.

Source: `.makuco/architecture/tech_restrictions_context.md`, `.makuco/overview/project_goal_context.md`
