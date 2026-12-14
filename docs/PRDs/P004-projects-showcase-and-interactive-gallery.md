# P004: Projects Showcase & Interactive Gallery

- **Status**: `Confirmed`
- **Owner**: Yousif Amr
- **Related Docs**: [P003](./P003-dual-view-persona-experience.md), [P007](./P007-case-studies-system.md), [T003](../TDRs/T003-static-typed-data-layer-and-client-state.md)

---

## 1. Problem & Context

Projects are the centerpiece of the portfolio. Visitors need to quickly scan selected work, filter by discipline, inspect visual screenshots in detail without leaving the page, and jump to live demos, source code, or full case studies.

---

## 2. Confirmed Decisions

1. **Category Filtering**:
   - Visitors can filter projects via a sliding animated pill bar: `All`, `Full-Stack`, `Backend`, `Frontend`.
2. **Asymmetric Editorial Grid**:
   - Desktop uses a 12-column alternating asymmetric grid (`7/5` and `5/7` column spans) rather than uniform cards, with horizontal full-width cards (`12` columns) for the featured project (in `All` view) or any trailing odd project so no orphan grid gap appears.
3. **Interactive Lightbox Gallery (`ProjectGalleryModal`)**:
   - Clicking any project cover image opens a full-screen lightbox carousel supporting keyboard navigation, zoom controls (slider + wheel/pinch), and panning so visitors can inspect UI details closely.
4. **Hero-to-Project Focus Jump**:
   - Clicking the Featured Delivery badge in `ClientHero` dispatches a `focus-project` custom event that resets the filter if needed, scrolls to the project card, and plays a brief highlight/wiggle animation.
5. **Project Action Links**:
   - Cards conditionally display `Case Study` (internal route if `caseStudySlug` exists), `Live Demo` (if `liveUrl` exists), and `Source` (GitHub repository).
6. **Featured Project & Ordering**:
   - `"grabit-marketplace"` is the official featured project (fixing the legacy `"ecommerce-nestjs"` mismatch during cleanup).
   - All projects remain accessible in both `VIEW_SHOWCASE` and `VIEW_TECHNICAL`, with visual Full-Stack projects ordered first so clients immediately see visual products.
7. **Backend-Only Project Cards**:
   - Backend-only projects (`Social App`, `Sara7a App`) intentionally render as clean text-only cards for now, with the option to add custom architecture diagrams in a future enhancement.

---

## 3. Current Implementation & Observed Drift

- **Implemented in**: `src/components/sections/ProjectsSection.tsx`, `src/components/ui/ProjectGalleryModal.tsx`, `src/data/portfolioData.ts`.
- **Observed bugs / drift (do not edit yet)**:
  - **Broken Featured Project ID**: `portfolioData.showcase.featuredProject.projectId` is set to `"ecommerce-nestjs"`, while the actual project ID in `portfolioData.projects` is `"grabit-marketplace"`. As a result, `ClientHero` falls back to `projects[0]` with a dev warning, and `ProjectsSection` never marks any card as Featured.
  - **Backend-only projects (`social-app`, `sara7a-app`)**: Have `image: ""` in `portfolioData.ts` (even though `public/projects/sara7a-app/framework.webp` and `public/projects/social-app/framework.webp` exist in `public/`).
  - **Unused duplicate image formats in `public/projects/`**: Both `.png` and `.avif`/`.webp` versions exist side-by-side for `forthmark`, `grabit`, and `rivu`.

---

## 4. Open Questions

None — all project showcase decisions are **Confirmed**.
