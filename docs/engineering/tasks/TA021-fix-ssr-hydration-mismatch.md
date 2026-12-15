# TA021: Fix React SSR Hydration Mismatch on Prerendered Routes

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: None
- **Related Docs**: [T001: Frontend Stack & Static Prerendering](../../TDRs/T001-frontend-stack-and-static-prerendering.md), [P007: Case Studies System](../../PRDs/P007-case-studies-system.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Diagnose and fix the React 19 SSR hydration mismatch (`Minified React error #418`) triggered when directly loading prerendered HTML routes (observed during `TA017` browser verification on `/case-study/grabit`), ensuring clean `hydrateRoot` hydration with zero React console errors across all prerendered routes (`/`, `/links`, `/case-study/portfolio`, `/case-study/grabit`).

## Why

Direct browser navigation to prerendered `/case-study/grabit` currently logs `Uncaught Error: Minified React error #418` in production preview (`npm run preview`), forcing React to discard and re-render mismatched SSR subtrees on initial load. Clean hydration is essential for the static prerendering architecture confirmed in [T001](../../TDRs/T001-frontend-stack-and-static-prerendering.md) so first-paint HTML, accessibility attributes, and client interactivity align seamlessly without console errors.

## How

### Approach
1. Reproduce the hydration mismatch locally against a built preview (or with React dev hydration warnings enabled) on direct loads of `/case-study/grabit`, `/case-study/portfolio`, `/`, and `/links` to identify the exact element/attribute/text diff between `renderToString` (`src/entry-server.tsx`) and client `hydrateRoot` (`src/main.tsx`).
2. Inspect likely mismatch sources in the rendered tree (including Framer Motion `MotionConfig` / `useReducedMotion` / `AnimatePresence` SSR output, `inert` attribute handling in `src/App.tsx`, `ThemeContext` / `PersonaContext` initial state, `Navbar` / `Footer` / `CaseStudyPage` / `MobileCaseStudyNav`, and `scripts/prerender.mjs` HTML injection).
3. Apply the minimal, clean fix so the server-rendered HTML and the initial client hydration pass produce identical markup, keeping browser-only reads (`localStorage`, `sessionStorage`, `matchMedia`) deferred until after hydration (`useEffect` / `useIsomorphicLayoutEffect`).
4. Verify zero hydration errors across all prerendered routes in `npm run preview`.

### Likely Affected Files
- `src/App.tsx` *(if `SiteShell` / `inert` / `MotionConfig` contributes to the mismatch)*
- `src/pages/CaseStudyPage.tsx` and/or `src/components/case-study/MobileCaseStudyNav.tsx` *(if case-study SSR output differs from client initial render)*
- `src/components/navigation/Navbar.tsx` and/or `src/components/footer/Footer.tsx` *(if shared chrome differs during hydration)*
- `src/entry-server.tsx` / `src/main.tsx` *(only if entry wiring contributes to the mismatch)*
- `docs/TDRs/T001-frontend-stack-and-static-prerendering.md` *(update hydration note if architectural behavior changes)*

### Guardrails
- Keep build-time static prerendering (`scripts/prerender.mjs`) and `hydrateRoot` (`src/main.tsx`) intact — do **not** bypass hydration by switching blindly to `createRoot` (`T001`).
- Preserve Dark Mode as the SSR default, Light Mode parity, `IntroOverlay` bypass on `/links` and `/case-study/:slug`, and reduced-motion accessibility (`P002`, `P006`, `P007`, `T002`).
- Keep changes strictly scoped to resolving the hydration mismatch; do not refactor unrelated components.

### Verification
- [x] Direct load of `/case-study/grabit`, `/case-study/portfolio`, `/`, and `/links` in `npm run preview` produces zero React hydration errors (`#418` / `#423` / `#425`) in the browser console.
- [x] Prerendered HTML in `dist/` still contains full SSR content and route-specific SEO/GEO tags (`TechArticle`, `BreadcrumbList`, canonical URLs).
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
