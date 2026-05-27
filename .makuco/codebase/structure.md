# Structure

## Project Type

Monorepo with explicit frontend/backend separation inside `src/`. Both services share the same repository and are containerized via Docker.

Source: `src/` directory layout observed; `.makuco/architecture/architecture_definition_context.md`

## Top-Level Layout

```
catdog/
├── src/
│   ├── frontend/       # Vue 3 + Vuetify SPA
│   └── backend/        # Node.js REST API
├── .makuco/            # Makuco project knowledge and specs
├── .claude/            # Claude Code agents and skills
├── .env                # Environment variables (SonarQube connection)
├── sonar-project.properties
├── MAKUCO.md
└── .gitignore
```

## Frontend (`src/frontend/`)

Not yet scaffolded. Expected structure when initialized:

```
frontend/
├── src/
│   ├── components/     # reusable Vue components
│   ├── views/          # page-level components mapped to routes
│   ├── router/         # Vue Router configuration
│   ├── stores/         # Pinia stores (state management)
│   ├── composables/    # shared composition functions
│   ├── services/       # API call abstractions (axios/fetch wrappers)
│   └── assets/         # static assets
├── public/
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Backend (`src/backend/`)

Not yet scaffolded. Expected structure when initialized:

```
backend/
├── src/
│   ├── domains/        # business domains (animals, donors, photos)
│   │   └── [domain]/
│   │       ├── [domain].controller.ts
│   │       ├── [domain].service.ts
│   │       ├── [domain].repository.ts
│   │       └── [domain].schema.ts   # Mongoose schema
│   ├── shared/         # cross-cutting utilities (error handling, validation)
│   ├── config/         # environment config, DB connection
│   └── index.ts        # application entry point
├── tsconfig.json
└── package.json
```

## Path Aliases

Not yet configured. Planned: `~/` → `src/` in both frontend and backend `tsconfig.json`.

Source: `MAKUCO.md` (Key Patterns section)

## Entry Points

| Service | Entry Point |
|---|---|
| Backend | `src/backend/src/index.ts` |
| Frontend | `src/frontend/index.html` (Vite) |
