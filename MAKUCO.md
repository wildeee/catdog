# MAKUCO.md

This file provides project-specific guidance for Makuco agents.

## What is CatDog?

CatDog (by Wilde) is a platform for publishing and discovering dogs and cats available for adoption.
It replaces informal social media channels with a single organized site where any visitor can browse animals, see donor contact data, and start the adoption process — no registration required.
Uses Vue 3 + Vuetify (frontend), Node.js + TypeScript (backend), MongoDB via Mongoose, all containerized with Docker.

## Tech Stack

- **Frontend**: Vue 3, Vuetify, TypeScript, Vite
- **Backend**: Node.js, TypeScript, Express (or Fastify — TBD)
- **Database**: MongoDB (Mongoose ODM)
- **Testing**: Vitest (unit + component)
- **Quality**: SonarQube (project key: `catdog-wilde`)
- **Infrastructure**: Docker

## Architecture

- Layered monolith: public SPA + REST API.
- Backend entry: `src/backend/src/index.ts`
- Frontend entry: `src/frontend/index.html`
- Domains in `src/backend/src/domains/` — each has controller / service / repository / schema.
- Vue pages in `src/frontend/src/views/`; state in Pinia stores.
- Public routes require no authentication. Admin area protected (out of scope for FEATURE-001).

## Code Rules

1. **No `any` type** — always use precise TypeScript types.
2. **English in code**, Portuguese (BR) in UI text and messages.
3. **Early return / guard clause** — no nested `if` blocks; no `else` after return/throw.
4. **No primitive obsession** — wrap domain values with meaningful types.
5. **Path alias** `~/` maps to `src/` in all tsconfig files.
6. **REST API**: plural noun, kebab-case paths (`/api/animals`, `/api/animals/:id`).
7. **Test coverage**: minimum 80% on modified files; SonarQube gate must pass.

## Design System

Vuetify — used for layout, form controls, cards, dialogs, and responsive grid.
Custom theme: green and white (identity defined, not yet implemented in code).

## Key Patterns

- Filter state reflected in URL query string (Vue Router query params).
- Mongoose domain schemas co-located with repository and service per domain folder.
- Seed script must be idempotent (upsert by unique identifier, not insert-only).
- Animal must have at least 1 photo to appear in public listing (enforced at query level).
- Donor data exposed publicly: name and city only — no email or phone on any public endpoint.
