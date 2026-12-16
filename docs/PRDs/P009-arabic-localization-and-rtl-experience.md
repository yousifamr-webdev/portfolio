# P009: Arabic Localization (Egyptian Dialect) & RTL Experience

- **Status**: `Confirmed`
- **Owner**: Yousif Amr
- **Related Docs**: [P001](./P001-brand-differentiation-and-visual-identity.md), [P002](./P002-theatrical-intro-and-persona-gate.md), [P003](./P003-dual-view-persona-experience.md), [P006](./P006-links-bio-and-promo-reel-page.md), [P007](./P007-case-studies-system.md), [P008](./P008-client-referral-system.md), [T001](../TDRs/T001-frontend-stack-and-static-prerendering.md), [T002](../TDRs/T002-styling-and-design-tokens-architecture.md), [T003](../TDRs/T003-static-typed-data-layer-and-client-state.md), [T005](../TDRs/T005-seo-geo-and-analytics-architecture.md)

---

## 1. Problem & Context

A significant portion of prospective freelance clients and visitors in Egypt and the region prefer browsing in Arabic, yet robotic literal translations or stiff Modern Standard Arabic (MSA) feel generic and contradict the portfolio's authentic, personal, anti-"AI slop" identity (`P001`). Supporting natural Egyptian Arabic alongside English — with automatic system-language detection, persistent preference storage, and a signature bidirectional letter-morphing switcher — makes the portfolio feel native and memorable to both Arabic- and English-speaking visitors.

---

## 2. Confirmed Decisions

1. **Natural Egyptian Common Dialect (العامية المصرية) Across Both Views**:
   - Arabic copy must be written natively in natural, conversational Egyptian Arabic rather than a literal word-for-word translation of the English copy.
   - Use natural Egyptian dialect across **both** `VIEW_SHOWCASE` (Clients/Curious) and `VIEW_TECHNICAL` (Recruiters), while keeping technical stack names, tools, and project names in English (e.g., `React`, `TypeScript`, `NestJS`, `Grabit`, `Forthmark`, `Rivu`) — matching how Egyptian developers naturally speak.
   - Maintain the portfolio's established scannability, brevity, and persona distinction (`P001`, `P003`).
2. **Full Route Coverage**:
   - Arabic localization covers **all routes**: Homepage (`/`), Bio & Promo Reel (`/links`), and full Case Studies (`/case-study/:slug`, including `portfolio` and `grabit`).
3. **Clever Bidirectional Letter-Morphing Toggle (`EN` ↔ `ع` / `عربي`)**:
   - The language switcher button uses a bespoke, clever bidirectional SVG letter-morphing animation morphing Latin `EN` ↔ Arabic `ع` (or `عربي`) in both directions (`EN → ع` and `ع → EN`) rather than a generic fade, slide, or flip transition.
   - Mounted in `Navbar` (desktop + mobile drawer), `IntroOverlay` (before persona selection), and `/links` (standalone page without `Navbar`).
4. **Automatic System Language Detection & `localStorage` Persistence**:
   - On a visitor's first visit (when no saved preference exists), automatically detect the device/browser system language and default to Arabic (`ar`) when Arabic is preferred, otherwise English (`en`).
   - Whenever the user explicitly selects a language, store that preference in `localStorage` so subsequent visits always remember their choice (overriding automatic system detection).
5. **On-Demand Arabic Webfont (`Tajawal`)**:
   - Keep zero-latency system fonts for English (`P001`, `T002`), and load **`Tajawal`** (`400;500;700`, `display=swap`) on demand only when Arabic (`lang="ar"`) is active.
6. **Localized `/ar` Routes, Arabic SEO/GEO & Prerendering (`T001`, `T005`)**:
   - Serve Arabic on dedicated path-prefixed routes (`/ar`, `/ar/links`, `/ar/case-study/:slug`) with build-time static prerendering (`<html lang="ar" dir="rtl">`), `hreflang` alternates (`en`, `ar-EG`, `x-default`), Arabic Open Graph social previews, and bilingual `dist/sitemap.xml`, `dist/llms.txt`, and JSON-LD (`knowsLanguage`).
   - Switching language via the toggle navigates cleanly between the English and `/ar` equivalent of the current route (preserving hash/query state) and saves the preference in `localStorage`; first-time visitors on English routes with an Arabic system language and no saved preference auto-redirect to the `/ar` equivalent.
   - Maintain strict `P008` referral privacy: zero referral or discount copy may appear in prerendered Arabic HTML, OG tags, JSON-LD, or `dist/llms.txt`.

---

## 3. Open Questions

None — all Arabic localization, dialect, toggle, typography, and `/ar` SEO/GEO decisions are **Confirmed**.
