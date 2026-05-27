# Concerns

## Authentication & Authorization

- Public routes: no authentication required (visitor-anonymous access).
- Admin area: authentication required — out of scope for FEATURE-001.
- Backend must not expose donor contact details (email, phone) on any public endpoint.

Source: `.makuco/architecture/tech_restrictions_context.md`, spec RN-04

## Validation

- Backend: input validation for query parameters (`state`, `city`, `type`) — invalid `type` values return empty results, not errors.
- Only accepted `type` values: `"dog"` | `"cat"` (mapped from PT `"cão"` | `"gato"` at API boundary or kept in English internally).
- Frontend: filter values bound to `<select>` elements; no free-text injection risk.
- Validation library: not yet chosen (Zod or class-validator expected).

Source: spec RN-03, RNF-02

## Error Handling

- Backend: 404 when animal ID not found (`/api/animals/:id`).
- Frontend: dedicated 404 page for unknown animal routes.
- Global error handler to be defined (not yet implemented).

Source: spec HU-03 acceptance criteria

## Accessibility

- WCAG 2.1 AA baseline required.
- Images must have descriptive `alt` text.
- Color contrast minimum 4.5:1.
- Keyboard navigation required for filters and photo carousel.
- Touch targets minimum 44×44px.
- Carousel must respect `prefers-reduced-motion`.

Source: spec RNF-02; `.claude/skills/makuco-ux-practices/SKILL.md`

## Responsiveness

- Breakpoints: 320px, 375px, 768px, 1280px.
- No horizontal overflow at any breakpoint.
- Filter panel must be usable without horizontal scroll on mobile.

Source: spec RNF-01, HU-05

## URL State (Filter Persistence)

- Active filters reflected in URL query string: `?state=PR&city=Londrina&type=dog`.
- Vue Router query params drive filter state — listing is shareable and back-button compatible.

Source: spec RN-06, HU-02

## Performance

- No SSR required in MVP.
- Listing page must load visible content within 3 seconds on simulated 4G.
- Images from seed should be optimized (no large uncompressed photos).

Source: spec RNF-03

## SEO

- Semantic HTML structure required (title, meta description, appropriate heading hierarchy).
- Page must be statically indexable.

Source: spec RNF-04

## Logging

Not yet defined. Basic console logging expected during development.

## Caching

Not in scope for MVP.

## i18n

Not in scope. UI text is hardcoded in Portuguese (BR).
