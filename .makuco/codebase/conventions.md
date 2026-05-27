# Conventions

## Language

- All source code (classes, methods, variables, filenames) uses **English**.
- UI text, error messages, documentation, and prompts are in **Portuguese (BR)**.

Source: `MAKUCO.md` (Key Patterns — "The project is in Portuguese (BR)")

## Naming

| Artifact | Convention | Example |
|---|---|---|
| Vue components | PascalCase | `AnimalCard.vue`, `PhotoCarousel.vue` |
| View files | PascalCase | `AnimalListView.vue`, `AnimalDetailView.vue` |
| TypeScript files | kebab-case | `animal.service.ts`, `animal.repository.ts` |
| Pinia stores | camelCase | `useAnimalStore.ts` |
| Composables | `use` prefix + camelCase | `useAnimalFilters.ts` |
| REST endpoints | plural noun, kebab-case | `/api/animals`, `/api/animals/:id` |
| Mongoose schemas | PascalCase + `Schema` | `AnimalSchema`, `DonorSchema` |

## TypeScript Rules

- **No `any` type** — always use precise typing.
- No implicit `any` (strict mode expected).

Source: `MAKUCO.md` (Code Rules)

## File Organization

- Backend: co-locate controller, service, repository, and schema per domain.
- Frontend: co-locate `*.spec.ts` test files next to source files (expected Vitest convention).
- Types/interfaces declared close to usage or in a `types.ts` per domain.

## Import Patterns

- Path alias `~/` → `src/` (configured in `tsconfig.json`).
- Prefer named imports over default where possible.

Source: `MAKUCO.md` (Key Patterns)

## Code Style

- Functional style preferred in Vue composables and services.
- Early return / guard clause pattern to reduce nesting (Object Calisthenics Rule 1).
- No `else` after a return/throw (Object Calisthenics Rule 2).

Source: `.claude/skills/makuco-code-practices/SKILL.md`

## Linting & Formatting

Not yet configured. Expected: ESLint + Prettier (or Biome) for both frontend and backend.

## Commit Convention

Not yet enforced. Conventional Commits format recommended.
