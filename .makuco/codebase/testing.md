# Testing

## Framework

| Layer | Tool | Status |
|---|---|---|
| Backend unit/integration | Vitest | planned, not yet configured |
| Frontend unit/component | Vitest | planned, not yet configured |
| E2E | not defined | not in scope for MVP |

Source: `.makuco/architecture/tech_stack_context.md`

## Coverage Requirement

- Minimum **80% coverage** on modified/created classes.
- Zero security issues at Blocker or Critical severity (SonarQube gate).

Source: spec Critérios de Aceite — Qualidade de código

## Test File Convention

- Co-located with source: `animal.service.spec.ts` next to `animal.service.ts`.
- Naming pattern: `*.spec.ts`.

## Test Types Expected for FEATURE-001

| Type | Scope |
|---|---|
| Unit | AnimalService filter logic, seed idempotency |
| Component | AnimalCard rendering, PhotoCarousel navigation logic |
| Integration | AnimalRepository queries against in-memory MongoDB (e.g. `mongodb-memory-server`) |

## Mocking

Not yet defined. Expected: Vitest built-in mocking for services; `mongodb-memory-server` for repository tests.

## Quality Gate

SonarQube at `sonar-project.properties`. Gate must pass before merge:
- No blockers/criticals.
- Coverage ≥ 80% on changed files.
