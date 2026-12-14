# TA002: Fix Broken Featured Project Reference

- **Status**: `Draft`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: None
- **Related Docs**: [P004: Projects Showcase & Interactive Gallery](../../PRDs/P004-projects-showcase-and-interactive-gallery.md), [T003: Static Typed Data Layer & Client State](../../TDRs/T003-static-typed-data-layer-and-client-state.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Fix the broken `portfolioData.showcase.featuredProject.projectId` reference in `src/data/portfolioData.ts` from `"ecommerce-nestjs"` to `"grabit-marketplace"` so `Grabit` is properly recognized as the featured project across `ClientHero` and `ProjectsSection`.

## Why

The flagship project was renamed to `"grabit-marketplace"`, leaving `"ecommerce-nestjs"` pointing to a non-existent project ID (`P004` Observed Drift, `T003` Observed Drift). Because of the mismatch, `ClientHero` logs a dev fallback warning and `ProjectsSection` never renders the full-width `Featured Project` card in the `"All"` view (`P004` Confirmed Decision #6).

## How

### Approach
1. Update `portfolioData.showcase.featuredProject.projectId` in `src/data/portfolioData.ts` from `"ecommerce-nestjs"` to `"grabit-marketplace"`.
2. Apply any owner-confirmed adjustment to the project display order in `portfolioData.projects` once the open question below is resolved.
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
- [ ] Clicking the Featured Delivery badge in `ClientHero` scrolls to and highlights `Grabit` with zero dev console warnings.
- [ ] In `ProjectsSection` (`All` filter), `Grabit` renders as the horizontal 12-column card with the `Featured Project` pill.
- [ ] `npm run lint` and `npm run build` pass cleanly (plus `npm run typecheck` once `TA001` is `Done`).

## Open Questions

- `P004` Confirmed Decision #6 states that visual Full-Stack projects should be ordered first, while `src/data/portfolioData.ts` currently orders `Grabit` (Full-Stack) first, `Rivu` (Frontend) second, and `Forthmark` (Full-Stack) third. Should `Forthmark` move ahead of `Rivu`, or should the current order (`Grabit`, `Rivu`, `Forthmark`) stay as-is?
