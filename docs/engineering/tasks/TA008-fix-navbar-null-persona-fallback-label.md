# TA008: Fix Navbar Null-Persona Fallback Label on Sub-Routes

- **Status**: `Draft`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA001](./TA001-add-strict-typescript-typechecking.md)
- **Related Docs**: [P003: Dual-View Persona Experience](../../PRDs/P003-dual-view-persona-experience.md), [P007: Case Studies System](../../PRDs/P007-case-studies-system.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Replace the undefined `"Mode: Explorer"` fallback label in `src/components/navigation/Navbar.tsx` when `persona === null` (for example, direct navigation to `/case-study/:slug` in a fresh session) with an owner-confirmed neutral label, and clean up any unused icon imports (`Menu`, `X`) in `Navbar.tsx`.

## Why

Direct visits to `/case-study/:slug` bypass `IntroOverlay`, leaving `persona === null` in `sessionStorage` (`P002`, `P007`). Showing `"Mode: Explorer"` exposes an undefined persona name that does not exist anywhere in the three-persona system (`Recruiter`, `Client`, `Curious`) (`P007` Observed Drift).

## How

### Approach
1. Update the `persona === null` fallback label in both desktop and mobile persona switcher controls in `src/components/navigation/Navbar.tsx` using the owner-confirmed neutral label.
2. Remove unused icon imports (`Menu`, `X`) in `src/components/navigation/Navbar.tsx` if still present.
3. Update the resolved drift note in `docs/PRDs/P007-case-studies-system.md`.

### Likely Affected Files
- `src/components/navigation/Navbar.tsx`
- `docs/PRDs/P007-case-studies-system.md`

### Guardrails
- Keep active persona labels strictly `Recruiter`, `Client`, and `Curious` once selected (`P003`).
- Do **not** show `IntroOverlay` automatically on `/case-study/:slug` (`P002`, `P007`).
- Preserve `layoutId="brand-monogram"`, `layoutId="active-nav-pill"`, and `layoutId="active-nav-pill-case-study"` shared-element transitions (`design-system/usage.md`).

### Verification
- [ ] Opening `/case-study/portfolio` in a fresh tab (empty `sessionStorage`) displays the confirmed neutral switcher label instead of `"Mode: Explorer"`.
- [ ] Selecting a persona updates the Navbar label cleanly to `Recruiter`, `Client`, or `Curious`.
- [ ] Verified on desktop and mobile drawer in Dark Mode and Light Mode; `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.

## Open Questions

- What exact neutral label should the Navbar persona switcher show when `persona === null` on direct sub-route visits (e.g., `"Switch View"`, `"Choose View"`, or another preferred phrase)?
