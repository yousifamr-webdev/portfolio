# Design System — Usage Guide

- **Status**: `Confirmed`
- **Related Docs**: [Overview](./overview.md), [Tokens](./tokens.md), [AGENTS.md](../../../AGENTS.md)

---

## 1. Strict Component Authoring Rules

### 1.1 Colors & Theming
- **DO** use semantic Tailwind classes (`bg-canvas`, `bg-surface`, `bg-surface-elevated`, `text-text-base`, `text-text-muted`, `bg-accent`, `text-accent`, `text-accent-contrast`, `border-border`).
- **DO NOT** rely on Tailwind `/opacity` modifiers (e.g., `bg-accent/70`, `bg-surface/60`, `border-border/80`) on custom CSS-variable color tokens while on Tailwind CSS v3 (`tailwind.config.js` maps them to raw hex variables, so Tailwind v3 silently drops `/opacity` utilities and emits no CSS rule). Use solid semantic tokens paired with `opacity-*` (e.g., `bg-accent opacity-70`) or explicit RGBA/CSS variables instead.
- **DO NOT** hardcode hex color values (e.g., `#0D0D0D`, `#D9B8FF`, `#F2F2F2`) in JSX components. *(All routes including Always-Dark `/links` now use semantic design tokens.)*
- **DO NOT** apply colored accent glows in Light Mode — scope glow shadows to Dark Mode (`dark:`) only (`T002`).
- **DO** test every UI change in both **Dark Mode** (default) and **Light Mode**.

### 1.2 Typography & Copy
- **DO** keep system fonts (`font-sans`, `font-mono`) for English — only load the approved lightweight Arabic webfont on demand when `lang="ar"` is active (`P009`), and never import unrelated webfonts.
- **DO** follow the **Scannability & Brevity** rule (`P001`, `P003`): short headlines, 1–2 line summaries, scannable pills.
- **DO** match the active persona's language (`P003`): plain business outcomes for `VIEW_SHOWCASE`, crisp technical phrasing for `VIEW_TECHNICAL`.

### 1.3 Layout & Responsive Design
- **DO** wrap homepage sections in `mx-auto max-w-7xl px-4 sm:px-6 md:px-10`.
- **DO** separate major homepage sections with `<DepthSeparator variant="lift" />` / `<DepthSeparator variant="sink" />` alternating cleanly.
- **DO** guard expensive `backdrop-blur-*` and large blur glows with `sm:` breakpoints (or smaller blur radii on mobile) to preserve smooth mobile scrolling.
- **DO** use `scrollToElement()` from `src/utils/scroll.ts` (respecting `NAVBAR_OFFSET = 76`) for any in-page anchor navigation.

### 1.4 Icons & Brand Assets
- **DO** use `PersonalLogo` (`src/components/ui/Logo.tsx`) for the YA monogram — never copy-paste raw logo SVG paths into pages or buttons.
- **DO** use `lucide-react` for standard UI icons and `src/components/ui/SocialIcons.tsx` for brand/social icons (GitHub, LinkedIn, Facebook, Instagram, WhatsApp) — **except** on `/links`, where the 4 custom outline social icons (`LinkedIn`, `GitHub`, `Instagram`, `Facebook`) are intentionally bespoke to that page's design (`P006`).
- **DO** mark purely decorative elements (ambient glows, watermarks, drafting grid, `DepthSeparator`, decorative icons) with `aria-hidden="true"` and `pointer-events-none`.

### 1.5 Motion & Accessibility
- **DO** import `springTransition` from `src/utils/motion.ts` rather than redefining slightly different spring constants in every file.
- **DO** preserve unique `layoutId` strings inside `<LayoutGroup>` (`brand-monogram`, `active-nav-pill`, `active-project-filter`).
- **DO** include keyboard support (`Enter`/`Space` on interactive non-buttons, `Escape` to close modals) and visible focus rings (`focus-visible:ring-2 focus-visible:ring-accent` or `focus-visible:outline-accent`).
- **DO** respect `prefers-reduced-motion` for all new animations.

### 1.6 Media, Mobile Smoothness & GPU Performance
- **DO** animate continuous or scroll-adjacent UI strictly on GPU-composited properties (`transform: translate3d(...)`, `opacity`) via lightweight CSS `@keyframes` — avoid JS animation loops or animating layout/paint properties (`top`, `left`, `width`, `height`, `margin`) on mobile.
- **DO** isolate continuously animating or fixed decorative layers with `contain: layout paint` (or `contain: paint`) and `will-change: transform` sparingly so they never trigger full-page repaints during touch scrolling.
- **DO NOT** apply `backdrop-blur-*` or large blur-radius glows on mobile viewports (`< sm`), especially on sticky or continuously animating elements — use solid semantic surfaces on mobile and guard `backdrop-blur-*` with `sm:` (`design-system/tokens.md` Section 4).
- **DO** serve modern image formats (`.avif` or `.webp`) on the site for project covers, galleries, and portraits to keep load speeds fast. Original higher-quality `.png` files and external-use assets (such as `public/ya-logo-watermark-xl-2x.png` for email signatures) are intentionally retained in `public/` as backups — do **not** delete unused media files unless they actively harm the project.
- **DO** set `loading="lazy"` and `decoding="async"` on below-the-fold images, and `fetchPriority="high"` only on the above-the-fold hero portrait.

---

## 2. Anti-Patterns to Avoid ("AI Slop" Guardrails)

- No rainbow gradients, neon glowing borders on every card, or generic floating particle backgrounds.
- No multi-paragraph hero descriptions or unrequested stats/testimonial sections that push projects below the fold.
- No generic UI kit lookalikes that clash with the architectural drafting grid and hairline-border aesthetic.
- No duplicating portfolio content outside `src/data/portfolioData.ts`.
