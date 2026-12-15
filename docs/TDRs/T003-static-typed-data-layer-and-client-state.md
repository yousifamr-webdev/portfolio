# T003: Static Typed Data Layer & Client State

- **Status**: `Confirmed`
- **Owner**: Yousif Amr
- **Related Docs**: [P002](../PRDs/P002-theatrical-intro-and-persona-gate.md), [P003](../PRDs/P003-dual-view-persona-experience.md), [P004](../PRDs/P004-projects-showcase-and-interactive-gallery.md), [Database](../engineering/database.md)

---

## 1. Context

As a personal portfolio with low update frequency and zero multi-user write workflows, the site currently stores all content in typed static TypeScript modules and manages UI state via React Context + browser storage (`sessionStorage` and `localStorage`).

---

## 2. Current Implementation

1. **Static Typed Data Modules (`src/data/`)**:
   - `src/data/portfolioData.ts` — Identity (name, email, phone, socials), recruiter profile data, showcase profile data, `projects[]`, `experience[]`, `skillCategories[]`.
   - `src/data/caseStudies.ts` — Structured case study documents keyed by slug (`getCaseStudy(slug)`, `getAllCaseStudies()`, `getCaseStudySlugs()`). Currently contains the rewritten `portfolio` case study (`TA016`).
   - `src/data/navigation.ts` — Persona-dependent navigation link arrays (`recruiterLinks` vs `showcaseLinks`).
   - `src/data/referrals.ts` — Static typed map of active client referral codes to discount percentages (`REFERRAL_DISCOUNTS`, e.g. 10% standard / 20% for `VIP20`).
2. **Client State Contexts (`src/context/`)**:
   - `PersonaContext.tsx`:
     - Holds `persona: "client" | "recruiter" | "curious" | null`, derived `view: "VIEW_SHOWCASE" | "VIEW_TECHNICAL" | null`, `isIntroComplete`, `shouldAnimateIntroExit`.
     - Persisted in `sessionStorage` (`user_persona`).
     - `IntroOverlay.tsx` separately uses `sessionStorage` (`has_seen_theatrical_intro`).
   - `ThemeContext.tsx`:
     - Holds `theme: "dark" | "light"`, persisted in `localStorage` (`portfolio-theme`).
   - `ReferralContext.tsx`:
     - Captures and sanitizes `?ref=<CODE>` across routes, strips `?ref=` from the URL bar, persists `{ code, savedAt }` in `localStorage` (`portfolio-referral`, 30-day TTL), and tracks banner dismissal in `sessionStorage` (`portfolio-referral-banner-dismissed`).
3. **Cross-Component Events**:
   - `ClientHero.tsx` dispatches `window.dispatchEvent(new CustomEvent("focus-project", { detail: { projectId } }))`, listened to by `ProjectsSection.tsx`.

---

## 3. Observed Technical Debt & Drift

- ~~**Dead / Unused Fields in `portfolioData.ts`**~~ — **Resolved by `TA003`**:
  - Removed unused `showcase.title`, `showcase.description`, `recruiter.metrics`, and `experience[].achievements` from `PortfolioData` and `portfolioData`.
- ~~**Broken ID Reference**~~ — **Resolved by `TA002`**:
  - `showcase.featuredProject.projectId` now matches the renamed `"grabit-marketplace"` project (previously `"ecommerce-nestjs"`).
- ~~**Hardcoded Copy Outside Data Layer**~~ — **Resolved by `TA003` & `TA007`**:
  - Hero copy (`ClientHero.tsx`, `RecruiterHero.tsx`), `LinksPage.tsx` tagline (and `getLinksSeo()`), `Footer.tsx` tagline/colophon/location/source URL, and `ContactSection.tsx` persona-specific copy, WhatsApp greetings, and intent chips are now centralized in `portfolioData.ts`.

---

## 4. Confirmed Decisions

1. **Strict Content Centralization in `src/data/` (Cleanup Phase)**:
   - Move all editable copy — hero headlines/descriptions, persona-specific contact copy and intent chips, `/links` tagline, and availability status — into `src/data/portfolioData.ts` so UI components remain purely presentational and content never drifts across files.
2. **Static TypeScript Data Without a Database**:
   - Continue using static typed TypeScript modules under `src/data/` with no CMS or database for the foreseeable future. If a database is ever added later, document its engine and ERD in `docs/engineering/database.md` first.
3. **Client-Only Referral State & Discount Map (`P008`)**:
   - Manage referral state via `ReferralContext` (`src/context/ReferralContext.tsx`), static discount map `src/data/referrals.ts` (`REFERRAL_DISCOUNTS`), and helpers (`src/utils/referral.ts`), persisting `{ code, savedAt }` in `localStorage` (`portfolio-referral`) with a 30-day TTL and tracking top-banner dismissal in `sessionStorage` (`portfolio-referral-banner-dismissed`). Unknown codes not in `REFERRAL_DISCOUNTS` are rejected client-side without a backend.

---

## 5. Open Questions

None — all data layer and client state decisions are **Confirmed**.
