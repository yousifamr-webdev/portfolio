# TA010: Unify Motion Tokens & Reduced-Motion Accessibility

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA001](./TA001-add-strict-typescript-typechecking.md)
- **Related Docs**: [P002: Theatrical Intro & Persona Gate](../../PRDs/P002-theatrical-intro-and-persona-gate.md), [T002: Styling & Design Tokens Architecture](../../TDRs/T002-styling-and-design-tokens-architecture.md), [Design System Usage](../design-system/usage.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Wrap the root application in Framer Motion's `<MotionConfig reducedMotion="user">`, update `IntroOverlay` to skip the `1500ms` theatrical delay under `prefers-reduced-motion`, degrade imperative motion effects (such as the `focus-project` wiggle) cleanly under reduced motion, and consolidate duplicated local `springTransition` definitions into `src/utils/motion.ts`.

## Why

Currently `IntroOverlay` still waits `1500ms` even when the user enables OS reduced motion, `useReducedMotion()` is only checked inconsistently, and `ClientHero.tsx` and `RecruiterHero.tsx` redefine slightly different local `springTransition` constants (`P002` Confirmed Decision #8, `T002` Confirmed Decision #7 & Observed Debt, `design-system/usage.md` Section 1.5).

## How

### Approach
1. Wrap the root tree inside `<MotionConfig reducedMotion="user">` in `src/App.tsx`.
2. In `src/components/intro/IntroOverlay.tsx`, detect `prefers-reduced-motion` (via `useReducedMotion()` or `window.matchMedia("(prefers-reduced-motion: reduce)")`) so the `1500ms` theatrical delay is skipped and `"Who is visiting?"` choices appear immediately with minimal fade.
3. Audit motion components (`ClientHero.tsx`, `RecruiterHero.tsx`, `ProjectsSection.tsx`, `ExperienceTimeline.tsx`, `TechStackBento.tsx`, `ContactSection.tsx`) so imperative animations (including the `focus-project` wiggle animation in `ProjectsSection.tsx`) degrade cleanly when reduced motion is active.
4. Remove duplicated local `springTransition` definitions in `ClientHero.tsx` and `RecruiterHero.tsx` and import shared transitions from `src/utils/motion.ts` (exporting a shared snappy pill spring token if reused across `Navbar.tsx` and `ProjectsSection.tsx`).
5. Update resolved motion debt notes in `docs/TDRs/T002-styling-and-design-tokens-architecture.md`.

### Likely Affected Files
- `src/App.tsx`
- `src/utils/motion.ts`
- `src/components/intro/IntroOverlay.tsx`
- `src/components/hero/ClientHero.tsx`
- `src/components/hero/RecruiterHero.tsx`
- `src/components/sections/ProjectsSection.tsx`
- `src/components/sections/ExperienceTimeline.tsx`
- `src/components/sections/TechStackBento.tsx`
- `src/components/sections/ContactSection.tsx`
- `docs/TDRs/T002-styling-and-design-tokens-architecture.md`

### Guardrails
- Do **not** add a `Close` button or `Esc` dismiss to `IntroOverlay` when reopened (`P002` Confirmed Decision #7).
- Do **not** break shared-element `layoutId` transitions (`brand-monogram`, `active-nav-pill`, `active-nav-pill-case-study`, `active-project-filter`) inside `<LayoutGroup>`.
- Keep normal `1500ms` theatrical intro timing unchanged when reduced motion is **off** (`P002`).

### Verification
- [x] With OS/DevTools `prefers-reduced-motion: reduce` enabled, `IntroOverlay` shows `"Who is visiting?"` choices immediately (no `1500ms` delay) and motion transforms/wiggles are suppressed. *(Confirmed by owner.)*
- [x] With reduced motion off, normal intro reveal (`1500ms`), `brand-monogram` morph, and sliding filter/nav pills work smoothly.
- [x] Zero local `springTransition` redefinitions remain outside `src/utils/motion.ts`.
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
