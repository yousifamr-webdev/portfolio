# TA011: Scope Ambient Glows Strictly to Dark Mode & Audit Decorative A11y

- **Status**: `Ready`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA001](./TA001-add-strict-typescript-typechecking.md)
- **Related Docs**: [P001: Brand Differentiation & Visual Identity](../../PRDs/P001-brand-differentiation-and-visual-identity.md), [T002: Styling & Design Tokens Architecture](../../TDRs/T002-styling-and-design-tokens-architecture.md), [Design System Overview](../design-system/overview.md), [Design Tokens](../design-system/tokens.md), [Design System Usage](../design-system/usage.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Scope all hardcoded Dark Mode lavender glow shadows (`rgba(217,184,255,...)`) and ambient radial accent glow blurs strictly to Dark Mode (`dark:`) so Light Mode surfaces remain crisp and glow-free, and audit decorative elements and images for required `aria-hidden="true"`, `pointer-events-none`, `loading="lazy"`, `decoding="async"`, and `fetchPriority="high"` attributes.

## Why

Several buttons, cards, and backgrounds currently apply Dark Mode lavender glow shadows or radial glows unconditionally, leaking soft purple halos into Light Mode (`T002` Confirmed Decision #8 & Observed Debt, `design-system/usage.md` Sections 1.1, 1.4, and 1.6).

## How

### Approach
1. Audit `IntroOverlay.tsx`, `ClientHero.tsx`, `RecruiterHero.tsx`, `ProjectsSection.tsx`, `ExperienceTimeline.tsx`, `TechStackBento.tsx`, `ContactSection.tsx`, and shared UI components for hardcoded lavender glow shadows (`shadow-[0_0_...rgba(217,184,255,...)]`) and decorative ambient radial glows (`bg-accent/5`, `bg-accent/8`, `bg-accent/10`, `bg-accent/20`).
2. Prefix glow shadows and decorative radial accent glows with `dark:` so Light Mode renders cleanly without colored glow halos.
3. Verify purely decorative elements (ambient glows, watermarks, dividers, decorative icons) include `aria-hidden="true"` and `pointer-events-none`.
4. Verify below-the-fold images set `loading="lazy"` and `decoding="async"`, while `fetchPriority="high"` is reserved strictly for above-the-fold hero portraits.
5. Clear the resolved glow drift note in `docs/TDRs/T002-styling-and-design-tokens-architecture.md`.

### Likely Affected Files
- `src/components/intro/IntroOverlay.tsx`
- `src/components/hero/ClientHero.tsx`
- `src/components/hero/RecruiterHero.tsx`
- `src/components/sections/ProjectsSection.tsx`
- `src/components/sections/ExperienceTimeline.tsx`
- `src/components/sections/TechStackBento.tsx`
- `src/components/sections/ContactSection.tsx`
- `docs/TDRs/T002-styling-and-design-tokens-architecture.md`

### Guardrails
- Do **not** introduce `--accent-glow` or colored cobalt glow shadows in Light Mode (`T002` Confirmed Decision #8).
- Do **not** alter `/links` in this task — `/links` Always-Dark token migration is scoped separately in [TA012](./TA012-align-links-page-with-design-system.md).
- Do **not** upgrade Tailwind CSS here — v4 migration is scoped in [TA018](./TA018-upgrade-tailwind-v3-to-v4.md).

### Verification
- [ ] In Light Mode, primary buttons, ambient backgrounds, and focused project cards render cleanly with zero lavender (`rgba(217,184,255,...)`) or cobalt ambient glows.
- [ ] In Dark Mode, subtle dark-scoped glows remain intact.
- [ ] Decorative glows and dividers carry `aria-hidden="true"` and `pointer-events-none`, and image loading attributes match `design-system/usage.md` Section 1.6.
- [ ] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
