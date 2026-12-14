# TA004: Remove Commented-Out Legacy Hero & Timeline Code

- **Status**: `Ready`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA001](./TA001-add-strict-typescript-typechecking.md)
- **Related Docs**: [P001: Brand Differentiation & Visual Identity](../../PRDs/P001-brand-differentiation-and-visual-identity.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Delete the commented-out `flagshipBenchmarks` array/JSX block (along with its `eslint-disable-next-line` and unused icon imports) in `src/components/hero/RecruiterHero.tsx`, and delete the commented-out `achievements` JSX block and unused `ArrowRight` import in `src/components/sections/ExperienceTimeline.tsx`.

## Why

Those verbose sections were intentionally hidden to preserve scannability and brevity (`P001` Confirmed Decision #4), but the dead commented-out code and unused imports remain in the repository as technical debt (`P001` Observed Drift, `architecture.md` Section 5).

## How

### Approach
1. In `src/components/hero/RecruiterHero.tsx`, remove the commented-out `flagshipBenchmarks` array, its `eslint-disable-next-line`, the commented JSX block, and unused `lucide-react` icon imports (`Database`, `Layers`, `ShieldCheck`, `Zap`).
2. In `src/components/sections/ExperienceTimeline.tsx`, remove the commented-out `achievements` list JSX block and the unused `ArrowRight` import.
3. Update the resolved drift notes in `docs/PRDs/P001-brand-differentiation-and-visual-identity.md` and `docs/engineering/architecture.md`.

### Likely Affected Files
- `src/components/hero/RecruiterHero.tsx`
- `src/components/sections/ExperienceTimeline.tsx`
- `docs/PRDs/P001-brand-differentiation-and-visual-identity.md`
- `docs/engineering/architecture.md`

### Guardrails
- Do **not** re-enable `flagshipBenchmarks` or `ExperienceTimeline` achievement lists (`P001`, `AGENTS.md`).
- Do **not** alter visible layout, copy, or styling in either component.

### Verification
- [ ] Zero commented-out legacy JSX blocks or dead icon imports remain in `RecruiterHero.tsx` and `ExperienceTimeline.tsx`.
- [ ] Rendered UI on `/` matches before the cleanup identically in Dark and Light modes.
- [ ] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
