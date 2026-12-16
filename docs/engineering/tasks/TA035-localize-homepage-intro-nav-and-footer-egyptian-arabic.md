# TA035: Author Egyptian Arabic Copy & Localize Homepage, Intro, Navigation & Footer

- **Status**: `Done`
- **Last Groomed**: `2026-12-15`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA032](./TA032-add-language-context-detection-and-rtl-sync.md), [TA034](./TA034-implement-rtl-layout-and-arabic-typography.md)
- **Related Docs**: [P001](../../PRDs/P001-brand-differentiation-and-visual-identity.md), [P002](../../PRDs/P002-theatrical-intro-and-persona-gate.md), [P003](../../PRDs/P003-dual-view-persona-experience.md), [P004](../../PRDs/P004-projects-showcase-and-interactive-gallery.md), [P005](../../PRDs/P005-frictionless-contact-and-lead-capture.md), [P008](../../PRDs/P008-client-referral-system.md), [P009](../../PRDs/P009-arabic-localization-and-rtl-experience.md), [T003](../../TDRs/T003-static-typed-data-layer-and-client-state.md)

---

## What

Author natural, conversational Egyptian colloquial Arabic (العامية المصرية) copy — never literal English-to-Arabic translations — across **both** `VIEW_SHOWCASE` and `VIEW_TECHNICAL` (keeping tech stack, tools, and project names like `React`, `TypeScript`, `Grabit` in English), and wire localized content across `IntroOverlay`, `Navbar`, `ReferralBanner`, `ClientHero`, `RecruiterHero`, `ProjectsSection` (including filters and `ProjectGalleryModal`), `ExperienceTimeline`, `TechStackBento`, `ContactSection` (including persona intent chips, referral fallback, error/success states, and WhatsApp greetings), and `Footer`.

## Why

Delivering a genuinely Egyptian Arabic voice across both views fulfills `P009` and preserves the portfolio's personal, scannable, anti-"AI slop" tone (`P001`) while keeping all editable copy centralized in `src/data/` (`T003`) and preserving the clear focus split between `VIEW_SHOWCASE` (Clients/Curious) and `VIEW_TECHNICAL` (Recruiters) (`P003`).

## How

### Approach
1. Add typed Egyptian Arabic data alongside English in `src/data/` (keeping `portfolioData.ts` and `navigation.ts` as the single source of truth without duplicating structural fields like URLs, IDs, or image paths).
2. Author natural Egyptian Arabic copy for every homepage surface (keeping technical stack/tool/project names in English):
   - `IntroOverlay`: greeting/question, persona buttons (`Potential client`, `Recruiter`, `Just curious`), and `Skip →`.
   - `Navbar` & `HamburgerButton`: persona-aware nav links, active mode pill labels (`Client`, `Recruiter`, `Curious`, `Switch View`), theme toggle accessible label, hamburger open/close `aria-label`, and mobile drawer labels.
   - `ClientHero` & `RecruiterHero`: concise headlines, subcopy, CTAs, availability/location/timezone labels, trust highlights, and featured project card labels.
   - `ProjectsSection` & `ProjectGalleryModal`: section eyebrow/heading, localized category filter display labels (keeping canonical English filter keys `"All" | ProjectCategory` internally so filtering and `focus-project` never break on language toggle), project summaries (`impact` and `technicalImpact`), action buttons (`Live site`, `Case study`, `Gallery`), and gallery modal controls/aria labels.
   - `ExperienceTimeline` & `TechStackBento`: section eyebrows/headings, role/period descriptions, and localized skill category display labels (keeping canonical English `category.name` keys for `iconMap` lookup in `TechStackBento.tsx`).
   - `ContactSection`, `ReferralBanner` & `src/utils/referral.ts`: persona-aware headlines/subcopy, intent chips (keying/resetting `selectedIntent` on both `contactKey` and `language` so switching language updates the selected chip cleanly), form field labels/placeholders, validation/error/success messages, referral banner & fallback input copy (keeping discount copy hidden when no referral is active or in `VIEW_TECHNICAL` per `P008`), and Egyptian Arabic WhatsApp prefilled greetings (updating `appendReferralToWhatsApp` in `src/utils/referral.ts` to accept an optional `language` so Arabic messages append an Egyptian Arabic referral label instead of hardcoded English `"Referral code:"`).
   - `Footer`: tagline, navigation headings, copy-email feedback, and colophon.
3. Wire all listed components to read active language from `useLanguage()` and render the matching copy cleanly.

### Likely Affected Files
- `src/data/portfolioData.ts`
- `src/data/navigation.ts`
- `src/utils/referral.ts`
- `src/components/intro/IntroOverlay.tsx`
- `src/components/navigation/Navbar.tsx`
- `src/components/ui/HamburgerButton.tsx`
- `src/components/ui/ReferralBanner.tsx`
- `src/components/hero/ClientHero.tsx`
- `src/components/hero/RecruiterHero.tsx`
- `src/components/sections/ProjectsSection.tsx`
- `src/components/ui/ProjectGalleryModal.tsx`
- `src/components/sections/ExperienceTimeline.tsx`
- `src/components/sections/TechStackBento.tsx`
- `src/components/sections/ContactSection.tsx`
- `src/components/footer/Footer.tsx`

### Blast Radius & Guardrails
- **Natural Egyptian Dialect (`P009`)**: No literal English-to-Arabic translations or robotic MSA phrasing — every string must read naturally in Egyptian Arabic while keeping tech stack & project names (`React`, `TypeScript`, `NestJS`, `Grabit`, `Forthmark`, `Rivu`) in English.
- **Scannability & Persona Split (`P001`, `P003`)**: Keep heroes and sections concise and scannable; do not re-enable removed verbose blocks, and keep technical jargon out of `VIEW_SHOWCASE` copy.
- **Canonical Keys & Consumers**: Preserve canonical English `ProjectCategory` and `SkillCategory.name` keys (used by `ProjectsSection` filters, `TechStackBento`'s `iconMap`, and `src/utils/seo.ts`) and keep `portfolioData.ts` backward-compatible with `src/utils/seo.ts` and `LinksPage.tsx` until `TA036`/`TA038`.
- **Referral Privacy & Lead Triage (`P008`, `T004`)**: Zero referral/discount copy visible without an active referral code or in `VIEW_TECHNICAL`, zero leakage into prerendered HTML or `llms.txt`, and keep Web3Forms hidden submission metadata (`referral_code`, `subject`, `botcheck`) reliable.

### Verification
- [x] Switching to Arabic updates all visible copy across `IntroOverlay`, `Navbar`, `ReferralBanner` (when active), both Hero views (`VIEW_SHOWCASE` & `VIEW_TECHNICAL`), `ProjectsSection`, `ProjectGalleryModal`, `ExperienceTimeline`, `TechStackBento`, `ContactSection`, and `Footer` with zero untranslated English UI chrome left behind.
- [x] Switching back to English restores all original English copy cleanly.
- [x] Contact form submission, copy-email, and WhatsApp links work accurately in both languages (including with an active `?ref=` code).
- [x] Visually verified in browser across both personas (`VIEW_SHOWCASE` and `VIEW_TECHNICAL`) and both themes (`dark` and `light`).
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
