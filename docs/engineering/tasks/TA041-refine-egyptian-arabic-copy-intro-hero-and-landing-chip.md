# TA041: Refine Egyptian Arabic Copy (`عايز أتفرج`, Hero Line & `صفحة تعريفية`)

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA035](./TA035-localize-homepage-intro-nav-and-footer-egyptian-arabic.md)
- **Related Docs**: [P002](../../PRDs/P002-theatrical-intro-and-persona-gate.md), [P003](../../PRDs/P003-dual-view-persona-experience.md), [P005](../../PRDs/P005-frictionless-contact-and-lead-capture.md), [P009](../../PRDs/P009-arabic-localization-and-rtl-experience.md), [T003](../../TDRs/T003-static-typed-data-layer-and-client-state.md)

---

## What

Apply three owner-confirmed Egyptian Arabic copy refinements:
1. Update `IntroOverlay` `justCurious` label (`src/data/uiCopy.ts`) from `"بشوف بس"` to `"عايز أتفرج"` (and check `Navbar` `personaLabels.curious` consistency).
2. Update `ClientHero` Arabic subtitle line (`src/data/portfolioData.ts`) from `"الفكرة؟ موقع يطلع تمنه ويكبّر شغلك."` to `"الفكرة؟ موقع يجبلك تمنه ويكبّر شغلك."`.
3. Update `ContactSection` Arabic `"Landing Page"` intent chip (`src/data/portfolioData.ts`) from `"Landing Page"` to `"صفحة تعريفية (Landing Page)"`.

## Why

Refines the Egyptian Arabic voice (`P009`) to match the owner's exact phrasing on the Intro CTA, Client Hero value proposition, and Contact inquiry chips while keeping centralized copy in `src/data/` (`T003`).

## How

### Approach
1. In `src/data/uiCopy.ts`, update `homepageUiCopy.ar.intro.justCurious` from `"بشوف بس"` to `"عايز أتفرج"`.
2. In `src/data/portfolioData.ts`, update:
   - `arabicPortfolioOverlay.showcase.subtitleLines[1]` to `"الفكرة؟ موقع يجبلك تمنه ويكبّر شغلك."`.
   - `arabicPortfolioOverlay.contact.showcase.intentTags` `"Landing Page"` entry to `"صفحة تعريفية (Landing Page)"`.

### Likely Affected Files
- `src/data/uiCopy.ts`
- `src/data/portfolioData.ts`

### Guardrails
- Preserve English copy untouched and keep `ContactSection` `selectedIntent` working cleanly when switching languages.
- Keep `IntroOverlay` `"عايز أتفرج"` pill fitting cleanly on `375px` mobile (`whitespace-nowrap`).

### Verification
- [x] `IntroOverlay` in Arabic displays `"عايز أتفرج"` without text clipping on `375px` mobile.
- [x] `/ar` Client Hero displays `"الفكرة؟ موقع يجبلك تمنه ويكبّر شغلك."`.
- [x] `/ar` `ContactSection` (Client view) displays `"صفحة تعريفية (Landing Page)"` in the intent chips.
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
