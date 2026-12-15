# TA016: Rewrite the `portfolio` Case Study from Confirmed Docs

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA003](./TA003-centralize-editable-copy-in-portfolio-data.md), [TA006](./TA006-persona-aware-projects-section.md)–[TA012](./TA012-align-links-page-with-design-system.md) *(for fresh UI screenshots)*, [TA013](./TA013-dynamic-case-study-prerendering.md), [TA014](./TA014-automate-seo-geo-and-canonical-domain.md), [TA015](./TA015-add-mobile-case-study-navigation.md)
- **Related Docs**: [P001](../../PRDs/P001-brand-differentiation-and-visual-identity.md)–[P007](../../PRDs/P007-case-studies-system.md), [T001](../../TDRs/T001-frontend-stack-and-static-prerendering.md)–[T005](../../TDRs/T005-seo-geo-and-analytics-architecture.md), [AGENTS.md](../../../AGENTS.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Replace the outdated `portfolio` case study (`slug: "portfolio"`, `projectId: "portfolio"`) in `src/data/caseStudies.ts` with a concise, hybrid-accessible writeup grounded strictly in confirmed `docs/PRDs/P001`–`P007` and `docs/TDRs/T001`–`T005`, audit and clean up unused legacy screenshots in `public/projects/personal-portfolio/`, and remove the outdated-case-study warnings from repository documentation once complete.

## Why

The existing `portfolio` entry in `src/data/caseStudies.ts` is explicitly marked outdated and overly verbose, reflecting superseded AI assumptions instead of confirmed product and technical decisions (`AGENTS.md` Principle 2, `P007` Confirmed Decisions #5–#6). Rewriting it is Priority 1 in the Case Studies roadmap (`P007`).

## How

### Approach
1. Rewrite the `portfolio` entry in `src/data/caseStudies.ts` using the confirmed header metadata (`Role`: `"Design, engineering & copywriting"`, `Timeline`: `"Ongoing (2026)"`, `Type`: `"Personal project · Frontend"`) and the confirmed **hybrid accessible style** (`P007` Confirmed Decision #5): lead each section with plain-language problem/outcome framing, followed by structured technical `Decision / Why / Trade-off` blocks covering:
   - Anti-"AI slop" identity, custom `YA` monogram, dark-first semantic tokens & Light Mode (`P001`, `T002`).
   - Theatrical intro UX trade-off (`1500ms` reveal, `Just curious` default, `Skip →` to Recruiter, `sessionStorage`, reduced motion) (`P002`).
   - Dual-view persona experience (`VIEW_TECHNICAL` vs `VIEW_SHOWCASE`) (`P003`).
   - Static typed single-source-of-truth architecture, dynamic build-time prerendering, automated SEO/GEO, and Web3Forms delivery (`P005`, `P006`, `T001`, `T003`, `T004`, `T005`).
2. Keep the writeup concise and scannable (~5–6 tight sections) while remaining substantive for human readers, search engines, and AI crawlers (`P007` Confirmed Decision #6).
3. Capture fresh screenshots of the updated UI (after `TA006`–`TA012` land) in `.webp`/`.avif` for the included figures and delete unreferenced legacy `.png`/`.svg` assets in `public/projects/personal-portfolio/` (`design-system/usage.md` Section 1.6).
4. Remove outdated-case-study warnings from `docs/PRDs/P007-case-studies-system.md`, `docs/engineering/architecture.md`, and `AGENTS.md` once the rewrite lands.

### Likely Affected Files
- `src/data/caseStudies.ts`
- `public/projects/personal-portfolio/*`
- `docs/PRDs/P007-case-studies-system.md`
- `docs/engineering/architecture.md`
- `AGENTS.md`

### Guardrails
- **Never rely on the legacy `portfolio` case study text as a source of truth** (`AGENTS.md` Principle 2, `P007`).
- Never invent metrics, timelines, or unconfirmed trade-offs (`AGENTS.md` Principle 1).
- Do **not** include the `Grabit` case study here — it is scoped separately in [TA017](./TA017-author-grabit-case-study.md).

### Verification
- [x] `/case-study/portfolio` reflects only confirmed decisions from `P001`–`P007` and `T001`–`T005` in the concise hybrid format with zero outdated claims or broken figure URLs.
- [x] `npm run build` prerenders `dist/case-study/portfolio/index.html` with valid `TechArticle` + `BreadcrumbList` JSON-LD and updates `sitemap.xml` and `llms.txt`.
- [x] Verified on desktop and mobile (including mobile TOC from [TA015](./TA015-add-mobile-case-study-navigation.md)) in Dark and Light modes; `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
