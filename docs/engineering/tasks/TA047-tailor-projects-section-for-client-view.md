# TA047: Tailor `ProjectsSection` Visibility, Build-Platform Badges & Filters for `VIEW_SHOWCASE`

- **Status**: `Done`
- **Last Groomed**: `2026-12-18`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: None
- **Related Docs**: [P001](../../PRDs/P001-brand-differentiation-and-visual-identity.md), [P003](../../PRDs/P003-dual-view-persona-experience.md), [P004](../../PRDs/P004-projects-showcase-and-interactive-gallery.md), [P009](../../PRDs/P009-arabic-localization-and-rtl-experience.md), [T003](../../TDRs/T003-static-typed-data-layer-and-client-state.md), [Design System Usage](../design-system/usage.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Adapt `src/components/sections/ProjectsSection.tsx`, `src/data/portfolioData.ts`, and `src/data/uiCopy.ts` so `VIEW_SHOWCASE` (Client / Curious view) presents a business-focused portfolio:
1. **Curated Client Visibility**: Show only visual client-relevant projects in `VIEW_SHOWCASE` (`Grabit`, `Forthmark`, `Rivu`, plus future business demos), hiding imageless backend-only cards (`social-app`, `sara7a-app`) and the meta `Personal Portfolio` card (`portfolio`). Keep **all** projects visible in `VIEW_TECHNICAL` (Recruiter view).
2. **Client Build-Platform Metadata & Dynamic Filter Bar**: Add a typed `buildPlatform` field (e.g., `"Custom Code"`, extensible to `"Shopify"`, `"WordPress"`, `"Salla"`, etc.) and a `showInShowcase: boolean` flag to `Project` in `src/data/portfolioData.ts`. In `VIEW_SHOWCASE`:
   - Display the localized build-platform badge (e.g., `Custom Code` / `برمجة خاصة`) instead of developer category labels (`Full-Stack` / `Frontend` / `Backend`) and hide raw tech stack pills (`Mongoose`, `Zod`, `Pest`, etc.) and the `Source` (GitHub) button — keeping `Live Demo`, `Case Study`, and the lightbox gallery modal.
   - Render build-platform filter pills dynamically **only** when 2 or more distinct platforms exist among visible client projects (preventing empty filter tabs when all current client projects are `Custom Code`).
3. **Preserve `VIEW_TECHNICAL`**: Keep `All / Full-Stack / Backend / Frontend` filters, full tech stack pills, `Source` (GitHub) links, `technicalImpact` descriptions (`TA006`), and all 6 projects unchanged in `VIEW_TECHNICAL`.

## Why

[TA006](./TA006-persona-aware-projects-section.md) previously added optional `technicalImpact` copy for `VIEW_TECHNICAL` while leaving project visibility, filters, tech stack badges, and GitHub links identical across views. In practice, prospective clients in Egypt do not care about `Backend` vs `Frontend`, `Zod`, `Mongoose`, or GitHub repos — they care about visual live products and whether a site is built with **Custom Code (برمجة خاصة)** versus a platform like **Shopify**, **WordPress**, or **Salla**. Showing 2 imageless backend cards and a self-referential `Personal Portfolio` card also weakens commercial focus in Client view ([P003](../../PRDs/P003-dual-view-persona-experience.md), [P004](../../PRDs/P004-projects-showcase-and-interactive-gallery.md)).

## How

### Approach
1. Extend `Project` in `src/data/portfolioData.ts`:
   - Add `buildPlatform: "Custom Code" | "Shopify" | "WordPress" | "Salla"` (all current visual projects set to `"Custom Code"`).
   - Add `showInShowcase: boolean` (`true` for `grabit-marketplace`, `forthmark-laravel`, `rivu-social`; `false` for `portfolio`, `social-app`, `sara7a-app`).
   - Add localized Egyptian Arabic labels for build platforms in `src/data/uiCopy.ts` (e.g., `"Custom Code"` → `"برمجة خاصة"`, `"Shopify"` → `"Shopify"`, `"WordPress"` → `"WordPress"`, `"Salla"` → `"سلة"`).
2. Update `src/components/sections/ProjectsSection.tsx`:
   - Derive `isTechnical = view !== "VIEW_SHOWCASE"` (so SSR / `Recruiter` renders full technical catalog).
   - Filter base list by `isTechnical ? data.projects : data.projects.filter((p) => p.showInShowcase)`.
   - In `VIEW_TECHNICAL`: keep existing `All / Full-Stack / Backend / Frontend` filter bar, stack pills, and GitHub `Source` link.
   - In `VIEW_SHOWCASE`: compute distinct `buildPlatform` values from visible client projects; render the animated sliding filter bar (`All` + present platforms) only when `distinctPlatforms.length >= 2`; reset filter state cleanly if switching views via Navbar, and ensure `focus-project` resets any active `buildPlatform` or `category` filter to `"All"` when jumping to a featured project.
   - In `VIEW_SHOWCASE` card layout: display the localized `buildPlatform` eyebrow badge, hide raw stack pills and the GitHub `Source` link, and keep `Case Study`, `Live Demo`, and the interactive lightbox gallery modal intact.
   - Verify the asymmetric Bento layout (`horizontalProjectIds` trailing-odd rule) still produces zero orphan gaps with 3 visible client projects (`Grabit` horizontal featured card + `Forthmark` & `Rivu` balanced 7/5 row!).
3. Verify `src/utils/seo.ts` (`getHomeSeo` JSON-LD & `generateLlmsTxt`) continues exporting all projects from `portfolioData.projects` unchanged (`T005`).
4. Clear the observed drift notes in `docs/PRDs/P003-dual-view-persona-experience.md` and `docs/PRDs/P004-projects-showcase-and-interactive-gallery.md` upon completion.

### Likely Affected Files
- `src/data/portfolioData.ts`
- `src/data/uiCopy.ts`
- `src/components/sections/ProjectsSection.tsx`
- `docs/PRDs/P003-dual-view-persona-experience.md`
- `docs/PRDs/P004-projects-showcase-and-interactive-gallery.md`

### Blast Radius & Guardrails
- Keep `src/data/portfolioData.ts` as the single source of truth (`T003`).
- Preserve `focus-project` custom event jump from `ClientHero` to `#project-grabit-marketplace` (`P004`).
- Preserve unique `layoutId="active-project-filter"` inside `<LayoutGroup>` (`Design System Tokens`).
- Do not break bilingual Egyptian Arabic copy conventions (`P009`) or `T005` JSON-LD / `llms.txt` output.

### Verification
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
- [x] Visual browser check in `VIEW_SHOWCASE` (EN & AR, Dark & Light mode): displays only `Grabit` (full-width featured), `Forthmark`, and `Rivu` (balanced 2-column row), shows `Custom Code` / `برمجة خاصة`, hides raw stack pills, GitHub buttons, and empty platform filter tabs.
- [x] Visual browser check in `VIEW_TECHNICAL` (EN & AR): displays all 6 projects, `All / Full-Stack / Backend / Frontend` filter pills, tech stack badges, and GitHub `Source` buttons unchanged.
- [x] Clicking `Featured Delivery` in `ClientHero` smoothly jumps to and highlights `Grabit`.
- [x] Switching persona between `Client` and `Recruiter` via Navbar resets filters cleanly with no console errors or empty grid.
