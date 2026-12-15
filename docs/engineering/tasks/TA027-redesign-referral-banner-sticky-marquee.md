# TA027: Redesign Referral Banner as Subtle Sticky Marquee Below Navbar

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA024](./TA024-add-referral-banner-and-links-pill.md)
- **Related Docs**: [P008](../../PRDs/P008-client-referral-system.md), [P001](../../PRDs/P001-brand-differentiation-and-visual-identity.md), [Design System Overview](../design-system/overview.md), [Design System Tokens](../design-system/tokens.md), [Design System Usage](../design-system/usage.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Redesign `ReferralBanner` from a static top bar above `Navbar` into a slim, understated marquee strip that continuously and slowly scrolls from right to left (no pause on hover; stops under `prefers-reduced-motion: reduce`), sticks directly beneath `Navbar` while scrolling, shows compact `Claim` + `×` controls on desktop, and keeps mobile uncluttered by making the strip tappable to jump to `#contact` with only the `×` dismiss button pinned on the right.

## Why

[TA024](./TA024-add-referral-banner-and-links-pill.md) implemented `ReferralBanner` as a static announcement bar above `Navbar` that scrolls away with the page and wraps across two lines on narrow mobile screens (`390px`). Moving it directly beneath `Navbar` as a subtle, continuously slow right-to-left strip keeps the referral reminder gently visible during browsing while preventing multi-line clutter on mobile, without breaking the site's restrained architectural aesthetic ([P001](../../PRDs/P001-brand-differentiation-and-visual-identity.md), [P008](../../PRDs/P008-client-referral-system.md)).

## How

### Approach
1. Restructure the sticky top chrome in `src/App.tsx` and `src/components/navigation/Navbar.tsx` so `Navbar` and `ReferralBanner` share one sticky top container (`sticky top-0 z-40`), keeping `ReferralBanner` seamlessly flush directly below `Navbar` across desktop and mobile without hardcoded pixel top-offsets.
2. Redesign `src/components/ui/ReferralBanner.tsx` and add a lightweight CSS marquee animation in `src/index.css`:
   - Render a slim single-line strip (`overflow-hidden`, `contain: layout paint`, solid `bg-surface` with **zero `backdrop-blur` on mobile** per `design-system/tokens.md`, semantic tokens only — no Tailwind v3 `/opacity` traps on hex CSS variables).
   - Animate the duplicated marquee track using pure CSS `@keyframes` with `transform: translate3d(-50%, 0, 0)` and `will-change: transform` (zero JS animation loops, zero layout/paint properties, no pause on hover) for locked 60/120fps GPU-composited performance on mobile.
   - **Desktop (`sm:` and up)**: Pin compact `Claim` + `×` controls on the right side of the strip.
   - **Mobile (`< sm`)**: Hide the `Claim` button and make the marquee strip itself tappable to jump smoothly to `#contact`, leaving only the compact `×` dismiss button pinned on the right.
   - Respect `prefers-reduced-motion: reduce` by disabling scrolling motion and rendering a clean static single-line fallback.
3. Preserve all existing `P008` visibility rules: render only when `referralCode !== null && !isBannerDismissed && view === "VIEW_SHOWCASE"` (hidden publicly, in Recruiter view, on `/links`, and while `IntroOverlay` is open).

### Likely Affected Files
- `src/components/ui/ReferralBanner.tsx`
- `src/components/navigation/Navbar.tsx`
- `src/App.tsx`
- `src/index.css`
- `docs/PRDs/P008-client-referral-system.md` *(Confirmed Decision #5 already synced during planning)*

### Guardrails
- Keep motion slow, calm, and understated — no fast/flashy ticker tropes (`P001`).
- **Mobile 60fps performance**: Animate strictly via GPU-composited `transform: translate3d(...)` CSS keyframes (no JS/Framer Motion frame loops), isolate repaints with `contain: layout paint`, and apply **zero `backdrop-blur`** on mobile viewports (`design-system/tokens.md` Section 4).
- Never use Tailwind v3 `/opacity` modifiers on custom hex CSS variables (`design-system/usage.md`); verify Dark Mode and Light Mode parity in the browser (`AGENTS.md`).
- Never render referral markup during SSR/prerendering (`T005`) or in Recruiter view (`P008`).
- Keep mobile drawer (`Navbar`) layering clean when `ReferralBanner` is active beneath `Navbar`.

### Verification
- [x] With a valid referral code (`/?ref=VIP10`), the slim marquee strip sits directly below `Navbar`, stays sticky while scrolling, and scrolls smoothly and continuously right-to-left without pausing on hover.
- [x] On desktop, compact `Claim` + `×` controls are pinned on the right and `Claim` scrolls smoothly to `#contact`.
- [x] On mobile (`390×844`), only `×` is pinned on the right, tapping the strip scrolls smoothly to `#contact`, zero horizontal overflow occurs, and the `Navbar` mobile drawer layers cleanly.
- [x] Both Dark Mode and Light Mode render with crisp contrast and clean borders/fade edges.
- [x] `prefers-reduced-motion: reduce` stops marquee movement cleanly. *(Verified via `@media (prefers-reduced-motion: reduce)` rule in `src/index.css`.)*
- [x] Switching to Recruiter view (`VIEW_TECHNICAL`) or visiting without a referral code hides the strip completely with zero dead vertical space.
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly with zero SSR hydration errors or SEO/AIO leaks in `dist/`.
