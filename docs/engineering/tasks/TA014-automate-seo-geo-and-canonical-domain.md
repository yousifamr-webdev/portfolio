# TA014: Automate Build-Time SEO/GEO Artifacts & Canonical Domain Migration

- **Status**: `Ready`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA001](./TA001-add-strict-typescript-typechecking.md), [TA003](./TA003-centralize-editable-copy-in-portfolio-data.md), [TA013](./TA013-dynamic-case-study-prerendering.md)
- **Related Docs**: [T005: SEO, GEO & Analytics Architecture](../../TDRs/T005-seo-geo-and-analytics-architecture.md), [T003: Static Typed Data Layer & Client State](../../TDRs/T003-static-typed-data-layer-and-client-state.md), [P006: Links Bio & Promo Reel Page](../../PRDs/P006-links-bio-and-promo-reel-page.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Migrate the default canonical production domain from `https://yousifamr.vercel.app` to `https://yousifamr.com` (preserving `VITE_SITE_URL` override support) and automate build-time generation of homepage Schema.org JSON-LD, `sitemap.xml`, `llms.txt`, and `robots.txt` directly from `src/data/portfolioData.ts` and `src/data/caseStudies.ts`.

## Why

Metadata is currently hand-duplicated across `index.html`, `public/llms.txt`, and `public/sitemap.xml`, causing stale project names/URLs (`E-Commerce Platform` instead of `Grabit`, missing `Rivu`, missing availability status), trailing-slash mismatches with `vercel.json` (`trailingSlash: false`), and outdated `yousifamr.vercel.app` canonicals (`T005` Confirmed Decisions #5–#6 & Observed Drift).

## How

### Approach
1. Update the default `SITE_URL` fallback in `src/utils/seo.ts` and base metadata URLs in `index.html` from `https://yousifamr.vercel.app` to `https://yousifamr.com`, keeping `import.meta.env.VITE_SITE_URL` override support for preview builds.
2. Build homepage JSON-LD (`@graph`: `Person`, `WebSite`, `ProfilePage`, `ItemList` of `SoftwareSourceCode`) dynamically inside `getHomeSeo()` from `src/data/portfolioData.ts`, and remove the stale hand-maintained `<script type="application/ld+json">` block from `index.html`.
3. Update `getLinksSeo()` to read the `/links` tagline from `src/data/portfolioData.ts` rather than duplicating it.
4. Implement build-time generators (exported via `src/utils/seo.ts` and `src/entry-server.tsx`, emitted by `scripts/prerender.mjs` into `dist/`) for:
   - `sitemap.xml` using the dynamic route list from [TA013](./TA013-dynamic-case-study-prerendering.md) with **no trailing slashes** on sub-routes (`/links`, `/case-study/<slug>`).
   - `llms.txt` generated directly from `portfolioData.ts` and `caseStudies.ts` (identity, current availability status, stack, all projects including `Grabit` and `Rivu`, all case studies without trailing slashes, experience, and contact/social links).
   - `robots.txt` pointing `Sitemap:` to `<SITE_URL>/sitemap.xml`.
5. Remove or replace stale hand-maintained `public/sitemap.xml`, `public/llms.txt`, and `public/robots.txt` so no stale duplicate files override build-generated outputs in `dist/`.
6. Clear resolved SEO/GEO drift notes in `docs/TDRs/T005-seo-geo-and-analytics-architecture.md` and `docs/engineering/architecture.md`.

### Likely Affected Files
- `src/utils/seo.ts`
- `src/entry-server.tsx`
- `scripts/prerender.mjs`
- `index.html`
- `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt` *(removed or generated consistently)*
- `docs/TDRs/T005-seo-geo-and-analytics-architecture.md`
- `docs/engineering/architecture.md`

### Guardrails
- Keep basic `<Analytics />` pageviews only — do **not** add custom Vercel Analytics events (`T005` Confirmed Decision #4).
- Do **not** alter `vercel.json` `trailingSlash: false` (`AGENTS.md` Section 5).
- Do **not** rewrite case study article prose in this task (handled in [TA016](./TA016-rewrite-portfolio-case-study.md) and [TA017](./TA017-author-grabit-case-study.md)).

### Verification
- [ ] `dist/index.html` contains valid Schema.org `@graph` JSON-LD reflecting `Grabit` (`https://grabit-marketplace.vercel.app`), `Rivu`, and all current projects/skills with canonical `https://yousifamr.com`.
- [ ] Generated `dist/sitemap.xml`, `dist/llms.txt`, and `dist/robots.txt` contain zero references to `yousifamr.vercel.app` or stale `E-Commerce Platform` / `e-commerce-green-ten-54.vercel.app`, include availability status and `Rivu`, and omit trailing slashes on sub-routes.
- [ ] Building with `VITE_SITE_URL=https://preview.example.com` updates canonical URLs, `robots.txt`, `sitemap.xml`, `llms.txt`, and JSON-LD consistently.
- [ ] Client-side navigation across `/`, `/links`, `/case-study/<slug>`, and an unknown `/case-study/missing` route updates `<title>`, canonical `<link>`, `robots`, and `data-route-seo` JSON-LD cleanly.
- [ ] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
