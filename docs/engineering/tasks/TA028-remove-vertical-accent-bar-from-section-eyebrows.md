# TA028: Remove Vertical Accent Bar From `SectionEyebrow`

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: None
- **Related Docs**: [P001](../../PRDs/P001-brand-differentiation-and-visual-identity.md), [Design System Overview](../design-system/overview.md), [Design System Tokens](../design-system/tokens.md), [Design System Usage](../design-system/usage.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Remove the decorative 2px vertical accent bar (`<span className="block h-3.5 w-[2px] ... bg-accent" />`) from `src/components/ui/SectionEyebrow.tsx` so all 7 eyebrow locations across heroes, homepage sections, and case studies render purely as bare, uppercase, tracked accent text (`text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] sm:tracking-[0.24em] text-accent`), matching the owner's preferred minimal styling.

## Why

The owner prefers the cleaner, pure bare tracked-text eyebrow styling over both the previous rounded glass pill and the 2px vertical accent bar (`P001` intentional restraint). Updating the single shared `SectionEyebrow` component cleanly updates all 7 usages across the site at once.

## How

### Approach
1. Edit `src/components/ui/SectionEyebrow.tsx` to remove the vertical accent bar `<span>`, rendering clean bare uppercase tracked accent text while keeping `SectionEyebrow` as the shared single source of truth for all 7 eyebrow locations (`ClientHero`, `RecruiterHero`, `ProjectsSection`, `ExperienceTimeline`, `TechStackBento`, `ContactSection`, `CaseStudyPage`).
2. Verify `docs/engineering/design-system/overview.md` and `docs/engineering/design-system/tokens.md` reflect the bare tracked-text eyebrow style (synced during planning).

### Likely Affected Files
- `src/components/ui/SectionEyebrow.tsx`

### Guardrails
- Keep `SectionEyebrow` shared across all 7 locations so typography, tracking, and color never drift (`design-system/tokens.md`).
- Visually verify the rendered eyebrows in both Dark Mode and Light Mode in the browser before closing (`AGENTS.md`).

### Verification
- [x] All 7 eyebrow locations (`ClientHero`, `RecruiterHero`, `ProjectsSection`, `ExperienceTimeline`, `TechStackBento`, `ContactSection`, `CaseStudyPage`) render as clean bare uppercase tracked accent text with zero vertical bar and zero pill chrome in both Dark Mode and Light Mode.
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
