# P004: Projects Showcase & Interactive Gallery

- **Status**: `Confirmed`
- **Owner**: Yousif Amr
- **Related Docs**: [P003](./P003-dual-view-persona-experience.md), [P007](./P007-case-studies-system.md), [T003](../TDRs/T003-static-typed-data-layer-and-client-state.md)

---

## 1. Problem & Context

Projects are the centerpiece of the portfolio. Visitors need to quickly scan selected work, filter by discipline, inspect visual screenshots in detail without leaving the page, and jump to live demos, source code, or full case studies.

---

## 2. Confirmed Decisions

1. **Persona-Aware Category & Build-Platform Filtering**:
   - **`VIEW_TECHNICAL` (Recruiter view)**: Retain the sliding animated discipline filter pill bar (`All`, `Full-Stack`, `Backend`, `Frontend`), full technical stack pills, and `Source` (GitHub) links.
   - **`VIEW_SHOWCASE` (Client / Curious view)**: Replace developer discipline labels and raw tech stack pills with client-meaningful **build-platform tags** (e.g., `Custom Code` / `برمجة خاصة`, extensible to `Shopify`, `WordPress`, `Salla`, etc. as projects are added) and hide the `Source` (GitHub) link while preserving `Live Demo`, `Case Study`, and the lightbox gallery. Render client build-platform filter pills dynamically **only** when 2 or more distinct platforms exist among visible client projects (avoiding empty filter tabs).
2. **Asymmetric Editorial Grid**:
   - Desktop uses a 12-column alternating asymmetric grid (`7/5` and `5/7` column spans) rather than uniform cards, with horizontal full-width cards (`12` columns) for the featured project (in `All` view) or any trailing odd project so no orphan grid gap appears.
3. **Interactive Lightbox Gallery (`ProjectGalleryModal`)**:
   - Clicking any project cover image opens a full-screen lightbox carousel supporting keyboard navigation, zoom controls (slider + wheel/pinch), and panning so visitors can inspect UI details closely.
4. **Hero-to-Project Focus Jump**:
   - Clicking the Featured Delivery badge in `ClientHero` dispatches a `focus-project` custom event that resets the filter if needed, scrolls to the project card, and plays a brief highlight/wiggle animation.
5. **Project Action Links**:
   - In `VIEW_TECHNICAL`, cards conditionally display `Case Study` (internal route if `caseStudySlug` exists), `Live Demo` (if `liveUrl` exists), and `Source` (GitHub repository).
   - In `VIEW_SHOWCASE`, cards display `Case Study` and `Live Demo` (omitting `Source` / GitHub links to keep focus on product outcomes).
6. **Featured Project, Ordering & Persona Visibility**:
   - `"grabit-marketplace"` is the official featured project (fixing the legacy `"ecommerce-nestjs"` mismatch during cleanup), with visual Full-Stack projects ordered first.
   - **`VIEW_TECHNICAL`** displays all projects (including backend-only projects and the meta `Personal Portfolio` project).
   - **`VIEW_SHOWCASE`** displays only visual, client-relevant projects (e.g., `Grabit`, `Forthmark`, `Rivu`, plus future local business demos) — hiding imageless backend-only cards (`social-app`, `sara7a-app`) and the meta `Personal Portfolio` card (`portfolio`).
7. **Backend-Only Project Cards (`VIEW_TECHNICAL` Only)**:
   - Backend-only projects (`Social App`, `Sara7a App`) render as clean text-only cards exclusively inside `VIEW_TECHNICAL` (Recruiter view), with the option to add custom architecture diagrams in a future enhancement.

---

## 3. Current Implementation & Observed Drift

- **Implemented in**: `src/components/sections/ProjectsSection.tsx`, `src/components/ui/ProjectGalleryModal.tsx`, `src/data/portfolioData.ts`.
- **Observed bugs / drift (do not edit yet)**:
  - ~~**Broken Featured Project ID**~~ — **Resolved by `TA002`**: `portfolioData.showcase.featuredProject.projectId` is now `"grabit-marketplace"`, so `ClientHero` links to `Grabit` without the fallback warning and `ProjectsSection` renders it as the full-width `Featured Project` card in the `All` view. Projects are ordered with visual Full-Stack projects first (`Grabit`, `Forthmark`, then `Rivu`).
  - **Backend-only projects (`social-app`, `sara7a-app`)**: Have `image: ""` in `portfolioData.ts`; `public/projects/sara7a-app/framework.webp` and `public/projects/social-app/framework.webp` are intentionally retained in `public/` (do not delete unused media unless they actively hurt the project).
  - ~~**Unused duplicate image formats in `public/projects/`**~~ — **Intentionally kept (Owner Decision)**: `.png` originals alongside `.avif`/`.webp` in `forthmark/`, `grabit/`, and `rivu/` are kept as high-quality backups while `.avif`/`.webp` are served for performance (`TA005` cancelled).
  - ~~**`ProjectsSection.tsx` displays `social-app`, `sara7a-app`, `portfolio`, raw stack pills, `Source` links, and dev filters in `VIEW_SHOWCASE`**~~ — **Resolved by `TA047`**: `VIEW_SHOWCASE` now renders only `showInShowcase: true` projects (`Grabit`, `Forthmark`, `Rivu`) with localized `buildPlatform` badges (`Custom Code` / `برمجة خاصة`), dynamic platform filtering (`>= 2` platforms), and no raw stack pills or GitHub `Source` links.

---

## 4. Open Questions

None — all project showcase decisions are **Confirmed**.
