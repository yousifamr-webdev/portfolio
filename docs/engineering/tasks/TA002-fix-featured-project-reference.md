# TA002: Fix Broken Featured Project Reference

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: None
- **Related Docs**: [P004: Projects Showcase & Interactive Gallery](../../PRDs/P004-projects-showcase-and-interactive-gallery.md), [T003: Static Typed Data Layer & Client State](../../TDRs/T003-static-typed-data-layer-and-client-state.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Fix the broken `portfolioData.showcase.featuredProject.projectId` reference in `src/data/portfolioData.ts` from `"ecommerce-nestjs"` to `"grabit-marketplace"` so `Grabit` is properly recognized as the featured project across `ClientHero` and `ProjectsSection`, and reorder `portfolioData.projects` so all visual Full-Stack projects come first: `Grabit`, `Forthmark`, then `Rivu`.

## Why

The flagship project was renamed to `"grabit-marketplace"`, leaving `"ecommerce-nestjs"` pointing to a non-existent project ID (`P004` Observed Drift, `T003` Observed Drift). Because of the mismatch, `ClientHero` logs a dev fallback warning and `ProjectsSection` never renders the full-width `Featured Project` card in the `"All"` view (`P004` Confirmed Decision #6).

## How

### Approach
1. Update `portfolioData.showcase.featuredProject.projectId` in `src/data/portfolioData.ts` from `"ecommerce-nestjs"` to `"grabit-marketplace"`.
2. Move the `forthmark-laravel` entry ahead of `rivu-social` in `portfolioData.projects` (owner-confirmed order: `Grabit`, `Forthmark`, `Rivu`, per `P004` Confirmed Decision #6). Leave all remaining entries in their existing relative order.
3. Update the resolved drift note in `docs/PRDs/P004-projects-showcase-and-interactive-gallery.md`, `docs/TDRs/T003-static-typed-data-layer-and-client-state.md`, and `docs/engineering/architecture.md`.

### Likely Affected Files
- `src/data/portfolioData.ts`
- `docs/PRDs/P004-projects-showcase-and-interactive-gallery.md`
- `docs/TDRs/T003-static-typed-data-layer-and-client-state.md`
- `docs/engineering/architecture.md`

### Guardrails
- Do **not** hide any projects between `VIEW_SHOWCASE` and `VIEW_TECHNICAL` (`P004`).
- Do **not** add cover images to backend-only project cards (`social-app`, `sara7a-app`) (`P004`).

### Verification
- [x] Clicking the Featured Delivery badge in `ClientHero` scrolls to and highlights `Grabit` with zero dev console warnings.
- [x] In `ProjectsSection` (`All` filter), `Grabit` renders as the horizontal 12-column card with the `Featured Project` pill.
- [x] Projects render in the order `Grabit`, `Forthmark`, `Rivu`, followed by the remaining projects in their existing order.
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
