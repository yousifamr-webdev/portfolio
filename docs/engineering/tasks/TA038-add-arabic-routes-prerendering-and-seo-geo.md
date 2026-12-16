# TA038: Add Localized `/ar` Routes, Static Prerendering & Arabic SEO/GEO

- **Status**: `Done`
- **Last Groomed**: `2026-12-15`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA032](./TA032-add-language-context-detection-and-rtl-sync.md), [TA033](./TA033-build-morphing-en-ar-language-toggle.md), [TA035](./TA035-localize-homepage-intro-nav-and-footer-egyptian-arabic.md), [TA036](./TA036-localize-secondary-routes-egyptian-arabic.md), [TA037](./TA037-localize-case-studies-egyptian-arabic.md)
- **Related Docs**: [P008](../../PRDs/P008-client-referral-system.md), [P009](../../PRDs/P009-arabic-localization-and-rtl-experience.md), [T001](../../TDRs/T001-frontend-stack-and-static-prerendering.md), [T005](../../TDRs/T005-seo-geo-and-analytics-architecture.md), [System Architecture](../architecture.md)

---

## What

Add localized `/ar` routes (`/ar`, `/ar/links`, `/ar/case-study/:slug`) with route-aware language switching and first-visit auto-redirect, extend `scripts/prerender.mjs` to statically prerender every `/ar/*` route with `<html lang="ar" dir="rtl">`, and update `src/utils/seo.ts` to emit Arabic meta/OG tags, bidirectional `hreflang` alternates (`en`, `ar-EG`, `x-default`), localized Schema.org JSON-LD (`knowsLanguage`), and bilingual `dist/sitemap.xml` & `dist/llms.txt`.

## Why

Google Search and AI crawlers require distinct, crawlable URLs per language to index and rank Arabic pages (`P009`, `T005`). Leveraging the existing dynamic `getPrerenderRoutes()` pipeline (`T001`, `TA013`, `TA014`) delivers real Arabic Google SEO indexing, Arabic Open Graph social previews (e.g., sharing `yousifamr.com/ar/links?ref=...` on WhatsApp), and zero first-paint RTL flash on direct `/ar` visits.

## How

### Approach
1. **Route Prefixing, Navigation & Referral Route Awareness (`src/App.tsx`, `src/main.tsx`, `src/context/LanguageContext.tsx`, `src/context/ReferralContext.tsx`, internal links)**:
   - Register `/ar`, `/ar/links`, and `/ar/case-study/:slug` in `App.tsx` (sharing `PortfolioHome`, `LinksPage`, and `CaseStudyPage`), updating `SiteShell` chrome visibility checks (`isLinks`, `isCaseStudy`) so both English and `/ar/*` variants match identically.
   - Update `ReferralContext.tsx` `isHomeRoute` check so `/ar/links` and `/ar/case-study/*` are excluded just like `/links` and `/case-study/*` (preventing `/ar/links?ref=VIP20` from falsely auto-selecting `"client"` before the user clicks the CTA).
   - Derive `initialLanguage` from `pathname === "/ar" || pathname.startsWith("/ar/")` in both `src/entry-server.tsx` and `src/main.tsx` so prerendered `/ar/*` routes hydrate as `"ar"` on frame 1 with zero React `#418` mismatch.
   - Wire `LanguageToggle` / `setLanguage` to navigate cleanly between the English route and its `/ar` equivalent (preserving query params like `?ref=` and hash anchors) while persisting the user's choice in `localStorage["portfolio-language"]`.
   - On client load of an English route, if the user has a saved `"ar"` preference (or no saved preference and an Arabic system language), redirect seamlessly to the `/ar` equivalent (and conversely honor an explicit saved `"en"` preference without creating redirect loops).
   - Update all internal route checks and `<Link>` / `navigate()` calls to be `/ar`-aware:
     - `Navbar.tsx`: `isCaseStudy`, scroll-spy `isHome` check (`/` or `/ar`), `handleNavClick`, `handleLogoClick`, `handleSwitchPersona`, and brand monogram `Link`.
     - `PortfolioHome.tsx`: clear `location.state` via `navigate(location.pathname, { replace: true, state: null })` (not hardcoded `"/"`!), and pass `language` to `getHomeSeo(language)`.
     - `Footer.tsx` & `ReferralBanner.tsx`: replace hardcoded `"/"` route checks and `navigate("/")` with the active language's home path.
     - `ProjectsSection.tsx`, `LinksPage.tsx` (`"See my work"`), and `CaseStudyPage.tsx` (`"Back to projects"` + `CaseStudyNotFound`) preserve the active `/ar` prefix, and `LinksPage` / `CaseStudyPage` pass `language` to `getLinksSeo(language)` / `getCaseStudySeo(slug, language)`.
2. **Static Prerendering (`src/entry-server.tsx`, `scripts/prerender.mjs`)**:
   - Extend `getPrerenderRoutes()` to include `/ar`, `/ar/links`, and `/ar/case-study/<slug>` for every registered case study slug.
   - Update `scripts/prerender.mjs` to strip `<meta property="og:locale" ...>` and `<link rel="alternate" hreflang=...>` from the `dist/index.html` template before injecting `head` (preventing duplicate `og:locale` tags), stamp `<html lang="ar" dir="rtl" class="dark">` on `/ar/*` prerendered HTML files (`dist/ar/index.html`, `dist/ar/links/index.html`, `dist/ar/case-study/<slug>/index.html`) and `<html lang="en" dir="ltr" class="dark">` on English files, and keep `data-prerendered-path="<route>"` on `#root`.
3. **Arabic SEO & GEO (`src/utils/seo.ts`)**:
   - Support `lang: "en" | "ar"` in `getHomeSeo(lang)`, `getLinksSeo(lang)`, and `getCaseStudySeo(slug, lang)` with natural Egyptian Arabic titles, descriptions, `og:locale` (`ar_EG` / `en_US`), self-referencing `canonical`, and bidirectional `<link rel="alternate" hreflang="en" | "ar-EG" | "x-default">` tags (rendered both in `renderHeadTags()` and synced cleanly in `updatePageSeo()` on client navigation).
   - Add `knowsLanguage: ["en", "ar"]` and localized JSON-LD (`Person`, `WebSite`, `ProfilePage`, `ItemList`, `TechArticle`, `BreadcrumbList`).
   - Update `generateStaticArtifacts()` so `dist/sitemap.xml` lists all English and `/ar/*` routes and `dist/llms.txt` includes a concise Arabic summary section alongside English.

### Likely Affected Files
- `src/App.tsx`
- `src/main.tsx`
- `src/context/LanguageContext.tsx`
- `src/context/ReferralContext.tsx`
- `src/entry-server.tsx`
- `scripts/prerender.mjs`
- `src/utils/seo.ts`
- `src/pages/PortfolioHome.tsx`
- `src/pages/LinksPage.tsx`
- `src/pages/CaseStudyPage.tsx`
- `src/components/navigation/Navbar.tsx`
- `src/components/footer/Footer.tsx`
- `src/components/ui/ReferralBanner.tsx`
- `src/components/sections/ProjectsSection.tsx`
- `docs/engineering/architecture.md` *(sync routing/prerender matrix on completion)*

### Blast Radius & Guardrails
- **Strict Referral Privacy (`P008`, `T005`)**: Zero referral or discount copy may appear in prerendered Arabic HTML, OG tags, JSON-LD, `dist/sitemap.xml`, or `dist/llms.txt`; `/ar?ref=<CODE>` and `/ar/links?ref=<CODE>` must capture and strip `?ref=` cleanly without breaking first-click navigation (`TA030`) or falsely selecting `"client"` on `/ar/links?ref=`.
- **Zero Hydration Mismatches (`TA021`)**: Direct load of `/`, `/ar`, `/links`, `/ar/links`, `/case-study/:slug`, and `/ar/case-study/:slug` must hydrate cleanly with zero React `#418` errors.
- **No Redirect Loops or Route Bounce-Backs**: Direct visits to `/ar` with a saved `"en"` preference (or vice-versa) must resolve deterministically without infinite loops, and `PortfolioHome` `location.state.scrollTo` cleanup must never bounce `/ar` back to `/`.
- **Template Tag Hygiene**: Strip `og:locale` and `hreflang` from `dist/index.html` in `scripts/prerender.mjs` so prerendered `/ar/*` HTML never ships duplicate `en_US` + `ar_EG` tags.
- **Canonical Trailing Slash Rule (`T001`, `T005`)**: Preserve `vercel.json` `trailingSlash: false` convention on all `/ar/*` canonicals, `hreflang` URLs, and `sitemap.xml` entries.

### Verification
- [x] `npm run build` generates `dist/ar/index.html`, `dist/ar/links/index.html`, `dist/ar/case-study/portfolio/index.html`, and `dist/ar/case-study/grabit/index.html`, each with `<html lang="ar" dir="rtl">`, Arabic `<title>`/OG tags, self-canonical, and `hreflang` links.
- [x] `dist/sitemap.xml` contains all English and `/ar/*` routes, and `dist/llms.txt` includes the Arabic summary with zero referral/discount copy.
- [x] Toggling language on `/`, `/links`, and `/case-study/:slug` navigates cleanly to/from `/ar/*` and persists in `localStorage`.
- [x] `/ar?ref=VIP20` and `/ar/links?ref=VIP20` capture the referral, strip `?ref=`, stay in Arabic, and bypass `IntroOverlay` into Client view on `/ar?ref=`.
- [x] Zero React hydration errors in browser console on direct load of English and `/ar/*` prerendered routes.
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
