# TA045: Convert `ReferralBanner` From Scrolling Marquee to Calm Static Bar

- **Status**: `Done`
- **Last Groomed**: `2026-12-18`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: None
- **Related Docs**: [P001](../../PRDs/P001-brand-differentiation-and-visual-identity.md), [P008](../../PRDs/P008-client-referral-system.md), [P009](../../PRDs/P009-arabic-localization-and-rtl-experience.md), [Design System Overview](../design-system/overview.md), [Design System Usage](../design-system/usage.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Replace the continuously scrolling marquee animation in `src/components/ui/ReferralBanner.tsx` (and its unused `@keyframes` CSS in `src/index.css`) with a calm, single-line static centered announcement bar beneath `Navbar` using semantic design tokens in both Dark Mode and Light Mode, English (`LTR`) and Egyptian Arabic (`RTL`).

## Why

[TA027](./TA027-redesign-referral-banner-sticky-marquee.md) redesigned `ReferralBanner` into a continuously scrolling marquee strip to fit mobile viewports without wrapping. However, on review against [P001](../../PRDs/P001-brand-differentiation-and-visual-identity.md) (high-trust, architectural, anti-"AI slop" positioning) and Egyptian client psychology, a scrolling discount ticker creates an e-commerce/flash-sale impression that undermines perceived engineering credibility — whereas a calm, static centered confirmation bar lets referred clients enjoy their discount while keeping the brand understated and confident ([P008](../../PRDs/P008-client-referral-system.md)).

## How

### Approach
1. Refactor `src/components/ui/ReferralBanner.tsx`:
   - Remove `MARQUEE_REPEAT_COUNT`, duplicate track spans, `referral-marquee-track`, and edge-fade gradients.
   - Render a clean single-row container aligned with the `mx-auto max-w-7xl px-4 sm:px-6 md:px-10` rhythm directly beneath `Navbar` inside the shared sticky header shell.
   - Keep the copy concise and scannable so it fits cleanly on mobile (`375px` width) without horizontal scrolling: icon (`Tag`), code badge (`dir="ltr"`), and discount text (`10% off your first project` / `خصم 10% على أول مشروع`).
   - Preserve tapping the bar/message to smooth-scroll to `#contact` (or navigate home with `{ scrollTo: "#contact" }` from case studies), keep the compact `Claim` button on `sm+`, and keep the pinned `×` dismiss button on the end edge (`dismissBanner` per session without clearing `localStorage`).
2. Remove the now-unused `.referral-marquee-track` CSS rules and `@keyframes` from `src/index.css`.
3. Verify visibility gating remains untouched: renders **only** when a referral code is active, not dismissed, not on `/links`, and `view === "VIEW_SHOWCASE"` (never in `VIEW_TECHNICAL` or SSR prerendered HTML).
4. Clear the marquee observed drift note in `docs/PRDs/P008-client-referral-system.md` upon completion.

### Likely Affected Files
- `src/components/ui/ReferralBanner.tsx`
- `src/index.css`
- `docs/PRDs/P008-client-referral-system.md`

### Blast Radius & Guardrails
- Follow `docs/engineering/design-system/usage.md`: use solid semantic tokens (`bg-surface`, `bg-surface-elevated`, `border-border`, `text-text-base`, `text-text-muted`, `text-accent`), never hardcode hex colors, and never add `backdrop-blur-*` on mobile (`< sm`) sticky surfaces.
- Preserve `P008` SEO/GEO privacy: zero referral/discount copy in prerendered HTML or `llms.txt`.
- Keep RTL (`dir="rtl"`) arrow/icon alignment clean on `/ar`.

### Verification
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
- [x] Visual browser check at desktop (`1280px`) and mobile (`375px`) in Dark Mode and Light Mode, both EN (`/`) and AR (`/ar`), confirms a calm static single-line bar with zero horizontal overflow and zero marquee motion.
- [x] Clicking the bar or `Claim` scrolls smoothly to `#contact`; clicking `×` hides the bar for the session while keeping the referral code attached in `ContactSection`.
- [x] Switching to `Recruiter` view (`VIEW_TECHNICAL`) hides the banner immediately.
