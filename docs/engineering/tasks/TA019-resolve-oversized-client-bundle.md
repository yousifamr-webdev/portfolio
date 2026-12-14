# TA019: Resolve Oversized Single Client JS Bundle via Vendor Chunk Splitting

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: None
- **Related Docs**: [T001: Frontend Stack & Static Prerendering](../../TDRs/T001-frontend-stack-and-static-prerendering.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Split third-party libraries out of the single client chunk into separate vendor chunks via `vite.config.js`, so `npm run build` no longer emits the Vite ">500 kB after minification" warning. Today `npm run build` emits one client chunk `dist/assets/index-*.js` of **516.43 kB (159.37 kB gzip)** for all routes.

## Why

The build reports a size warning on every run, and app code and libraries ship as one file, so any app change invalidates the cached copy of every library. This was surfaced as an out-of-scope finding while verifying [TA001](./TA001-add-strict-typescript-typechecking.md). The owner chose vendor chunk splitting (low risk, no SSR/prerender changes, better long-term caching) over route-level `React.lazy` splitting and over just raising `build.chunkSizeWarningLimit`.

## How

### Approach
1. Analyze the composition of the current client chunk (largest dependencies) and record the findings in this task.
   - **Pre-split composition** (rendered pre-minification sizes): `react-dom` (525.8 kB, 47.2%), `motion-dom` (189.6 kB, 17.0%), app `src/` (185.7 kB, 16.7%), `react-router` (89.6 kB, 8.0%), `framer-motion` (68.4 kB, 6.1%), `lucide-react` (19.2 kB, 1.7%), `react` (16.8 kB, 1.5%), `scheduler` (9.0 kB, 0.8%), `motion-utils` (5.7 kB, 0.5%), `@vercel/analytics` (4.0 kB, 0.4%).
2. Configure vendor chunk grouping in `vite.config.js` (Vite 8 / Rolldown `build.rolldownOptions.output` code-splitting groups) for the client build only, so the largest libraries are emitted as separate chunks (`vendor-react` and `vendor-motion`).
3. Record the resulting chunk sizes in this task:
   - `dist/assets/vendor-react-*.js`: **256.83 kB** (81.46 kB gzip)
   - `dist/assets/index-*.js`: **133.20 kB** (37.62 kB gzip)
   - `dist/assets/vendor-motion-*.js`: **125.60 kB** (40.96 kB gzip)
   - `dist/assets/rolldown-runtime-*.js`: **0.59 kB** (0.36 kB gzip)

### Likely Affected Files
- `vite.config.js`

### Guardrails
- Do **not** introduce `React.lazy` / route-level splitting or change `src/entry-server.tsx`, `scripts/prerender.mjs`, or the `renderToString` prerender path (`T001`).
- Do **not** raise `build.chunkSizeWarningLimit` to hide the warning.
- Do **not** break the SSR build (`vite build --ssr`), and prerendered HTML must keep full route content (`T005`).

### Verification
- [x] `npm run build` completes without the >500 kB chunk warning.
- [x] Prerendered `dist/index.html`, `dist/links/index.html`, and `dist/case-study/portfolio/index.html` still contain full route content.
- [x] `npm run preview`: `/`, `/links`, and `/case-study/portfolio` load and hydrate with zero console/hydration errors.
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
