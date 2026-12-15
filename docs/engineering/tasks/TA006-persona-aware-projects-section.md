# TA006: Make `ProjectsSection` Copy Persona-Aware

- **Status**: `Done`
- **Last Groomed**: `2026-12-14`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA001](./TA001-add-strict-typescript-typechecking.md) (`Done`), [TA003](./TA003-centralize-editable-copy-in-portfolio-data.md) (`Done`)
- **Related Docs**: [P003: Dual-View Persona Experience](../../PRDs/P003-dual-view-persona-experience.md), [P004: Projects Showcase & Interactive Gallery](../../PRDs/P004-projects-showcase-and-interactive-gallery.md), [T003: Static Typed Data Layer & Client State](../../TDRs/T003-static-typed-data-layer-and-client-state.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Extend `ProjectsSection` and `src/data/portfolioData.ts` so each project card supports an optional `VIEW_TECHNICAL` (`recruiter`) description that automatically falls back to the plain-language `VIEW_SHOWCASE` (`client` / `curious`) description (`project.impact`) whenever no custom technical description is provided, while keeping the section eyebrow (`"Selected Work"`), heading (`"Projects with a point of view."`), and all projects visible and filterable in both views.

## Why

Currently `ProjectsSection` renders the same client-oriented `project.impact` text for every persona, missing the dual-view opportunity to show technical architecture proof to recruiters without bleeding jargon into client-facing views (`P003` Confirmed Decision #5).

## How

### Approach
1. Extend the `Project` interface in `src/data/portfolioData.ts` with an optional `technicalImpact?: string` field for `VIEW_TECHNICAL`, keeping `impact: string` as the required plain-language showcase description for all 6 projects (no invented technical copy — projects omit `technicalImpact` until the owner provides custom text).
2. Import and call `usePersona()` from `src/context/PersonaContext.tsx` inside `src/components/sections/ProjectsSection.tsx`, and resolve each card's displayed description via:
   `const description = view === "VIEW_TECHNICAL" ? (project.technicalImpact?.trim() || project.impact) : project.impact;`
   so omitted or blank `technicalImpact` values fall back cleanly to `project.impact`, and `view === null` (SSR/prerender or direct load) renders `project.impact` without hydration mismatch.
3. Keep the `ProjectsSection` eyebrow (`"Selected Work"`) and heading (`"Projects with a point of view."`) shared across both views, and preserve all existing category filters (`All`, `Full-Stack`, `Backend`, `Frontend`), asymmetric 12-column Bento layout, `ProjectGalleryModal` lightbox, and `focus-project` custom event behavior.
4. Update the observed drift / implementation notes in `docs/PRDs/P003-dual-view-persona-experience.md` once complete.

### Likely Affected Files
- `src/data/portfolioData.ts`
- `src/components/sections/ProjectsSection.tsx`
- `docs/PRDs/P003-dual-view-persona-experience.md`

### Blast Radius & Guardrails
- **Verified Callers & Consumers**: `ProjectsSection` is mounted exclusively in `src/pages/PortfolioHome.tsx`. `portfolioData.projects` is also read by `ClientHero.tsx` (featured project lookup), `CaseStudyPage.tsx` (project links lookup), and `src/utils/seo.ts` (`getCaseStudySeo` repo lookup) — adding optional `technicalImpact?: string` is strictly additive and causes zero breaking changes.
- **SSR & Hydration**: `src/entry-server.tsx` renders inside `PersonaProvider` with initial `view === null`; evaluating `view === "VIEW_TECHNICAL"` renders `project.impact` consistently during SSR and initial client hydration.
- **Persona & Content Boundaries**:
  - Keep **all** projects visible and filterable in both `VIEW_SHOWCASE` and `VIEW_TECHNICAL` (`P004`).
  - Keep `client` and `curious` identical in `VIEW_SHOWCASE` (`P003`).
  - Never invent or auto-fill `technicalImpact` strings, and never bleed backend/architecture jargon into `VIEW_SHOWCASE` (`AGENTS.md`, `P003`).
- **Out of Scope**:
  - Do **not** alter `ExperienceTimeline` or `TechStackBento` (`P003`).
  - Do **not** touch `ProjectsSection`'s wiggle animation/pill spring (`TA010`) or dark-mode wiggle glow shadow (`TA011`).

### Verification
- [x] `Project` in `src/data/portfolioData.ts` exposes optional `technicalImpact?: string` while keeping `impact: string` required and unchanged for all 6 projects.
- [x] In `VIEW_SHOWCASE` (`client` / `curious`) and when `view === null` (SSR/prerender), every project card renders `project.impact`.
- [x] In `VIEW_TECHNICAL` (`recruiter`), a project card renders `project.technicalImpact` when a non-empty string is provided, and falls back cleanly to `project.impact` when `technicalImpact` is omitted or whitespace-only.
- [x] The section eyebrow (`"Selected Work"`) and heading (`"Projects with a point of view."`) remain unchanged across both views, and all 6 projects remain filterable across `All`, `Full-Stack`, `Backend`, and `Frontend` with working lightbox modal and `focus-project` jump.
- [x] Verified in Dark Mode and Light Mode with zero hydration warnings; `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
