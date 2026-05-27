# Integrations

## Database

| Type | Technology | Connection | Notes |
|---|---|---|---|
| Document (NoSQL) | MongoDB | via Mongoose ODM | main data store for animals, donors, photos |

Connection string expected via environment variable (e.g. `MONGODB_URI`).

## Code Quality

| System | Purpose | Config |
|---|---|---|
| SonarQube | static analysis, quality gate | `sonar-project.properties`; server at `SONAR_URL` env var |

Source: `.env`, `sonar-project.properties`

## Email

| Purpose | Integration type | Status |
|---|---|---|
| Contact / notifications related to adoption requests | External email service (provider TBD) | planned, not in scope for FEATURE-001 |

Source: `.makuco/architecture/tech_stack_context.md`

## External APIs

None in scope for FEATURE-001 (no maps, CEP lookup, or social integrations per spec).

Source: `.makuco/specs/module_001_animais/feature_001_listagem_animais/spec_context.md` (Escopo Negativo)

## Infrastructure

| Item | Technology | Notes |
|---|---|---|
| Containerization | Docker | all services containerized |
| Cloud | not defined | planned but not configured |
| CI/CD | not defined | not configured yet |
