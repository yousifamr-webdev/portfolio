# TA040: Make `LanguageToggle` Transparent Like Theme/Menu Buttons & Vertically Align `IntroOverlay` Top Controls

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA033](./TA033-build-morphing-en-ar-language-toggle.md)
- **Related Docs**: [P001](../../PRDs/P001-brand-differentiation-and-visual-identity.md), [P002](../../PRDs/P002-theatrical-intro-and-persona-gate.md), [P009](../../PRDs/P009-arabic-localization-and-rtl-experience.md), [T002](../../TDRs/T002-styling-and-design-tokens-architecture.md), [Design System Usage Guide](../design-system/usage.md)

---

## What

Update `LanguageToggle` (`src/components/ui/LanguageToggle.tsx`) to use the same transparent surface/border utility pattern (`bg-surface/60 border-border/70 sm:backdrop-blur-md`) as `Navbar`'s Theme toggle and `HamburgerButton`, and vertically center-align `IntroOverlay`'s `Skip →` button with `LanguageToggle` (`h-10 flex items-center`).

## Why

Currently `LanguageToggle` uses solid `bg-surface border-border` while the adjacent Theme toggle and `HamburgerButton` in `Navbar` use `bg-surface/60 border-border/70 sm:backdrop-blur-md` (which renders transparent in Tailwind v3 alongside the backdrop blur). Additionally, in `IntroOverlay`, `LanguageToggle` is `h-10` (`40px`) at `top-6 sm:top-8` while `Skip →` is a `16px`-tall text button at `top-6 sm:top-8`, making `Skip →` sit visually higher than the toggle's center.

## How

### Approach
1. Update `src/components/ui/LanguageToggle.tsx` button classes from `border-border bg-surface` to `border-border/70 bg-surface/60 sm:backdrop-blur-md` (preserving `hover:border-accent hover:bg-surface-elevated` and `focus-visible:ring-2 focus-visible:ring-accent`) so it matches `Navbar`'s Theme toggle and `HamburgerButton` identically.
2. In `src/components/intro/IntroOverlay.tsx`, give the `Skip →` button `inline-flex h-10 items-center` (or place both top controls in a shared `inset-x-6 top-6 sm:inset-x-8 sm:top-8 flex items-center justify-between` header row) so `LanguageToggle` and `Skip →` align cleanly through their vertical midpoint.

### Likely Affected Files
- `src/components/ui/LanguageToggle.tsx`
- `src/components/intro/IntroOverlay.tsx`

### Guardrails
- Keep `IntroOverlay` uncluttered (no `Close` button or `Esc` dismiss per `P002`).
- Keep `backdrop-blur-md` prefixed with `sm:` so mobile (`< sm`) sticky/overlay surfaces stay smooth (`design-system/usage.md` §1.6).
- Verify contrast and visual parity in Dark Mode (default), Light Mode, and `/links`'s Always-Dark container (`P006`).

### Verification
- [x] In `Navbar` (desktop and mobile), `LanguageToggle`, Theme toggle, and `HamburgerButton` share identical transparent background and border styling in Dark Mode and Light Mode.
- [x] In `IntroOverlay`, `LanguageToggle` and `Skip →` are vertically center-aligned on both desktop and mobile (`375px`) in LTR and RTL.
- [x] In `/links`, `LanguageToggle` remains crisp and legible over the promo reel scrim.
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
