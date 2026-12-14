# TA003: Centralize Editable UI Copy in `portfolioData.ts`

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA001](./TA001-add-strict-typescript-typechecking.md)
- **Related Docs**: [P003: Dual-View Persona Experience](../../PRDs/P003-dual-view-persona-experience.md), [P006: Links Bio & Promo Reel Page](../../PRDs/P006-links-bio-and-promo-reel-page.md), [T003: Static Typed Data Layer & Client State](../../TDRs/T003-static-typed-data-layer-and-client-state.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Remove unused legacy fields from `src/data/portfolioData.ts` (`showcase.title`, `showcase.description`, `recruiter.metrics`, `experience[].achievements`) and centralize editable UI copy from `ClientHero`, `RecruiterHero`, `Footer`, and `/links` (tagline) into clean, strictly typed fields in `src/data/portfolioData.ts`.

## Why

Editable copy is currently hardcoded inside presentational components while stale, unused fields remain in `portfolioData.ts` — including technical text inside `showcase.title`/`showcase.description` that contradicts `ClientHero` (`P003` Observed Drift, `T003` Observed Drift). Centralizing editable content in `src/data/portfolioData.ts` restores a true single source of truth so UI components stay presentational and SEO/GEO generators can consume shared copy (`T003` Confirmed Decision #1).

## How

### Approach
1. Remove unused fields (`showcase.title`, `showcase.description`, `recruiter.metrics`, `experience[].achievements`) from `PortfolioData` interfaces and data object in `src/data/portfolioData.ts`.
2. Add typed data fields in `src/data/portfolioData.ts` for existing editable copy currently hardcoded in components:
   - `ClientHero`: eyebrow, headline, subtitle, and CTA labels.
   - `RecruiterHero`: eyebrow, subtitle, availability badge, location/timezone/start-availability logistics, and dossier subtitle.
   - `Footer`: brand tagline, colophon ("Built With") copy, location string, and portfolio repository URL.
   - `/links`: tagline (`"Your digital partner — from idea to launch."`), also consumable by `getLinksSeo()`.
3. Update `ClientHero.tsx`, `RecruiterHero.tsx`, and `Footer.tsx` to read this copy from `portfolioData.ts` without changing the rendered copy.
4. Normalize the indentation of the `rivu-social` project entry in `src/data/portfolioData.ts` to match the rest of the `projects` array.
5. Update the resolved drift notes in `docs/TDRs/T003-static-typed-data-layer-and-client-state.md` and `docs/engineering/architecture.md`.

### Likely Affected Files
- `src/data/portfolioData.ts`
- `src/components/hero/ClientHero.tsx`
- `src/components/hero/RecruiterHero.tsx`
- `src/components/footer/Footer.tsx`
- `docs/TDRs/T003-static-typed-data-layer-and-client-state.md`
- `docs/engineering/architecture.md`

### Guardrails
- Preserve existing approved copy verbatim — do **not** invent new marketing copy or re-enable `experience[].achievements` (`P001`).
- Do **not** introduce a CMS or database (`T003`, `database.md`).
- Keep `/links` visual refactor in [TA012](./TA012-align-links-page-with-design-system.md) and persona-specific `ProjectsSection`/`ContactSection` copy expansion in [TA006](./TA006-persona-aware-projects-section.md) and [TA007](./TA007-persona-aware-contact-section.md).

### Verification
- [x] Zero unused fields remain in `PortfolioData` interfaces (`showcase.title`, `showcase.description`, `recruiter.metrics`, `experience[].achievements` removed).
- [x] `ClientHero.tsx`, `RecruiterHero.tsx`, and `Footer.tsx` render identical visible copy sourced from `src/data/portfolioData.ts`.
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
