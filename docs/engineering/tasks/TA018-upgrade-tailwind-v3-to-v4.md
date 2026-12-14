# TA018: Upgrade Styling Toolchain from Tailwind CSS v3 to v4

- **Status**: `Ready`
- **Last Groomed**: `Not groomed`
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
1. Upgrade `tailwindcss` to v4 and integrate via `@tailwindcss/vite` (checking compatibility with `vite@8.2.2`, falling back to `@tailwindcss/postcss` only if required; remove obsolete `postcss.config.js` and `autoprefixer` if `@tailwindcss/vite` is adopted).
2. Migrate `src/index.css` to `@import "tailwindcss";`, add `@custom-variant dark (&:where(.dark, .dark *));` (so both global `<html class="dark">` and `/links`'s Always-Dark `.dark` container work), and map all semantic color tokens (`canvas`, `surface`, `surface-elevated`, `text-base`, `text-muted`, `accent`, `accent-hover`, `accent-contrast`, `border`) from `tailwind.config.js` into CSS-first `@theme` / `@theme inline` tokens preserving alpha-opacity modifiers (`/60`, `/80`, `/10`, etc.).
3. Remove obsolete `tailwind.config.js` once the CSS-first migration is verified.
4. Audit and adjust any v4 breaking-change utility defaults across routes (`border` default `currentColor`, `ring` default `1px` vs `3px`, `shadow-sm` / `rounded-sm` / `blur-*` scale shifts, `outline-none` vs `outline-hidden`, `.bg-architectural-grid`, native `@media (hover: hover)`, and `sm:backdrop-blur-*` mobile guards).
5. Update `docs/TDRs/T002-styling-and-design-tokens-architecture.md`, `docs/engineering/architecture.md`, and `docs/engineering/design-system/tokens.md` to document Tailwind CSS v4.

### Likely Affected Files
- `package.json`, `package-lock.json`
- `vite.config.js`
- `src/index.css`
- `tailwind.config.js` *(removed)*
- `postcss.config.js` *(removed if adopting `@tailwindcss/vite`)*
- Components in `src/` needing minor v4 utility adjustments
- `docs/TDRs/T002-styling-and-design-tokens-architecture.md`
- `docs/engineering/architecture.md`
- `docs/engineering/design-system/tokens.md`

### Guardrails
- Do **not** alter approved Dark Mode or Light Mode color palette values, system font stacks, architectural grid, or visual design (`P001`, `design-system/tokens.md`).
- Do **not** mix new product features or copy rewrites into this upgrade.
- Do **not** break SSR prerendering (`vite build --ssr`) or Vercel static builds (`T001`).

### Verification
- [ ] Tailwind CSS v4 builds cleanly with `vite@8.2.2` across both client and SSR bundles.
- [ ] All semantic color tokens (`bg-canvas`, `bg-surface`, `bg-surface-elevated`, `text-text-base`, `text-text-muted`, `bg-accent`, `bg-accent-hover`, `text-accent-contrast`, `border-border`) and opacity modifiers resolve accurately in Dark Mode and Light Mode.
- [ ] Visual parity verified across `/`, `/links` (Always-Dark even when global theme is Light), `/case-study/:slug`, `IntroOverlay`, mobile Navbar drawer, and `ProjectGalleryModal` in both themes.
- [ ] `npm run typecheck`, `npm run lint`, and `npm run build` pass with zero errors.
- [ ] `T002`, `architecture.md`, and `tokens.md` are updated to reflect Tailwind CSS v4.
