# System Architecture

- **Last Updated**: 2026-12-14
- **Related TDRs**: [T001](../TDRs/T001-frontend-stack-and-static-prerendering.md), [T002](../TDRs/T002-styling-and-design-tokens-architecture.md), [T003](../TDRs/T003-static-typed-data-layer-and-client-state.md), [T004](../TDRs/T004-contact-form-delivery-web3forms.md), [T005](../TDRs/T005-seo-geo-and-analytics-architecture.md)

---

## 1. High-Level Overview

The portfolio is a **static, build-time prerendered React 19 Single-Page Application** hosted on Vercel. There is no custom backend server or database; content is served from typed static TypeScript modules, client state lives in React Context + browser storage, and contact form messages are dispatched client-side to Web3Forms.

```mermaid
flowchart TD
    subgraph Build["Build Pipeline (npm run build)"]
        TC["npm run typecheck (tsc --noEmit, strict)"]
        V1["vite build (Client Bundle -> dist/)"]
        V2["vite build --ssr (src/entry-server.tsx -> dist-ssr/)"]
        PR["scripts/prerender.mjs (Renders /, /links, /case-study/portfolio)"]
        TC --> V1 --> V2 --> PR
    end

    subgraph Hosting["Vercel Static Hosting"]
        HTML["Prerendered HTML + Static Assets (dist/)"]
        RW["vercel.json SPA Rewrite /(.*) -> /index.html"]
    end

    subgraph Runtime["Browser Runtime (src/main.tsx)"]
        Hydrate["hydrateRoot / createRoot"]
        Theme["ThemeProvider (localStorage: portfolio-theme)"]
        Persona["PersonaProvider (sessionStorage: user_persona)"]
        Router["BrowserRouter -> App / SiteShell"]
        Hydrate --> Theme --> Persona --> Router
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
├── docs/                            # PRDs, TDRs, Engineering, Design System & Tasks (TAXXX)
├── index.html                       # HTML shell, favicon, base OG & JSON-LD
├── vercel.json                      # Trailing slash config + SPA fallback rewrite
├── tailwind.config.js               # Semantic CSS-var color mappings, darkMode: class
├── eslint.config.js                 # ESLint 9 flat config
├── scripts/
│   └── prerender.mjs                # Static HTML prerendering script
├── public/                          # Static assets (portraits, project media, resume PDF, reel.mp4, SEO files)
└── src/
    ├── main.tsx                     # Client entry (hydration + providers)
    ├── entry-server.tsx             # SSR entry for build-time prerendering
    ├── App.tsx                      # LayoutGroup, SiteShell, Routes, Analytics
    ├── index.css                    # Design tokens (:root / .dark), architectural grid, custom controls
    ├── context/
    │   ├── PersonaContext.tsx       # Persona & view state (sessionStorage)
    │   └── ThemeContext.tsx         # Dark/Light theme state (localStorage)
    ├── data/
    │   ├── portfolioData.ts         # Primary typed content source
    │   ├── caseStudies.ts           # Case study articles (portfolio slug currently outdated)
    │   └── navigation.ts            # Persona-aware navbar/footer links
    ├── pages/
    │   ├── PortfolioHome.tsx        # Main portfolio page (Hero + 4 sections)
    │   ├── LinksPage.tsx            # Standalone /links promo reel & bio page
    │   └── CaseStudyPage.tsx        # Long-form /case-study/:slug reader
    ├── components/
    │   ├── intro/IntroOverlay.tsx   # Fullscreen theatrical persona gate
    │   ├── navigation/Navbar.tsx    # Sticky nav, scroll-spy, persona switcher, theme toggle
    │   ├── hero/                    # ClientHero.tsx (VIEW_SHOWCASE), RecruiterHero.tsx (VIEW_TECHNICAL)
    │   ├── sections/                # ProjectsSection, ExperienceTimeline, TechStackBento, ContactSection
    │   ├── footer/Footer.tsx        # Multi-column footer + colophon + copy email
    │   ├── ui/                      # Logo, WatermarkMonogram, DepthSeparator, HamburgerButton, ProjectGalleryModal, SocialIcons
    │   └── ScrollToTop.tsx          # Route change scroll reset
    └── utils/
        ├── motion.ts                # Shared Framer Motion spring transition
        ├── scroll.ts                # Navbar-offset smooth scrolling helper
        └── seo.ts                   # Build-time + client-side SEO meta & JSON-LD manager
```

---

## 3. Routing & Chrome Visibility Matrix

Managed inside `SiteShell` (`src/App.tsx`):

| Route | Page Component | `IntroOverlay` | `Navbar` | `Footer` | Prerendered? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/` (and `*`) | `PortfolioHome` | Shown until persona selected (`!isIntroComplete`) | Shown once `persona !== null` | Always mounted (behind `inert` when intro active) | Yes (`dist/index.html`) |
| `/links` | `LinksPage` | Bypassed | Hidden | Hidden | Yes (`dist/links/index.html`) |
| `/case-study/:slug` | `CaseStudyPage` | Bypassed | Shown | Shown | Only `/case-study/portfolio` (hardcoded) |

---

## 4. State & Cross-Component Communication

1. **Theme State (`ThemeContext`)**:
   - Default: `"dark"`. Persisted in `localStorage["portfolio-theme"]`.
   - Syncs `.dark` / `.light` class on `document.documentElement`.
2. **Persona State (`PersonaContext`)**:
   - `persona`: `"client" | "recruiter" | "curious" | null`.
   - Derived `view`: `"recruiter"` → `"VIEW_TECHNICAL"`; `"client"` or `"curious"` → `"VIEW_SHOWCASE"`; `null` → `null` (renders `RecruiterHero` as fallback).
   - Persisted in `sessionStorage["user_persona"]`.
   - `IntroOverlay` separately stores `sessionStorage["has_seen_theatrical_intro"]`.
3. **Hero-to-Project Jump (`CustomEvent`)**:
   - `ClientHero` dispatches `window.dispatchEvent(new CustomEvent("focus-project", { detail: { projectId } }))`.
   - `ProjectsSection` listens, resets filter to `"All"` if needed, scrolls to `#project-<id>`, and triggers a 750ms wiggle highlight when intersecting.
4. **Cross-Route Section Scrolling (`location.state`)**:
   - Navigating from `/case-study/:slug` back to a homepage section passes `navigate("/", { state: { scrollTo: "#projects" } })`, consumed by `PortfolioHome` on mount.

---

## 5. Known Technical Debt Inventory (To Address in Cleanup Phase)

> Tracked here from the codebase audit; items resolved by completed `TAXXX` tasks are struck through below.

1. ~~**Missing TypeScript Compiler Setup**~~ (`T001`) — **Resolved by `TA001`**: `typescript` is a devDependency, a strict root `tsconfig.json` covers `src/`, and `npm run build` runs `npm run typecheck` (`tsc --noEmit`) before bundling.
2. ~~**Broken Featured Project Reference**~~ (`P004`, `T003`) — **Resolved by `TA002`**: `featuredProject.projectId` is now `"grabit-marketplace"`.
3. **SEO/GEO Single Source of Truth Drift** (`T005`): `index.html` JSON-LD and `public/llms.txt` contain stale project names/URLs and omit `Rivu`.
4. **Outdated Case Study Content** (`P007`): `src/data/caseStudies.ts` (`portfolio`) is outdated and does not reflect current architecture/decisions.
5. **Hardcoded Prerender Routes** (`T001`, `P007`): `scripts/prerender.mjs` and `public/sitemap.xml` hardcode `/case-study/portfolio`.
6. ~~**Commented-Out Legacy Code** (`P001`)~~ — **Resolved by `TA004`**: Removed `flagshipBenchmarks` and dead icon imports from `RecruiterHero.tsx` and the commented `achievements` block + `ArrowRight` import from `ExperienceTimeline.tsx`.
7. **Unused Fields & Assets**:
   - ~~Unused `showcase.title`, `showcase.description`, `recruiter.metrics` in `portfolioData.ts`~~ — **Resolved by `TA003`** (along with `experience[].achievements`, and Hero/Footer/`/links` copy centralized in `portfolioData.ts`).
   - ~~Duplicate `.png` alongside `.avif`/`.webp` in `public/projects/` (`forthmark`, `grabit`, `rivu`)~~ — **Intentionally kept (Owner Decision)**: `.png` files serve as high-quality original backups (`TA005` cancelled).
   - ~~Potentially unused `public/ya-logo-watermark-xl-2x.png`, `public/projects/place_holder.webp`, and `framework.webp` files~~ — **Intentionally kept (Owner Decision)**: `ya-logo-watermark-xl-2x.png` is used for email signatures, and unused media assets are not deleted unless they actively harm the project (`TA005` cancelled).
8. **Token & Icon Duplication in `/links`** (`P006`, `T002`): `LinksPage.tsx` hardcodes hex colors and inline SVGs instead of using design tokens and shared UI components.
9. **Contact Form Error Handling & Hardcoded Key** (`P005`, `T004`): `ContactSection.tsx` hardcodes Web3Forms `access_key`, silently falls back to `mailto:` while showing `"Message Dispatched!"`, and contains unused `errorMessage` state and `LinkedInIcon` import.
