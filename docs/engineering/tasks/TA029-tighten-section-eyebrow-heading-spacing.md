# TA029: Tighten Spacing Between `SectionEyebrow` and Headings

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA028](./TA028-remove-vertical-accent-bar-from-section-eyebrows.md)
- **Related Docs**: [P001](../../PRDs/P001-brand-differentiation-and-visual-identity.md), [Design System Tokens](../design-system/tokens.md), [Design System Usage](../design-system/usage.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Tighten and unify the top margin on all 7 headings immediately following `<SectionEyebrow>` (`ClientHero`, `RecruiterHero`, `ProjectsSection`, `ExperienceTimeline`, `TechStackBento`, `ContactSection`, and `CaseStudyPage` hero + not-found states) to `mt-2 sm:mt-2.5` (`8px` mobile / `10px` desktop), leaving `CaseStudyBodySection`'s numbered `01 · ...` headings unchanged at `mt-3`.

## Why

After removing the rounded pill borders/padding and vertical accent bar in [TA028](./TA028-remove-vertical-accent-bar-from-section-eyebrows.md), the legacy heading margins (`mt-3 sm:mt-4`, `mt-4`, `mt-4 sm:mt-5`, and `mt-5`) made bare eyebrows appear detached and inconsistent across sections. Standardizing all 7 `<SectionEyebrow>` headings to `mt-2 sm:mt-2.5` locks each eyebrow visually to its heading as one crisp editorial unit (`P001`).

## How

### Approach
1. Update the heading (`<h1>` / `<h2>`) immediately following `<SectionEyebrow>` in all 7 locations to use `mt-2 sm:mt-2.5`:
   - `src/components/hero/ClientHero.tsx` (`mt-5` → `mt-2 sm:mt-2.5`)
   - `src/components/hero/RecruiterHero.tsx` (`mt-5` → `mt-2 sm:mt-2.5`)
   - `src/components/sections/ProjectsSection.tsx` (`mt-3 sm:mt-4` → `mt-2 sm:mt-2.5`)
   - `src/components/sections/ExperienceTimeline.tsx` (`mt-4` → `mt-2 sm:mt-2.5`)
   - `src/components/sections/TechStackBento.tsx` (`mt-3 sm:mt-4` → `mt-2 sm:mt-2.5`)
   - `src/components/sections/ContactSection.tsx` (`mt-4 sm:mt-5` → `mt-2 sm:mt-2.5`)
   - `src/pages/CaseStudyPage.tsx` (`CaseStudyNotFound` and main hero `<h1>`: `mt-5` → `mt-2 sm:mt-2.5`; keep `CaseStudyBodySection` `<h2>` at `mt-3`).
2. Keep `docs/engineering/design-system/tokens.md` aligned with the `mt-2 sm:mt-2.5` spacing rule (synced during planning).

### Likely Affected Files
- `src/components/hero/ClientHero.tsx`
- `src/components/hero/RecruiterHero.tsx`
- `src/components/sections/ProjectsSection.tsx`
- `src/components/sections/ExperienceTimeline.tsx`
- `src/components/sections/TechStackBento.tsx`
- `src/components/sections/ContactSection.tsx`
- `src/pages/CaseStudyPage.tsx`

### Guardrails
- Do **not** alter `CaseStudyBodySection`'s numbered eyebrow `mt-3` spacing.
- Visually verify the tightened eyebrow-to-heading spacing in the browser across `/` and `/case-study/grabit` (Dark & Light Mode) before closing (`AGENTS.md`).

### Verification
- [x] All 7 `<SectionEyebrow>` headings render with crisp, unified `mt-2 sm:mt-2.5` clearance across `/` (Client & Recruiter views) and `/case-study/grabit` in both Dark Mode and Light Mode.
- [x] `CaseStudyBodySection` headings remain at `mt-3`.
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
