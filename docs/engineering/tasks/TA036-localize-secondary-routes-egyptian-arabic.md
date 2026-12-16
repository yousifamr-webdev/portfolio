# TA036: Localize `/links` Bio & Promo Reel Page in Egyptian Arabic

- **Status**: `Done`
- **Last Groomed**: `2026-12-15`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA032](./TA032-add-language-context-detection-and-rtl-sync.md), [TA033](./TA033-build-morphing-en-ar-language-toggle.md), [TA034](./TA034-implement-rtl-layout-and-arabic-typography.md)
- **Related Docs**: [P006](../../PRDs/P006-links-bio-and-promo-reel-page.md), [P008](../../PRDs/P008-client-referral-system.md), [P009](../../PRDs/P009-arabic-localization-and-rtl-experience.md), [T003](../../TDRs/T003-static-typed-data-layer-and-client-state.md)

---

## What

Author natural Egyptian colloquial Arabic copy for the `/links` social bio & promo reel page and wire it into `LinksPage.tsx` (sourced from `src/data/portfolioData.ts`), including tagline, `Watch reel` pill, `See my work` CTA, contact buttons (`WhatsApp`, `Email`, `Call`), referral pill (`<X>% off applied · <CODE>`), WhatsApp prefilled greeting, and fullscreen reel modal controls.

## Why

`/links` is the primary mobile-first social bio funnel for prospective freelance clients (`P006`), many of whom arrive from Arabic-speaking social channels. Localizing `/links` in natural Egyptian Arabic ensures a seamless, high-trust entry into the portfolio (`P009`) while keeping it cleanly separated from long-form case studies (`TA037`).

## How

### Approach
1. Add Egyptian Arabic `/links` copy (tagline, button labels, referral pill format, accessible nav/dialog/button `aria-label`s, and client WhatsApp greeting) in `src/data/portfolioData.ts`.
2. Wire `src/pages/LinksPage.tsx` to read active language from `useLanguage()`, pass `language` to `appendReferralToWhatsApp` (`src/utils/referral.ts`), and render the localized strings cleanly in RTL while keeping the referral code and contact links properly bidi-isolated (`dir="ltr"` where needed).
3. Verify single-line tagline fit (`whitespace-nowrap text-[clamp(12.5px,3.4vw,14px)]`), spacing of the `w-fit` ghost contact row (`WhatsApp`, `Email`, `Call`), and the `LanguageToggle` + `Watch reel` top controls on mobile (`375px`) and desktop (`400px` framed card) in RTL.

### Likely Affected Files
- `src/data/portfolioData.ts`
- `src/utils/referral.ts` *(ensure `appendReferralToWhatsApp` supports `language`, shared with `TA035`)*
- `src/pages/LinksPage.tsx`

### Blast Radius & Guardrails
- **Visual & Brand Fidelity (`P006`)**: Preserve `/links`'s Always-Dark `.dark` container, semantic design tokens (zero raw hex colors), `w-fit` ghost contact button spacing, and 4 bespoke outline social icons.
- **Referral & First-Click Navigation (`P008`, `TA030`)**: Preserve `?ref=` capture, `/links?ref=` first-click primary CTA navigation into Client view, and zero referral/discount leakage when no code is active.
- **Shared Copy & SEO Consumer**: Keep `portfolioData.links.tagline` compatible with `getLinksSeo()` in `src/utils/seo.ts` (localized `/ar/links` SEO wired in `TA038`), and keep the Arabic tagline concise enough to fit cleanly on `375px` mobile without horizontal clipping.
- **Natural Egyptian Dialect (`P009`)**: Natural Egyptian Arabic only — no literal translations.

### Verification
- [x] `/links` renders natural Egyptian Arabic copy and clean RTL layout on mobile (`375px`) and desktop (`400px` framed card) in Always-Dark mode.
- [x] `/links?ref=VIP20` shows the localized referral pill, attaches the code to the Arabic WhatsApp greeting, and navigates to `/` in Client view on the first click of the primary CTA.
- [x] Fullscreen reel modal opens, plays, and closes cleanly via button, backdrop, and `Esc` in Arabic mode.
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
