# TA018: Upgrade Styling Toolchain from Tailwind CSS v3 to v4

- **Status**: `Draft`
- **Last Groomed**: `2026-12-15`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA001](./TA001-add-strict-typescript-typechecking.md), [TA010](./TA010-unify-motion-tokens-and-reduced-motion.md), [TA011](./TA011-scope-glows-to-dark-mode-and-a11y-audit.md), [TA012](./TA012-align-links-page-with-design-system.md)
- **Related Docs**: [T002: Styling & Design Tokens Architecture](../../TDRs/T002-styling-and-design-tokens-architecture.md), [T001: Frontend Stack & Static Prerendering](../../TDRs/T001-frontend-stack-and-static-prerendering.md), [Design Tokens](../design-system/tokens.md), [Design System Usage](../design-system/usage.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Perform a pure visual-parity maintenance upgrade from Tailwind CSS `3.4.17` (PostCSS + `tailwind.config.js`) to Tailwind CSS v4 with CSS-first `@theme` token configuration and class-based dark variant support, audit and fix v4 utility default changes, and update styling documentation (`T002`, `architecture.md`, `tokens.md`).

## Why

The portfolio currently runs Tailwind CSS `3.4.17` alongside Vite 8 (`8.2.2`). `T002` Confirmed Decision #6 schedules a dedicated maintenance upgrade to Tailwind CSS v4 so the styling toolchain stays current with Vite 8 and uses CSS-first design token configuration.

## How

### Approach
1. Upgrade `tailwindcss` to v4 and install `@tailwindcss/vite` (verified: `@tailwindcss/vite@4.3.5` supports `vite` `^8` natively alongside installed `vite@^8.2.2`), wire `tailwindcss()` into `vite.config.js` (preserving the existing `codeSplitting` client chunk groups from `TA019`), and remove obsolete `postcss.config.js`, `postcss`, and `autoprefixer`.
2. Migrate `src/index.css` to CSS-first v4 configuration:
   - Replace `@tailwind base; @tailwind components; @tailwind utilities;` with `@import "tailwindcss";`.
   - Add `@custom-variant dark (&:where(.dark, .dark *));` so both `<html class="dark">` and `/links`'s local Always-Dark `.dark` container work identically.
   - Map all semantic color tokens (`canvas`, `surface`, `surface-elevated`, `text-base`, `text-muted`, `accent`, `accent-hover`, `accent-contrast`, `border`) inside `@theme inline` referencing the `:root` / `.dark` CSS variables (`--bg-canvas`, etc.) so dynamic theme switching and alpha-opacity modifiers (`/60`, `/80`, `/10`) resolve cleanly.
   - Wrap the currently unlayered `html`, `body`, and `* { border-color: var(--border-color); }` rules inside `@layer base { ... }` so they do **not** override `@layer utilities` (`border-accent`, `border-transparent`, `border-border/80`) in v4's cascade.
   - Add `button:not(:disabled), [role="button"]:not(:disabled) { cursor: pointer; }` inside `@layer base` to preserve v3 pointer-cursor parity across all `<button>` elements.
3. Remove obsolete `tailwind.config.js` once the CSS-first migration is verified.
4. Audit and adjust v4 utility scale/behavior changes confirmed in live `src/`:
   - `shadow-sm` (6 occurrences) and `backdrop-blur-sm` (14 occurrences) for visual parity where v4 shifted `sm` → `xs`.
   - `outline-none` (16 occurrences) → `outline-hidden` where forced-colors keyboard focus accessibility should be preserved.
   - Confirm `.bg-architectural-grid`, `.animated-hamburger-svg`, `.gallery-zoom-slider`, and `sm:backdrop-blur-*` mobile guards render identically.
5. Update `docs/TDRs/T002-styling-and-design-tokens-architecture.md`, `docs/engineering/architecture.md`, `docs/engineering/design-system/tokens.md`, and `docs/README.md` to document Tailwind CSS v4.

### Likely Affected Files
- `package.json`, `package-lock.json`
- `vite.config.js`
- `src/index.css`
- `tailwind.config.js` *(removed)*
- `postcss.config.js` *(removed)*
- Components in `src/` with v4 utility adjustments (`shadow-sm`, `backdrop-blur-sm`, `outline-none`)
- `docs/TDRs/T002-styling-and-design-tokens-architecture.md`
- `docs/engineering/architecture.md`
- `docs/engineering/design-system/tokens.md`
- `docs/README.md`

### Blast Radius & Guardrails
- **Global styling blast radius**: Touches every route (`/`, `/links`, `/case-study/portfolio`, `/case-study/grabit`), `IntroOverlay`, `Navbar` (desktop + mobile drawer), `MobileCaseStudyNav`, `ProjectGalleryModal`, and both Dark Mode (default) and Light Mode themes.
- **SSR & Prerender safety**: Keep `vite build --ssr`, `scripts/prerender.mjs` (`data-prerendered-path`), and Rolldown `codeSplitting` groups (`vendor-react`, `vendor-motion` from `TA019`) working cleanly with zero hydration errors (`T001`, `TA021`).
- **Visual parity**: Do **not** alter approved Dark Mode or Light Mode palette values, system font stacks, architectural grid, Dark-Mode-only ambient glows (`TA011`), or Always-Dark `/links` (`P001`, `P006`, `design-system/tokens.md`).
- Do **not** mix new product features or copy rewrites into this upgrade.

### Verification
- [ ] Tailwind CSS v4 + `@tailwindcss/vite` builds cleanly with Vite 8 across both client (preserving `vendor-react` & `vendor-motion` chunks) and SSR bundles, with `tailwind.config.js` and `postcss.config.js` removed.
- [ ] All semantic color tokens (`bg-canvas`, `bg-surface`, `bg-surface-elevated`, `text-text-base`, `text-text-muted`, `bg-accent`, `bg-accent-hover`, `text-accent-contrast`, `border-border`) and opacity modifiers resolve accurately in Dark Mode and Light Mode, and Tailwind `border-*` utilities are not overridden by base border rules.
- [ ] Visual parity verified in browser (desktop & mobile) across `/`, `/links` (Always-Dark even when global theme is Light), `/case-study/portfolio`, `/case-study/grabit` (including `MobileCaseStudyNav`), `IntroOverlay`, mobile Navbar drawer, and `ProjectGalleryModal` in both Dark and Light modes with zero console/hydration errors.
- [ ] `npm run typecheck`, `npm run lint`, and `npm run build` pass with zero errors.
- [ ] `T002`, `architecture.md`, `tokens.md`, and `docs/README.md` are updated to reflect Tailwind CSS v4.

## Open Questions

*(Added after reverting the initial v4 attempt on 2026-12-15)*
- In Tailwind CSS v3, hex CSS variables (`var(--bg-surface)`, `var(--accent)`, `var(--border-color)`) could not resolve `/opacity` modifiers, so ~116+ pre-existing `/opacity` classes (`bg-surface/60`, `bg-surface-elevated/50`, `border-border/80`, `dark:bg-accent/5`, `dark:bg-accent/10`, `dark:bg-accent/20`, plus referral UI classes in `ReferralBanner.tsx`, `ContactSection.tsx`, and `LinksPage.tsx`) rendered as solid/inert in v3. Upgrading to Tailwind v4 activates all of them via `color-mix(in oklab, ...)` at once, visibly changing card translucency, tinted borders, and ambient purple glows.
- Before re-attempting `TA018`, which pre-existing `/opacity` classes should be:
  1. **Removed** (e.g., ambient `dark:bg-accent/*` radial glow layers),
  2. **Made solid** (e.g., `bg-surface/60` → `bg-surface`, `bg-surface-elevated/50` → `bg-surface-elevated`), or
  3. **Kept translucent** with `color-mix()` (e.g., `bg-canvas/80` frosted Navbar backdrop or `border-border/80`)?
