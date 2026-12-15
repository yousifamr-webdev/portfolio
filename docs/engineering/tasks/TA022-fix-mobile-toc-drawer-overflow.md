# TA022: Fix Mobile Case Study TOC Drawer Long-Title Overflow

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA015](./TA015-add-mobile-case-study-navigation.md)
- **Related Docs**: [P007: Case Studies System](../../PRDs/P007-case-studies-system.md), [Design System — Usage Guide](../design-system/usage.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Fix the inner horizontal overflow in the open mobile Table of Contents drawer (`src/components/case-study/MobileCaseStudyNav.tsx`) so longer case-study section titles truncate cleanly with an ellipsis inside the drawer width instead of triggering an inner horizontal scrollbar on narrow mobile viewports.

## Why

[TA015](./TA015-add-mobile-case-study-navigation.md) introduced the floating mobile TOC drawer and Back-to-top bar for `/case-study/:slug`, which worked cleanly for the shorter `portfolio` headings. When authoring the `Grabit` case study in [TA017](./TA017-author-grabit-case-study.md), mobile verification (`390×844`) revealed that longer section titles (such as `"An 11-module NestJS backend built for the same commerce domain"`) overflow the `<ul className="grid gap-1">` items horizontally because CSS Grid items default to `min-width: auto`, preventing the inner `truncate` span from shrinking.

## How

### Approach
1. In `src/components/case-study/MobileCaseStudyNav.tsx`, constrain the mobile TOC drawer's grid list items and anchor links so ellipsis truncation works reliably at all mobile widths:
   - Add `overflow-x-hidden` alongside `overflow-y-auto` on the `#mobile-case-study-toc` drawer container.
   - Add `min-w-0` to each `<li>` inside `<ul className="grid gap-1">` and `min-w-0` to the `<a>` flex row.
   - Add `shrink-0` to the monospace section index `<span>` (`01`, `02`, ...) so only the title `<span className="truncate">` truncates cleanly.
2. Verify visually on `390×844` (and `360×800`) across both `/case-study/grabit` and `/case-study/portfolio` in Dark and Light modes.

### Likely Affected Files
- `src/components/case-study/MobileCaseStudyNav.tsx`

### Guardrails
- Keep `44px` minimum touch targets (`min-h-[44px]`), semantic design tokens (`bg-surface`, `bg-surface-elevated`, `text-accent`, `border-border`), keyboard `Escape` + outside-click dismissal, and reduced-motion behavior intact (`P007`, `docs/engineering/design-system/usage.md`).
- Do **not** alter desktop sticky TOC layout or case study copy.

### Verification
- [x] On mobile (`390×844`) at `/case-study/grabit` and `/case-study/portfolio`, opening the mobile TOC drawer shows zero inner horizontal scrollbar and truncates long section titles cleanly with an ellipsis.
- [x] All 5 sections remain readable, selectable, and smoothly scroll to their target headings in both Dark and Light modes.
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
