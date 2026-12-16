# TA037: Localize Case Studies (`/case-study/:slug`) in Egyptian Arabic

- **Status**: `Done`
- **Last Groomed**: `2026-12-15`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA032](./TA032-add-language-context-detection-and-rtl-sync.md), [TA034](./TA034-implement-rtl-layout-and-arabic-typography.md)
- **Related Docs**: [P007](../../PRDs/P007-case-studies-system.md), [P009](../../PRDs/P009-arabic-localization-and-rtl-experience.md), [T003](../../TDRs/T003-static-typed-data-layer-and-client-state.md)

---

## What

Localize the Case Studies system (`/case-study/:slug`) in natural Egyptian colloquial Arabic — including `CaseStudyPage` chrome (`Role`, `Timeline`, `Type`, `Tools`, `On this page`, `Decision / Why / Trade-off`, `Live project`, `Source`, bottom CTA, and `CaseStudyNotFound` 404 state), `MobileCaseStudyNav` (TOC drawer & back-to-top button), and full Egyptian Arabic editions of the `portfolio` and `grabit` case study articles in `src/data/caseStudies.ts` (keeping technical stack, architecture, and project names in English).

## Why

Per `P009`, Arabic support covers all routes including `/case-study/:slug`. Separating long-form case study authoring and reader chrome localization into its own task keeps the scope focused and independently verifiable from Homepage (`TA035`) and `/links` (`TA036`).

## How

### Approach
1. Extend `src/data/caseStudies.ts` with typed Egyptian Arabic fields (or localized variants keyed by `"en" | "ar"`) for both registered case studies (`portfolio` and `grabit`), preserving all factual decisions, metrics, image paths, slugs, and English technical/tool names (`React`, `TypeScript`, `Vite`, `NestJS`, `PostgreSQL`, `Grabit`, etc.).
2. Localize all UI chrome in `src/pages/CaseStudyPage.tsx` and `src/components/case-study/MobileCaseStudyNav.tsx` using `useLanguage()`:
   - Metadata labels (`Role`, `Timeline`, `Type`, `Tools`), external link labels (`Live project`, `Source`), `Back to projects`, sticky TOC heading (`On this page`), `Decision / Why / Trade-off` labels, bottom CTA card, mobile TOC drawer + back-to-top controls & `aria-label`s (`Mobile case study sections`, `Toggle table of contents`, `Back to top`), and `CaseStudyNotFound` state.
3. Verify RTL reading ergonomics:
   - Desktop sticky TOC (`On this page`) and scroll-spy highlighting work cleanly in RTL.
   - `MobileCaseStudyNav` drawer truncates long Arabic section titles cleanly without horizontal overflow (`TA022`).
   - Captioned figures, metric stats cards, and `Decision / Why / Trade-off` blocks stay balanced in both Dark and Light modes.

### Likely Affected Files
- `src/data/caseStudies.ts`
- `src/pages/CaseStudyPage.tsx`
- `src/components/case-study/MobileCaseStudyNav.tsx`

### Blast Radius & Guardrails
- **Grounded Facts Only (`P007`, `TA016`, `TA017`)**: Keep case studies concise, hybrid, and grounded strictly in confirmed docs (`P001`–`P009`, `T001`–`T005`) and owner-verified `Grabit` facts — do not invent new metrics or claims.
- **Natural Egyptian Dialect (`P009`)**: Natural Egyptian Arabic prose paired with English tech/project names (`React`, `TypeScript`, `Vite`, `NestJS`, `PostgreSQL`, `Grabit`, etc.) — no robotic literal translations.
- **Prerender & SEO Compatibility (`T001`, `T005`)**: Preserve `getCaseStudySlugs()`, `getAllCaseStudies(language?)`, and `getCaseStudy(slug, language?)` with `"en"` default so `src/entry-server.tsx` (`getPrerenderRoutes()`) and `src/utils/seo.ts` continue compiling and working cleanly before `TA038`.
- **Direct Sub-Route Entry**: Ensure `/case-study/:slug` still works cleanly when `persona === null` and resets `activeSection` on slug changes (`TA015`).

### Verification
- [x] Both `/case-study/portfolio` and `/case-study/grabit` render natural Egyptian Arabic copy and clean RTL layout on desktop and mobile (`375px`) in Dark and Light modes.
- [x] Desktop sticky TOC and `MobileCaseStudyNav` drawer jump smoothly to every section and truncate long titles with zero horizontal overflow.
- [x] Unknown slug (`/case-study/unknown`) renders the localized `CaseStudyNotFound` state cleanly.
- [x] Switching back to English restores the original English articles and LTR layout cleanly.
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
