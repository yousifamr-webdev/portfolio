# T001: Frontend Stack & Static Prerendering

- **Status**: `Confirmed`
- **Owner**: Yousif Amr
- **Related Docs**: [System Architecture](../engineering/architecture.md), [T005](./T005-seo-geo-and-analytics-architecture.md)

---

## 1. Context & Origin

This technical stack was originally selected and configured by AI during early development of the portfolio without a formal architecture review. It is documented here accurately as a **Legacy / AI-Initiated Decision** so it can be consciously confirmed, hardened, or replaced in the future.

---

## 2. Current Implementation

- **UI Runtime**: React `19.3.0` + `react-dom` `19.3.0`
- **Build Tool**: Vite `8.2.2` with `@vitejs/plugin-react` and client-only Rolldown vendor chunk splitting (`vendor-react`, `vendor-motion` in `vite.config.js`, added by `TA019`).
- **Routing**: `react-router-dom` `7.18.5` (`BrowserRouter` on client, `StaticRouter` during prerender)
- **Hosting**: Vercel (`vercel.json` with `trailingSlash: false`, `/api/*` Vercel Functions pass-through, and SPA fallback rewrite `/((?!api/).*) -> /index.html`)
- **Custom Build-Time Prerendering**:
  - `npm run build` executes:
    1. `npm run typecheck` (`tsc --noEmit` against the strict root `tsconfig.json`; fails the build on any type error)
    2. `vite build` (client bundle into `dist/`)
    3. `vite build --ssr src/entry-server.tsx --outDir dist-ssr` (SSR bundle)
    4. `node scripts/prerender.mjs` (consumes `getPrerenderRoutes()` from `src/entry-server.tsx` to render `/`, `/links`, and `/case-study/<slug>` for every registered case study in `src/data/caseStudies.ts` to static HTML with injected route SEO tags, then removes `dist-ssr`)
  - `scripts/prerender.mjs` stamps `data-prerendered-path="<route>"` on `<div id="root">`; `src/main.tsx` hydrates via `hydrateRoot` only when `#root` has child nodes **and** `data-prerendered-path` matches the normalized `window.location.pathname`, falling back cleanly to `createRoot` on SPA-rewritten routes (such as unknown slugs) to prevent React `#418` hydration mismatches (`TA021`).
- **Type-Checking**: TypeScript `6` (`typescript` devDependency) with a strict root `tsconfig.json` (`strict`, `noEmit`, `moduleResolution: "bundler"`, `jsx: "react-jsx"`, `vite/client` types) scoped to `src/`.
- **Linting**: ESLint `9` flat config (`eslint.config.js`) with `@typescript-eslint/parser`, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh`.

---

## 3. Observed Technical Gaps & Risks

1. ~~**No Real TypeScript Type-Checking**~~ — **Resolved by `TA001`**:
   - Previously, Vite transpiled `.ts` / `.tsx` without type checks and no `tsconfig.json` or `typescript` package existed. `tsc --noEmit` now runs via `npm run typecheck` and as the first step of `npm run build`.
2. ~~**Hardcoded Prerender Route List**~~ — **Resolved by `TA013`**:
   - `src/data/caseStudies.ts` now exports `getAllCaseStudies()` and `getCaseStudySlugs()`, surfaced via `getPrerenderRoutes()` in `src/entry-server.tsx` and consumed dynamically by `scripts/prerender.mjs`.
3. **No Automated Test Suite**:
   - There are no unit, integration, or smoke tests configured yet.
4. **React 19 + Hydration Sensitivity**:
   - Because `PersonaContext` and `ThemeContext` read `sessionStorage` / `localStorage` inside `useIsomorphicLayoutEffect`, initial SSR HTML always renders with `theme = "dark"` and `persona = null` (showing `IntroOverlay` + `RecruiterHero` behind it).

---

## 4. Confirmed Decisions

1. **Keep & Harden React + Vite + Custom Prerendering**:
   - Retain the lightweight React 19 + Vite 8 + React Router + build-time static prerendering stack on Vercel rather than migrating to Next.js or Astro.
2. **Add Strict TypeScript Type-Checking (Cleanup Phase)**:
   - Install `typescript` and add a strict `tsconfig.json` so type errors are caught during `npm run typecheck` and `npm run build`.
3. **Dynamic Prerender Route Discovery (Cleanup Phase)**:
   - Update `scripts/prerender.mjs` to read all registered slugs from `src/data/caseStudies.ts` automatically instead of hardcoding `/case-study/portfolio`.
4. **Bilingual `/ar` Route Prerendering (`P009`)**:
   - Extend `getPrerenderRoutes()` and `scripts/prerender.mjs` to statically prerender `/ar`, `/ar/links`, and `/ar/case-study/<slug>` with `<html lang="ar" dir="rtl">` alongside the English routes (`TA038`).

---

## 5. Open Questions

None — all stack and prerendering decisions are **Confirmed**.
