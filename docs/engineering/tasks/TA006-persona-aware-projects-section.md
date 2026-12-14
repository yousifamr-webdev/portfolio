# TA006: Make `ProjectsSection` Copy Persona-Aware

- **Status**: `Draft`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA001](./TA001-add-strict-typescript-typechecking.md), [TA003](./TA003-centralize-editable-copy-in-portfolio-data.md)
- **Related Docs**: [P003: Dual-View Persona Experience](../../PRDs/P003-dual-view-persona-experience.md), [P004: Projects Showcase & Interactive Gallery](../../PRDs/P004-projects-showcase-and-interactive-gallery.md), [T003: Static Typed Data Layer & Client State](../../TDRs/T003-static-typed-data-layer-and-client-state.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Extend `ProjectsSection` and `src/data/portfolioData.ts` so each project card displays plain-language, outcome-oriented copy in `VIEW_SHOWCASE` (`client` / `curious`) and concise technical engineering highlights in `VIEW_TECHNICAL` (`recruiter`), while keeping all projects visible and filterable in both views.

## Why

Currently `ProjectsSection` renders the same client-oriented `project.impact` text for every persona, missing the dual-view opportunity to show technical architecture proof to recruiters without bleeding jargon into client-facing views (`P003` Confirmed Decision #5).

## How

### Approach
1. Extend the `Project` type in `src/data/portfolioData.ts` to store separate showcase (`VIEW_SHOWCASE`) and technical (`VIEW_TECHNICAL`) descriptions for each project once owner copy/preferences below are confirmed.
2. Read the active `view` from `usePersona()` inside `src/components/sections/ProjectsSection.tsx` and render the matching description per view.
3. Preserve all existing category filters (`All`, `Full-Stack`, `Backend`, `Frontend`), asymmetric Bento layout, lightbox gallery modal, and `focus-project` event behavior in both views.
4. Update observed drift notes in `docs/PRDs/P003-dual-view-persona-experience.md` once complete.

### Likely Affected Files
- `src/data/portfolioData.ts`
- `src/components/sections/ProjectsSection.tsx`
- `docs/PRDs/P003-dual-view-persona-experience.md`

### Guardrails
- Keep **all** projects visible and filterable in both `VIEW_SHOWCASE` and `VIEW_TECHNICAL` (`P004`).
- Keep `client` and `curious` identical in `VIEW_SHOWCASE` (`P003`).
- Never bleed backend/architecture jargon into `VIEW_SHOWCASE` copy (`AGENTS.md`, `P003`).
- Do **not** alter `ExperienceTimeline` or `TechStackBento` (`P003`).

### Verification
- [ ] Switching between `Potential client` / `Just curious` and `Recruiter` updates project descriptions immediately between plain-language client impact and technical engineering highlights.
- [ ] All projects remain visible and filterable across `All`, `Full-Stack`, `Backend`, and `Frontend` in both views.
- [ ] Verified in Dark Mode and Light Mode; `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.

## Open Questions

- Should we draft concise `VIEW_TECHNICAL` engineering highlights for all 6 projects strictly from their verified `stack` and existing `portfolioData.ts` descriptions for your approval, or would you like to provide specific technical highlights for each project?
- Should the `ProjectsSection` eyebrow (`"Selected Work"`) and heading (`"Projects with a point of view."`) stay shared across both views, or adapt per persona?
