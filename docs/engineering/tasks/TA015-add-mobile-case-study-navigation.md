# TA015: Add Mobile Reading & Navigation Controls to Case Study Pages

- **Status**: `Ready`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA001](./TA001-add-strict-typescript-typechecking.md), [TA010](./TA010-unify-motion-tokens-and-reduced-motion.md)
- **Related Docs**: [P007: Case Studies System](../../PRDs/P007-case-studies-system.md), [Design System Overview](../design-system/overview.md), [Design Tokens](../design-system/tokens.md), [Design System Usage](../design-system/usage.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Add an unobtrusive mobile/tablet (`lg:hidden`) section-jump Table of Contents drawer and back-to-top control to `/case-study/:slug`, migrate `CaseStudyPage.tsx` scroll links to the shared `scrollToElement()` utility, and reset `activeSection` and drawer state whenever the route `slug` changes.

## Why

The desktop sticky `On this page` sidebar is hidden below `lg` (`hidden lg:block`), leaving mobile and tablet readers stranded mid-article with no way to track their current section, jump to another section, or return quickly to the top (`P007` Confirmed Decision #7). Using `scrollToElement()` also removes duplicated manual scroll-offset math (`design-system/usage.md` Section 1.3).

## How

### Approach
1. Add an unobtrusive `lg:hidden` reading control (compact sticky/floating bottom bar or pill showing the active section index/title, an expandable TOC drawer listing all article sections, and a one-tap **Back to top** button) inside `src/pages/CaseStudyPage.tsx` (extracting `src/components/case-study/MobileCaseStudyNav.tsx` if cleaner).
2. Style strictly with semantic design tokens (`bg-surface/90`, `border-border/80`, `text-accent`, hairline borders — zero raw hex colors, avoiding heavy mobile GPU blur).
3. Sync the active section highlight with existing scroll-spy `activeSection` state and close the drawer automatically upon selecting a section, clicking outside, or pressing `Escape`.
4. Replace manual `window.scrollTo(...)` offset math in both desktop and mobile TOC links with `scrollToElement()` from `src/utils/scroll.ts`.
5. Reset `activeSection` to `caseStudy.sections[0].id` and close the mobile drawer whenever `slug` changes.
6. Ensure full keyboard/ARIA accessibility (`aria-label`, `aria-expanded`, `aria-controls`, `aria-current="location"`, `focus-visible:ring-2 focus-visible:ring-accent`) and reduced-motion-safe drawer transitions.
7. Update `docs/PRDs/P007-case-studies-system.md` notes once complete.

### Likely Affected Files
- `src/pages/CaseStudyPage.tsx`
- `src/components/case-study/MobileCaseStudyNav.tsx` *(optional new component)*
- `docs/PRDs/P007-case-studies-system.md`

### Guardrails
- Do **not** alter the desktop (`lg+`) sticky `On this page` sidebar layout or remove `CaseStudyNotFound` (`P007`).
- Do **not** trigger `IntroOverlay` on `/case-study/:slug` (`P002`, `P007`).
- Do **not** rewrite case study article prose here (handled in [TA016](./TA016-rewrite-portfolio-case-study.md) and [TA017](./TA017-author-grabit-case-study.md)).

### Verification
- [ ] Below `1024px` (`< lg`), an unobtrusive section-jump + back-to-top control is accessible without obscuring page headers, CTAs, or footer controls.
- [ ] Opening the mobile TOC highlights the active scroll-spy section; picking a section scrolls smoothly with `NAVBAR_OFFSET` clearance and closes the drawer.
- [ ] Pressing `Escape` or tapping outside closes the drawer; tapping Back to top scrolls cleanly to the top of the article.
- [ ] At `lg+` (`>= 1024px`), the mobile control is hidden and the desktop sidebar TOC works via `scrollToElement()`.
- [ ] Navigating between different case study slugs resets `activeSection` cleanly.
- [ ] Verified in Dark Mode, Light Mode, and `prefers-reduced-motion: reduce`; `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
