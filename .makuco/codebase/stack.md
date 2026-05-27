# Stack

## Language & Runtime

| Item | Technology | Version | Notes |
|---|---|---|---|
| Main language | TypeScript | not defined yet | used in both frontend and backend |
| Runtime | Node.js | not defined yet | backend runtime |
| Package manager | npm | not defined yet | dependency management |

## Frameworks & Core Libraries

| Layer | Framework / Library | Version | Purpose |
|---|---|---|---|
| Backend | Node.js (Express or Fastify) | not defined yet | REST API and business rules |
| Frontend | Vue 3 | not defined yet | public-facing UI and admin area |
| UI / Components | Vuetify | not defined yet | component library, visual standardization |
| ORM / Data access | Mongoose | not defined yet | MongoDB schema modeling and access |
| Testing | Vitest | not defined yet | unit and component tests |

Source: `.makuco/architecture/tech_stack_context.md`, `.makuco/architecture/tech_restrictions_context.md`

## Database

| Type | Technology | Version | Use |
|---|---|---|---|
| Document (NoSQL) | MongoDB | not defined yet | animals, donors, photos storage |
| Cache | none planned | — | not in scope for MVP |

Source: `.makuco/architecture/tech_stack_context.md`

## Infrastructure

| Item | Technology | Notes |
|---|---|---|
| Containers | Docker | all services containerized |
| Cloud | not defined yet | cloud hosting planned |
| CI/CD | not defined yet | not configured yet |
| Monitoring | not defined yet | not configured yet |
| Code quality | SonarQube | `sonar-project.properties` present at root |

Source: `.makuco/architecture/tech_restrictions_context.md`, `sonar-project.properties`

## Development Tools

| Tool | Purpose |
|---|---|
| VS Code | primary IDE |
| Vitest | test runner |
| SonarQube | code quality gate (project key: `catdog-wilde`) |
