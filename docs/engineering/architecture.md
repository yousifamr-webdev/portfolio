# System Architecture

- **Last Updated**: 2026-12-18
- **Related TDRs**: [T001](../TDRs/T001-frontend-stack-and-static-prerendering.md), [T002](../TDRs/T002-styling-and-design-tokens-architecture.md), [T003](../TDRs/T003-static-typed-data-layer-and-client-state.md), [T004](../TDRs/T004-contact-form-delivery-web3forms.md), [T005](../TDRs/T005-seo-geo-and-analytics-architecture.md)

---

## 1. High-Level Overview

The portfolio is a **static, build-time prerendered React 19 Single-Page Application** hosted on Vercel with a single stateless Vercel Serverless Function (`/api/validate-referral`). There is no database; content is served from typed static TypeScript modules, client state lives in React Context + browser storage, and contact form messages are dispatched client-side to Web3Forms.

```mermaid
flowchart TD
    subgraph Build["Build Pipeline (npm run build)"]
        TC["npm run typecheck (tsc --noEmit, strict)"]
        V1["vite build (Client Bundle -> dist/)"]
        V2["vite build --ssr (src/entry-server.tsx -> dist-ssr/)"]
        PR["scripts/prerender.mjs (Renders /, /links, /case-study/slug)"]
        TC --> V1 --> V2 --> PR
    end

    subgraph Hosting["Vercel Hosting"]
        HTML["Prerendered HTML + Static Assets (dist/)"]
        API["Serverless Function /api/validate-referral"]
        RW["vercel.json SPA Rewrite /((?!api/).*) -> /index.html"]
    end

    subgraph Runtime["Browser Runtime (src/main.tsx)"]
        Hydrate["hydrateRoot / createRoot"]
        Theme["ThemeProvider (localStorage: portfolio-theme)"]
        Lang["LanguageProvider (localStorage: portfolio-language)"]
        Persona["PersonaProvider (sessionStorage: user_persona)"]
        Router["BrowserRouter -> App / SiteShell"]
        Hydrate --> Theme --> Lang --> Persona --> Router
    end

    subgraph External["External Services"]
        W3F["Web3Forms API (Contact Form)"]
        VA["Vercel Analytics"]
    end

    PR --> HTML
    HTML --> Hydrate
    RW --> HTML
    Router --> W3F
    Router --> VA
```

---

## 2. Repository Structure

```text
├── .agents/skills/                  # Workspace AI agent skills (plan-task, groom-task, implement-task, commit-push)
├── AGENTS.md                        # Mandatory AI agent governance rules
├── .env.example                     # Env var template (VITE_WEB3FORMS_ACCESS_KEY, VITE_SITE_URL, server-only REFERRAL_CODES_JSON)
├── api/
│   └── validate-referral.ts         # Stateless Vercel Serverless Function validating referral codes (P008, TA044)
├── docs/                            # PRDs, TDRs, Engineering, Design System & Tasks (TAXXX)
├── index.html                       # HTML shell, favicon, base OG metadata (route SEO & JSON-LD injected at build time)
├── vercel.json                      # Trailing slash config + SPA fallback rewrite
├── tailwind.config.js               # Semantic CSS-var color mappings, darkMode: class
├── eslint.config.js                 # ESLint 9 flat config
├── scripts/
│   └── prerender.mjs                # Static HTML prerendering script
├── public/                          # Static assets (portraits, project media, resume PDF, reel.mp4)
└── src/
    ├── main.tsx                     # Client entry (hydration + providers)
    ├── entry-server.tsx             # SSR entry for build-time prerendering
    ├── App.tsx                      # LayoutGroup, SiteShell, Routes, Analytics
    ├── index.css                    # Design tokens (:root / .dark), architectural grid, custom controls
    ├── context/
    │   ├── LanguageContext.tsx      # Bilingual EN/AR state, system detection & RTL sync
    │   ├── PersonaContext.tsx       # Persona & view state (sessionStorage)
    │   ├── ReferralContext.tsx      # Client referral state & ?ref= capture (localStorage 30d TTL)
    │   └── ThemeContext.tsx         # Dark/Light theme state (localStorage)
    ├── data/
    │   ├── i18n.ts                  # Localized<T> type & pickLocalized() helper
    │   ├── uiCopy.ts                # Bilingual EN/AR UI chrome copy for Homepage, Intro, Nav & Footer
    │   ├── portfolioData.ts         # Primary typed content source (bilingual EN/AR via getPortfolioData)
    │   ├── caseStudies.ts           # Case study articles (portfolio & grabit slugs grounded in confirmed docs/repos)
    │   └── navigation.ts            # Persona-aware navbar/footer links
    ├── pages/
    │   ├── PortfolioHome.tsx        # Main portfolio page (Hero + 4 sections)
    │   ├── LinksPage.tsx            # Standalone /links promo reel & bio page
    │   └── CaseStudyPage.tsx        # Long-form /case-study/:slug reader
    ├── components/
    │   ├── case-study/              # MobileCaseStudyNav.tsx (mobile TOC drawer + back-to-top)
    │   ├── intro/IntroOverlay.tsx   # Fullscreen theatrical persona gate
    │   ├── navigation/Navbar.tsx    # Sticky nav, scroll-spy, persona switcher, theme toggle
    │   ├── hero/                    # ClientHero.tsx (VIEW_SHOWCASE), RecruiterHero.tsx (VIEW_TECHNICAL)
    │   ├── sections/                # ProjectsSection, ClientServicesSection, ClientProcessSection, ExperienceTimeline, TechStackBento, ContactSection
    │   ├── footer/Footer.tsx        # Multi-column footer + colophon + copy email
    │   ├── ui/                      # Logo, WatermarkMonogram, DepthSeparator, HamburgerButton, LanguageToggle, ProjectGalleryModal, ReferralBanner, SectionEyebrow, SocialIcons
    │   └── ScrollToTop.tsx          # Route change scroll reset
    └── utils/
        ├── motion.ts                # Shared Framer Motion spring transition
        ├── referral.ts              # Referral format sanitization, /api/validate-referral remote check, 30d localStorage & WhatsApp helper
        ├── routes.ts                # Bilingual /ar route prefix & path-matching helpers
        ├── scroll.ts                # Navbar-offset smooth scrolling helper
        └── seo.ts                   # Build-time + client-side SEO meta & JSON-LD manager
```

---

## 3. Routing & Chrome Visibility Matrix

Managed inside `SiteShell` (`src/App.tsx`):

| Route | Page Component | `IntroOverlay` | `Navbar` | `Footer` | Prerendered? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/` (and `*`) / `/ar` | `PortfolioHome` | Shown until persona selected (`!isIntroComplete`) | Shown once `persona !== null` | Always mounted (behind `inert` when intro active) | Yes (`dist/index.html`, `dist/ar/index.html`) |
| `/links` / `/ar/links` | `LinksPage` | Bypassed | Hidden | Hidden | Yes (`dist/links/index.html`, `dist/ar/links/index.html`) |
| `/case-study/:slug` / `/ar/case-study/:slug` | `CaseStudyPage` | Bypassed | Shown | Shown | Yes (`dist/case-study/<slug>/index.html`, `dist/ar/case-study/<slug>/index.html`, dynamic) |

---

## 4. State & Cross-Component Communication

1. **Theme State (`ThemeContext`)**:
   - Default: `"dark"`. Persisted in `localStorage["portfolio-theme"]`.
   - Syncs `.dark` / `.light` class on `document.documentElement`.
2. **Language State (`LanguageContext`)**:
   - `language`: `"en" | "ar"` (defaults to `initialLanguage` `"en"` during SSR, then resolves `localStorage["portfolio-language"]` or falls back to `navigator.languages` / `navigator.language` Arabic detection without writing an override).
   - Syncs `document.documentElement.lang` (`"en"` / `"ar"`) and `document.documentElement.dir` (`"ltr"` / `"rtl"`).
3. **Persona State (`PersonaContext`)**:
   - `persona`: `"client" | "recruiter" | "curious" | null`.
   - Derived `view`: `"recruiter"` → `"VIEW_TECHNICAL"`; `"client"` or `"curious"` → `"VIEW_SHOWCASE"`; `null` → `null` (renders `RecruiterHero` as fallback).
   - Persisted in `sessionStorage["user_persona"]`.
   - `IntroOverlay` separately stores `sessionStorage["has_seen_theatrical_intro"]`.
4. **Client Referral State (`ReferralContext`)**:
   - Captures `?ref=<CODE>` (`2–20` alphanumeric/`-`/`_` chars, uppercased) on any route, strips `?ref=` from the URL bar, validates asynchronously via `/api/validate-referral`, and persists `{ code, discount, savedAt }` in `localStorage["portfolio-referral"]` with a 30-day TTL.
   - Tracks top-banner dismissal in `sessionStorage["portfolio-referral-banner-dismissed"]` without clearing the stored code.
   - Landing on `/` with a valid `?ref=` auto-selects `"client"` persona (`VIEW_SHOWCASE`), bypassing `IntroOverlay`.
5. **Hero-to-Project Jump (`CustomEvent`)**:
   - `ClientHero` dispatches `window.dispatchEvent(new CustomEvent("focus-project", { detail: { projectId } }))`.
   - `ProjectsSection` listens, resets filter to `"All"` if needed, scrolls to `#project-<id>`, and triggers a 750ms wiggle highlight when intersecting.
6. **Service-to-Contact Intent (`CustomEvent`)**:
   - `ClientServicesSection` dispatches `window.dispatchEvent(new CustomEvent("select-contact-intent", { detail: { intent } }))` and smooth-scrolls to `#contact`.
   - `ContactSection` listens and pre-selects the matching intent chip.
7. **Cross-Route Section Scrolling (`location.state`)**:
   - Navigating from `/case-study/:slug` back to a homepage section passes `navigate("/", { state: { scrollTo: "#projects" } })`, consumed by `PortfolioHome` on mount.

---

## 5. Known Technical Debt Inventory (To Address in Cleanup Phase)

> Tracked here from the codebase audit; items resolved by completed `TAXXX` tasks are struck through below.

1. ~~**Missing TypeScript Compiler Setup**~~ (`T001`) — **Resolved by `TA001`**: `typescript` is a devDependency, a strict root `tsconfig.json` covers `src/`, and `npm run build` runs `npm run typecheck` (`tsc --noEmit`) before bundling.
2. ~~**Broken Featured Project Reference**~~ (`P004`, `T003`) — **Resolved by `TA002`**: `featuredProject.projectId` is now `"grabit-marketplace"`.
3. ~~**SEO/GEO Single Source of Truth Drift**~~ (`T005`) — **Resolved by `TA014`**: Canonical domain migrated to `https://yousifamr.com` (with `VITE_SITE_URL` override); homepage JSON-LD, `dist/sitemap.xml`, `dist/robots.txt`, and `dist/llms.txt` are now generated at build time from `portfolioData.ts` and `caseStudies.ts`, and stale `public/` SEO files were removed.
4. ~~**Outdated Case Study Content**~~ (`P007`) — **Resolved by `TA016`**: Rewrote `src/data/caseStudies.ts` (`portfolio`) in the concise 5-section hybrid format grounded in confirmed `P001`–`P007` and `T001`–`T005`, with fresh `.webp` screenshots and legacy asset cleanup.
5. ~~**Hardcoded Prerender Routes**~~ (`T001`, `P007`) — **Resolved by `TA013` & `TA014`**: `scripts/prerender.mjs` dynamically discovers all case study slugs via `getPrerenderRoutes()` and generates `dist/sitemap.xml`, `dist/robots.txt`, and `dist/llms.txt` automatically.
6. ~~**Commented-Out Legacy Code** (`P001`)~~ — **Resolved by `TA004`**: Removed `flagshipBenchmarks` and dead icon imports from `RecruiterHero.tsx` and the commented `achievements` block + `ArrowRight` import from `ExperienceTimeline.tsx`.
7. **Unused Fields & Assets**:
   - ~~Unused `showcase.title`, `showcase.description`, `recruiter.metrics` in `portfolioData.ts`~~ — **Resolved by `TA003`** (along with `experience[].achievements`, and Hero/Footer/`/links` copy centralized in `portfolioData.ts`).
   - ~~Duplicate `.png` alongside `.avif`/`.webp` in `public/projects/` (`forthmark`, `grabit`, `rivu`)~~ — **Intentionally kept (Owner Decision)**: `.png` files serve as high-quality original backups (`TA005` cancelled).
   - ~~Potentially unused `public/ya-logo-watermark-xl-2x.png`, `public/projects/place_holder.webp`, and `framework.webp` files~~ — **Intentionally kept (Owner Decision)**: `ya-logo-watermark-xl-2x.png` is used for email signatures, and unused media assets are not deleted unless they actively harm the project (`TA005` cancelled).
8. ~~**Token & Icon Duplication in `/links`** (`P006`, `T002`)~~ — **Resolved by `TA012`**: `LinksPage.tsx` now uses a local `.dark` container with semantic design tokens (zero raw hex colors), reuses `PersonalLogo` and `WhatsAppIcon`, sizes ghost contact buttons with `w-fit` + equal gaps, and attaches the shared client WhatsApp greeting.
9. ~~**Contact Form Error Handling & Hardcoded Key** (`P005`, `T004`)~~ — **Resolved by `TA009`**: `ContactSection.tsx` now reads `VITE_WEB3FORMS_ACCESS_KEY` (documented in `.env.example`), includes a hidden `botcheck` honeypot, renders an honest `role="alert"` inline error banner with Retry + direct fallback links, uses shared `WhatsAppIcon`, and removes dead imports/state.
