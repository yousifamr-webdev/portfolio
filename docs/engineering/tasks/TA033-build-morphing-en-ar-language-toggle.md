# TA033: Build Bidirectional Morphing `EN` ↔ `ع` Language Toggle Component

- **Status**: `Done`
- **Last Groomed**: `2026-12-15`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA032](./TA032-add-language-context-detection-and-rtl-sync.md)
- **Related Docs**: [P001](../../PRDs/P001-brand-differentiation-and-visual-identity.md), [P002](../../PRDs/P002-theatrical-intro-and-persona-gate.md), [P006](../../PRDs/P006-links-bio-and-promo-reel-page.md), [P009](../../PRDs/P009-arabic-localization-and-rtl-experience.md), [T002](../../TDRs/T002-styling-and-design-tokens-architecture.md), [Design System Overview](../design-system/overview.md), [Design Tokens](../design-system/tokens.md), [Design System Usage Guide](../design-system/usage.md)

---

## What

Build a bespoke, accessible `LanguageToggle` UI component featuring a clever bidirectional SVG letter-morphing animation morphing Latin `EN` ↔ Arabic `ع` (or `عربي`) in both directions (`EN → ع` and `ع → EN`), and mount it in `Navbar` (desktop + mobile drawer), `IntroOverlay`, and `/links`.

## Why

Per `P001` and `P009`, micro-interactions are a core anti-"AI slop" differentiator of the portfolio. Just as `HamburgerButton` uses bespoke SVG stroke morphing and `PersonalLogo` morphs spatially from `IntroOverlay` to `Navbar`, the language toggle should feel hand-crafted with Latin `EN` and Arabic `ع` (or `عربي`) strokes visibly morphing into one another in both directions, and be immediately reachable on `Navbar`, `IntroOverlay`, and `/links`.

## How

### Approach
1. Create `src/components/ui/LanguageToggle.tsx` using custom inline SVG paths animated with Framer Motion (`springTransition` / `snappyPillSpring` from `src/utils/motion.ts` with matched SVG path commands/anchor points):
   - Morph Latin `EN` strokes smoothly and legibly into Arabic `ع` (or `عربي`) strokes and back in **both directions** (`EN → ع` and `ع → EN`) so intermediate frames look intentional and geometric rather than distorted.
   - Use 100% semantic design tokens (`bg-surface`, `bg-surface-elevated`, `text-text-base`, `text-accent`, `border-border`) matching the existing Navbar theme toggle button's proportions, rounded geometry, and focus ring (`focus-visible:ring-2 focus-visible:ring-accent`).
   - Support a compact variant if needed for `/links` (Always-Dark `.dark` surface) and `IntroOverlay` (uncluttered top corner alongside `Skip →`).
   - Honor `prefers-reduced-motion: reduce` by snapping cleanly between `EN` and `ع` without continuous path motion.
   - Include an accessible `aria-label` describing the target language switch.
2. Mount `LanguageToggle` in:
   - `Navbar` (`src/components/navigation/Navbar.tsx`) — utility cluster next to the `h-10 w-10` theme toggle (visible on desktop & mobile without crowding `375px` header) and accessible in the mobile drawer if desired.
   - `IntroOverlay` (`src/components/intro/IntroOverlay.tsx`) — subtle opposite top corner (`start-6 top-6 sm:start-8 sm:top-8`, opposite `Skip →`) so first-time visitors can switch language before choosing a persona without cluttering the centered monogram/choices (`P002`).
   - `LinksPage` (`src/pages/LinksPage.tsx`) — subtle opposite top corner (`start-[18px] top-[max(18px,env(safe-area-inset-top))]`, opposite `Watch reel`) using `/links`'s Always-Dark semantic tokens (`P006`).

### Likely Affected Files
- `src/components/ui/LanguageToggle.tsx` *(new)*
- `src/components/navigation/Navbar.tsx`
- `src/components/intro/IntroOverlay.tsx`
- `src/pages/LinksPage.tsx`

### Blast Radius & Guardrails
- **Bespoke Morphing Only**: No generic cross-fade, vertical ticker slide, or CSS 3D flip — the letter strokes themselves must morph bidirectionally between `EN` and `ع` (or `عربي`) using `springTransition` / `snappyPillSpring` from `src/utils/motion.ts`.
- **Tailwind v3 Token Rule (`design-system/usage.md` §1.1)**: No hardcoded hex colors, and **do not** rely on Tailwind `/opacity` modifiers (`bg-surface/60`, `border-border/70`) on CSS-variable color tokens (Tailwind v3 silently drops them on hex variables) — use solid semantic tokens (`bg-surface`, `border-border`) or `opacity-*`. Must look crisp in Dark Mode (default), Light Mode, and `/links`'s Always-Dark `.dark` container.
- **Mobile Performance & Touch Targets**: No `backdrop-blur-*` on mobile (`< sm`) sticky surfaces (`design-system/usage.md` §1.6); ensure touch target is at least `40px` (`h-10 w-10`) and never collides with `Skip →` (`IntroOverlay`), `Watch reel` (`/links`), or `HamburgerButton` (`Navbar`).
- **Intro Rules (`P002`)**: Keep `IntroOverlay` uncluttered (do not add a `Close` button or `Esc` dismiss).
- **Bundle Discipline**: Keep the SVG morph lightweight and GPU-friendly without adding heavy third-party morphing libraries.

### Verification
- [x] Clicking the toggle smoothly morphs `EN` ↔ `ع` (or `عربي`) in both directions in Dark Mode and Light Mode.
- [x] Toggle is accessible and cleanly positioned on `Navbar` (desktop + mobile), `IntroOverlay`, and `/links` without overlapping `Skip →` or `Watch reel`.
- [x] Under `prefers-reduced-motion: reduce`, toggling switches cleanly without continuous morph motion.
- [x] Keyboard focus (`Tab`, `Enter`/`Space`) and screen-reader `aria-label` work accurately.
- [x] Visually verified in browser on desktop and mobile viewports in both Dark and Light modes.
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
