# TA043: Add Freelancing as Current Experience Entry & Scope `alumniOf` JSON-LD

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: None
- **Related Docs**: [P001](../../PRDs/P001-brand-differentiation-and-visual-identity.md), [P003](../../PRDs/P003-dual-view-persona-experience.md), [P009](../../PRDs/P009-arabic-localization-and-rtl-experience.md), [T003](../../TDRs/T003-static-typed-data-layer-and-client-state.md), [T005](../../TDRs/T005-seo-geo-and-analytics-architecture.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Add a current freelancing role at the top of `portfolioData.experience` (in both English and Egyptian Arabic) and classify `Experience` items by `kind: "work" | "education"` so `src/utils/seo.ts` only emits educational entries under Schema.org `Person.alumniOf`.

Confirmed details for the new top entry (`id: "freelance-web-dev"`):
- **Kind**: `"work"` (existing `route-training` and `engineering-foundation` entries are `"education"`).
- **Role (EN / AR)**: `Freelance Web Developer` / `مطور مواقع مستقل (Freelance)`
- **Company / Organization Label (EN)**: `Independent / Self-Employed`
- **Period (EN)**: `July 2026 — Present`
- **Summary Focus (EN & AR)**: Concise 1–2 sentences highlighting end-to-end client websites, landing pages, and full-stack web apps (from discovery & UI to deployment), paired with natural Egyptian colloquial Arabic copy in `arabicPortfolioOverlay.experience`.

## Why

The Experience timeline (`src/components/sections/ExperienceTimeline.tsx`, shown in `VIEW_TECHNICAL` / Recruiter view) currently lists only training (`Route IT-Training Center`) and university education (`University of Alexandria`), omitting Yousif's active freelance work.

Additionally, `src/utils/seo.ts` currently maps every item in `portfolioData.experience` into Schema.org `Person.alumniOf` with `"@type": "EducationalOrganization"`. Adding a work role without distinguishing `work` vs `education` would emit `"Independent / Self-Employed"` as an `EducationalOrganization` in prerendered JSON-LD (`T005`). Adding `kind: "work" | "education"` keeps JSON-LD semantically valid while letting `generateLlmsTxt()` continue surfacing all experience and education entries under `## Experience and education`.

## How

### Approach
1. In `src/data/portfolioData.ts`:
   - Add `kind: "work" | "education"` to the `Experience` interface.
   - Prepend the new `"freelance-web-dev"` entry (`kind: "work"`, `role: "Freelance Web Developer"`, `company: "Independent / Self-Employed"`, `period: "July 2026 — Present"`, concise summary covering end-to-end client websites, landing pages, and full-stack web apps from discovery & UI to deployment) as the first item in `portfolioData.experience`.
   - Tag existing `"route-training"` and `"engineering-foundation"` entries with `kind: "education"`.
   - Add the matching `"freelance-web-dev"` entry to `arabicPortfolioOverlay.experience` with natural Egyptian colloquial Arabic `role`, `company`, `period` (e.g., `"يوليو 2026 — الآن"`), and `summary` per `P009`.
2. In `src/utils/seo.ts`:
   - Filter `Person.alumniOf` in `getHomeSeo()` to `experience.filter((item) => item.kind === "education")` so only educational institutions are emitted as `EducationalOrganization`.
   - Confirm `generateLlmsTxt()` includes the new freelancing entry cleanly under `## Experience and education`.
3. Verify rendered output in `ExperienceTimeline` across English (`/`) and Arabic (`/ar`) in `VIEW_TECHNICAL` (Recruiter view), plus Dark Mode and Light Mode, and inspect generated `dist/index.html`, `dist/ar/index.html`, and `dist/llms.txt`.

### Likely Affected Files
- `src/data/portfolioData.ts`
- `src/utils/seo.ts`

### Guardrails
- Keep `ExperienceTimeline` concise and scannable (`P001`): do **not** re-enable removed `achievements` bullet lists or add extra badges/decorations.
- Keep `src/data/portfolioData.ts` as the single source of truth (`T003`): do not hardcode experience copy in `ExperienceTimeline.tsx` or `seo.ts`.
- Author natural Egyptian colloquial Arabic in `arabicPortfolioOverlay.experience` (`P009`) — keep standard technical terms (`Full-Stack`, `UI`, `Landing Pages`) natural where appropriate and avoid stiff MSA translations.
- Do not change `ExperienceTimeline.tsx` layout, `<time dir="ltr">` behavior, or motion tokens unless an actual visual/RTL issue is found during browser verification.

### Verification
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
- [x] Built `dist/index.html` and `dist/ar/index.html` JSON-LD `Person.alumniOf` contain only `Route IT-Training Center` and `University of Alexandria` (and **not** `Independent / Self-Employed`).
- [x] Built `dist/llms.txt` lists `Freelance Web Developer at Independent / Self-Employed (July 2026 — Present)` under `## Experience and education`.
- [x] Visual browser check in `VIEW_TECHNICAL` (Recruiter view) on both `/` (EN) and `/ar` (AR), in Dark Mode and Light Mode, confirms the new top timeline entry renders cleanly with proper spacing and RTL alignment.
