# TA013: Automate Dynamic Case Study Route Prerendering

- **Status**: `Ready`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA001](./TA001-add-strict-typescript-typechecking.md)
- **Related Docs**: [T001: Frontend Stack & Static Prerendering](../../TDRs/T001-frontend-stack-and-static-prerendering.md), [P007: Case Studies System](../../PRDs/P007-case-studies-system.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Export all registered case study slugs from `src/data/caseStudies.ts` (surfaced through `src/entry-server.tsx`) and update `scripts/prerender.mjs` so `npm run build` dynamically discovers and prerenders `/`, `/links`, and `/case-study/<slug>` for every registered case study without editing `scripts/prerender.mjs`.

## Why

`scripts/prerender.mjs` currently hardcodes `/case-study/portfolio`, so any newly authored case study (such as `Grabit` in `P007`) would fail to prerender into static HTML unless the build script is manually edited (`T001` Observed Gap #2 & Confirmed Decision #3, `P007` Observed Drift).

## How

### Approach
1. Export a typed helper (such as `getAllCaseStudies()` / `getCaseStudySlugs()`) from `src/data/caseStudies.ts`.
2. Export the dynamic prerender route list from `src/entry-server.tsx` combining `/`, `/links`, and `/case-study/<slug>` for every registered case study slug.
3. Update `scripts/prerender.mjs` to consume the exported route list from the SSR bundle and emit static HTML files (`dist/index.html`, `dist/links/index.html`, `dist/case-study/<slug>/index.html`) cleanly.
4. Clear the hardcoded prerender route drift notes in `docs/TDRs/T001-frontend-stack-and-static-prerendering.md`, `docs/PRDs/P007-case-studies-system.md`, and `docs/engineering/architecture.md`.

### Likely Affected Files
- `src/data/caseStudies.ts`
- `src/entry-server.tsx`
- `scripts/prerender.mjs`
- `docs/TDRs/T001-frontend-stack-and-static-prerendering.md`
- `docs/PRDs/P007-case-studies-system.md`
- `docs/engineering/architecture.md`

### Guardrails
- Do **not** alter `vercel.json` `trailingSlash: false` or SPA rewrite behavior without verifying static prerendered routes still resolve cleanly (`AGENTS.md` Section 5).
- Keep SEO/GEO artifact generation (`sitemap.xml`, `llms.txt`, `robots.txt`, JSON-LD) and canonical domain migration in [TA014](./TA014-automate-seo-geo-and-canonical-domain.md).
- Keep case study prose authoring in [TA016](./TA016-rewrite-portfolio-case-study.md) and [TA017](./TA017-author-grabit-case-study.md).

### Verification
- [ ] Running `npm run build` dynamically prerenders `/`, `/links`, and every slug exported by `src/data/caseStudies.ts` with zero hardcoded case study paths in `scripts/prerender.mjs`.
- [ ] Temporarily registering a test slug in `src/data/caseStudies.ts` automatically produces `dist/case-study/<slug>/index.html` on `npm run build`.
- [ ] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
