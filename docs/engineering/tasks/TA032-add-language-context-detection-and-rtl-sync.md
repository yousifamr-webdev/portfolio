# TA032: Add Language Context, System Detection, `localStorage` Persistence & RTL Document Sync

- **Status**: `Done`
- **Last Groomed**: `2026-12-15`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: None
- **Related Docs**: [P009](../../PRDs/P009-arabic-localization-and-rtl-experience.md), [T001](../../TDRs/T001-frontend-stack-and-static-prerendering.md), [T003](../../TDRs/T003-static-typed-data-layer-and-client-state.md), [T005](../../TDRs/T005-seo-geo-and-analytics-architecture.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Introduce an SSR-safe `LanguageContext` (`"en" | "ar"`) that supports initial language derivation (ready for `/ar` route prerendering in `TA038`), automatically detects the user's device/system language on first visit when no saved preference exists, persists explicit user choices in `localStorage["portfolio-language"]`, and keeps `<html lang>` and `<html dir>` (`ltr` / `rtl`) synchronized without triggering React SSR hydration mismatches.

## Why

Arabic localization (`P009`) requires a single, typed source of truth for active language state across all components, mirroring the existing `ThemeContext` and `PersonaContext` architecture (`T003`). Because routes are statically prerendered at build time (`T001`), initial state must support deterministic SSR rendering (both English and `/ar` routes in `TA038`) while keeping browser-only detection (`navigator.languages` / `localStorage`) safely inside client effects so React `hydrateRoot` never throws `#418` mismatches (`TA021`).

## How

### Approach
1. Create `src/context/LanguageContext.tsx` exporting `LanguageProvider`, `useLanguage()`, and `type Language = "en" | "ar"`:
   - Accept an optional `initialLanguage?: Language` prop (defaulting to `"en"`, or derived from `/ar` route prefix during SSR/client load) so prerendered `/ar` routes hydrate with `"ar"` on frame 1 without mismatch.
   - Inside `useIsomorphicLayoutEffect` (browser-only):
     1. Read saved user preference from `localStorage["portfolio-language"]` (if `"en"` or `"ar"`).
     2. If no saved preference exists (and not explicitly forced by `/ar` route), detect the device/browser system language via `navigator.languages` / `navigator.language` (matching Arabic locale tags `ar`, `ar-EG`, `ar-*`) and fall back to `"en"`.
   - When the user explicitly switches language via `setLanguage` / `toggleLanguage`, persist the choice to `localStorage["portfolio-language"]` so future visits always remember it.
   - Sync `document.documentElement.lang` (`"en"` / `"ar"`) and `document.documentElement.dir` (`"ltr"` / `"rtl"`) whenever language changes.
2. Mount `LanguageProvider` in `src/main.tsx` and `src/entry-server.tsx` alongside `ThemeProvider` and `PersonaProvider`.
3. Create `src/data/i18n.ts` with clean TypeScript localization types/helpers (`Localized<T>`, `pickLocalized`) so downstream content tasks (`TA035`, `TA036`, `TA037`) can resolve localized strings without duplicating structural metadata (URLs, IDs, images, dates, stack tags).

### Likely Affected Files
- `src/context/LanguageContext.tsx` *(new)*
- `src/data/i18n.ts` *(new)*
- `src/main.tsx`
- `src/entry-server.tsx`
- `docs/TDRs/T003-static-typed-data-layer-and-client-state.md` *(sync client state docs on completion)*
- `docs/engineering/architecture.md` *(sync provider tree & state docs on completion)*

### Blast Radius & Guardrails
- **Provider Tree**: `ThemeProvider` and `PersonaProvider` are mounted inside `BrowserRouter` (`src/main.tsx`) and `StaticRouter` (`src/entry-server.tsx`). Mounting `LanguageProvider` alongside them inside the router keeps `TA038`'s future route-sync integration seamless.
- **SSR & Hydration**: Zero hydration warnings (`Minified React error #418`) when hydrating prerendered HTML via `hydrateRoot` (`data-prerendered-path` check in `src/main.tsx`). Mirror `ThemeContext` / `PersonaContext` by using `useIsomorphicLayoutEffect` (`typeof window !== "undefined" ? useLayoutEffect : useEffect`) and never reading `navigator` or `localStorage` during render.
- **System Detection Preservation**: Do not persist auto-detected language into `localStorage` until the user explicitly chooses a language, so changing the OS language still works for users who never overrode it. Wrap `localStorage` access in `try/catch` for privacy/restricted browser modes.
- **Scope Boundary**: Keep `/ar` route prefixing, redirects, and SEO/GEO prerendering scoped to `TA038` while ensuring `LanguageProvider` cleanly accepts `initialLanguage?: Language` for it.

### Verification
- [x] First visit with Arabic browser/system language (`ar-EG` / `ar`) automatically switches to `lang="ar" dir="rtl"` without writing a manual override to `localStorage`.
- [x] First visit with non-Arabic browser/system language stays `lang="en" dir="ltr"`.
- [x] Explicit language switch persists in `localStorage["portfolio-language"]` and overrides system language on reload.
- [x] Direct load of prerendered routes produces zero React hydration errors in the browser console.
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
