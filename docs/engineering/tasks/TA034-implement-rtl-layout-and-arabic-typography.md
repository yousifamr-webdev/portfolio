# TA034: Implement RTL Layout, Logical Spacing & On-Demand Arabic Typography

- **Status**: `Done`
- **Last Groomed**: `2026-12-15`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA032](./TA032-add-language-context-detection-and-rtl-sync.md)
- **Related Docs**: [P001](../../PRDs/P001-brand-differentiation-and-visual-identity.md), [P009](../../PRDs/P009-arabic-localization-and-rtl-experience.md), [T002](../../TDRs/T002-styling-and-design-tokens-architecture.md), [Design Tokens](../design-system/tokens.md), [Design System Usage Guide](../design-system/usage.md)

---

## What

Audit and adapt the portfolio's layout, CSS directional utilities, directional icons/animations, and on-demand Arabic webfont typography so that switching `<html dir="rtl" lang="ar">` renders a clean, architectural right-to-left experience across all routes (desktop and mobile) while keeping English 100% on zero-latency system fonts.

## Why

Simply translating text strings while leaving physical `left`/`right` margins, `text-left`, directional arrow icons, uppercase letter-spacing (`tracking-[0.2em]`), and LTR-only animations untouched breaks Arabic legibility and visual craft (`P001`, `P009`). Arabic letters connect cursively and break visually if wide `tracking-*` is applied to them, and loading a lightweight Arabic webfont only when `lang="ar"` is active delivers architectural typography quality without penalizing English visitors (`P001`, `T002`).

## How

### Approach
1. **On-Demand Arabic Webfont Loading**:
   - Keep English (`lang="en"`) 100% on Tailwind's default system `font-sans` and `font-mono` (zero external font requests when Arabic is not active).
   - When `language === "ar"`, dynamically load a lightweight Arabic webfont (e.g., `IBM Plex Sans Arabic` or `Cairo`, weights `400;500;600;700`, `display=swap`, scoped with Arabic subset) and apply it via `:lang(ar)` / `html[lang="ar"]` in `src/index.css` with graceful system Arabic fallbacks.
2. **Arabic Typography Rules (`src/index.css` & `SectionEyebrow`)**:
   - Disable wide letter-spacing (`tracking-[0.2em–0.24em]` / `tracking-tight`) on Arabic text (`:lang(ar)` / `[dir="rtl"]`) so cursive Arabic ligatures never detach, while tuning line-height for comfortable Arabic reading rhythm.
3. **Logical Layout & Directional Mirroring**:
   - Audit and convert directional Tailwind utilities across shared UI, homepage, `/links`, and `/case-study/:slug` components to logical equivalents (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`), specifically addressing verified physical styles:
     - `src/index.css`: add an RTL marquee keyframe (`translate3d(0,0,0) → translate3d(50%,0,0)`) for `[dir="rtl"] .referral-marquee-track` so the continuous marquee never clips/jumps in RTL.
     - `ReferralBanner.tsx`: convert `right-0 bg-gradient-to-l` → `end-0 rtl:bg-gradient-to-r`, `pl-1.5 pr-3 sm:pl-2 sm:pr-6 md:pr-10` → `ps-1.5 pe-3 sm:ps-2 sm:pe-6 md:pe-10`, and `text-left` → `text-start`.
     - `ExperienceTimeline.tsx`: convert `border-l pl-6 sm:pl-10 md:pl-12` and `-left-[1.95rem] sm:-left-[2.85rem] md:-left-[3.35rem]` → `border-s ps-*` and `-start-*`.
     - `ProjectGalleryModal.tsx`: flip or `dir="ltr"`-isolate the zoom `<input type="range">` `linear-gradient(to right, ...)` fill track and mirror `ChevronLeft` / `ChevronRight` pagination icons with `rtl:rotate-180`.
     - `MobileCaseStudyNav.tsx`: convert `text-left` → `text-start` and `ml-auto` → `ms-auto`; `CaseStudyPage.tsx`: mirror `ArrowDownLeft` back-to-projects icon (`rtl:scale-x-[-1]`).
     - `IntroOverlay.tsx` & `Footer.tsx`: isolate `YOUSIF AMR` / `Web Development` wide-tracked wordmarks (`tracking-[0.42em]`, `pl-[0.42em]`) with `dir="ltr"` (or remove wide tracking on Arabic text), convert `Skip →` to `end-6 top-6 sm:end-8 sm:top-8`, and convert `Footer.tsx` `ml-2`, `pl-3`, `hover:translate-x-1`, `sm:text-left` to logical equivalents (`ms-2`, `ps-3`, `rtl:hover:-translate-x-1`, `sm:text-start`).
     - `ProjectsSection.tsx`: convert `lg:pl-2` → `lg:ps-2`; `LinksPage.tsx`: mirror `ArrowRight` (`rtl:rotate-180`, `rtl:group-hover:-translate-x-[3px]`), convert `Watch reel` to `end-[18px]`, and convert the `PersonalLogo` CTA watermark to `-end-[10px]`.
   - Mirror directional arrows (`ArrowRight`, `ArrowLeft`, `ChevronRight`, `ArrowDownRight`, etc.) via `rtl:rotate-180` / `rtl:scale-x-[-1]` where they indicate forward/back reading flow.
   - Isolate inherently LTR tokens (`PersonalLogo` YA monogram, `WatermarkMonogram`, phone numbers, email addresses, URLs, referral codes, and inline English tech terms) with `dir="ltr"` where needed so bidi punctuation and digits never scramble.

### Likely Affected Files
- `src/index.css`
- `src/context/LanguageContext.tsx` *(on-demand Arabic stylesheet/font loader when `language === "ar"`)*
- `src/components/ui/SectionEyebrow.tsx`
- `src/components/ui/ReferralBanner.tsx`
- `src/components/ui/ProjectGalleryModal.tsx`
- `src/components/navigation/Navbar.tsx`
- `src/components/intro/IntroOverlay.tsx`
- `src/components/hero/ClientHero.tsx`
- `src/components/hero/RecruiterHero.tsx`
- `src/components/sections/ProjectsSection.tsx`
- `src/components/sections/ExperienceTimeline.tsx`
- `src/components/sections/TechStackBento.tsx`
- `src/components/sections/ContactSection.tsx`
- `src/components/footer/Footer.tsx`
- `src/pages/LinksPage.tsx`
- `src/pages/CaseStudyPage.tsx`
- `src/components/case-study/MobileCaseStudyNav.tsx`

### Blast Radius & Guardrails
- **Zero English Font Penalty (`P001`, `T002`)**: Zero external font network requests while the visitor remains in English (`lang="en"`).
- **Theme & LTR Parity**: Keep Dark Mode (default) and Light Mode 100% visually intact in LTR (`en`) with zero regressions, and avoid Tailwind v3 `/opacity` modifiers on custom CSS-variable color tokens (`design-system/usage.md` §1.1).
- **Mobile GPU Performance**: Preserve mobile 60/120fps GPU smoothness rules (`transform: translate3d(...)`, `contain: layout paint`, no `backdrop-blur-*` on `< sm`, and `prefers-reduced-motion: reduce`).
- **SSR Safety**: Guard dynamic `<link>` webfont injection with `typeof document !== "undefined"` and idempotently deduplicate the `<link>` element so repeated language toggles never inject duplicate tags.

### Verification
- [x] In English (`lang="en"`), zero external webfont requests appear in the browser Network tab.
- [x] Switching to Arabic (`lang="ar"`) loads the Arabic webfont on demand and applies it cleanly across headings, eyebrows, and body copy with connected cursive glyphs (no broken letter-spacing).
- [x] In `dir="rtl"`, zero horizontal overflow occurs on mobile (`375px`) or desktop (`1280px+`) across `/`, `/links`, and `/case-study/:slug`.
- [x] Phone numbers, emails, URLs, referral codes, and the `YA` monogram render cleanly without RTL bidi scrambling.
- [x] Visually verified in browser in both Dark and Light modes (LTR and RTL).
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
