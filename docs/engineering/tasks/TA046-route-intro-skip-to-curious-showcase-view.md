# TA046: Route `IntroOverlay` `Skip →` Button to `curious` (`VIEW_SHOWCASE`)

- **Status**: `Done`
- **Last Groomed**: `2026-12-18`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: None
- **Related Docs**: [P002](../../PRDs/P002-theatrical-intro-and-persona-gate.md), [P003](../../PRDs/P003-dual-view-persona-experience.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Update `handleSkip` in `src/components/intro/IntroOverlay.tsx` so clicking the top-right `Skip →` (`تخطي ←`) button calls `selectPersona("curious")` (routing to `VIEW_SHOWCASE`) instead of `selectPersona("recruiter")` (`VIEW_TECHNICAL`), while keeping the full theatrical intro animation, timing, and highlighted `Just curious` button intact per [P002](../../PRDs/P002-theatrical-intro-and-persona-gate.md).

## Why

In [P002](../../PRDs/P002-theatrical-intro-and-persona-gate.md), `Skip →` previously defaulted to `recruiter` (`VIEW_TECHNICAL`). In practice, recruiters actively scan for the explicit `Recruiter` option to reach technical stack details and the resume download, whereas hurried prospective clients or casual visitors who tap `Skip →` were accidentally dropped into the technical resume view instead of the client-facing Showcase (`VIEW_SHOWCASE`). Routing `Skip →` to `curious` aligns the escape hatch with the zero-pressure default while keeping `Recruiter` one clear click away.

## How

### Approach
1. In `src/components/intro/IntroOverlay.tsx`, update `handleSkip` to call `selectPersona("curious")` instead of `selectPersona("recruiter")`.
2. Verify Navbar mode label shows `Curious` / `بتفرج بس` after skipping and renders `ClientHero` (`VIEW_SHOWCASE`).
3. Clear the observed drift note in `docs/PRDs/P002-theatrical-intro-and-persona-gate.md` upon completion.

### Likely Affected Files
- `src/components/intro/IntroOverlay.tsx`
- `docs/PRDs/P002-theatrical-intro-and-persona-gate.md`

### Blast Radius & Guardrails
- Preserve the theatrical `1500ms` reveal animation, `YA` monogram shared-element morph, highlighted `Just curious` CTA, `LanguageToggle` alignment (`TA040`), and `prefers-reduced-motion` behavior untouched (`P002`).
- Do not change SSR prerendering behavior or introduce URL query-param view overrides (`P003`).

### Verification
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
- [x] In a fresh browser session on both `/` (EN) and `/ar` (AR), clicking `Skip →` / `تخطي ←` dismisses `IntroOverlay`, sets `sessionStorage["user_persona"] = "curious"`, renders `ClientHero` (`VIEW_SHOWCASE`), and displays `Curious` / `بتفرج بس` in the Navbar switcher.
- [x] Clicking `Recruiter` still routes to `RecruiterHero` (`VIEW_TECHNICAL`).
