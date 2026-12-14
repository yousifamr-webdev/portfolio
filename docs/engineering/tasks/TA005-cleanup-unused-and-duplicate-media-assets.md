# TA005: Clean Up Duplicate & Unused Static Media Assets

- **Status**: `Cancelled`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: None
- **Related Docs**: [P001: Brand Differentiation & Visual Identity](../../PRDs/P001-brand-differentiation-and-visual-identity.md), [P004: Projects Showcase & Interactive Gallery](../../PRDs/P004-projects-showcase-and-interactive-gallery.md), [Design System Usage](../design-system/usage.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Audit and remove duplicate `.png` originals alongside converted `.avif`/`.webp` assets in `public/projects/` (`forthmark/`, `grabit/`, `rivu/`) and remove verified-unused static image files (`public/ya-logo-watermark-xl-2x.png`, `public/projects/place_holder.webp`, `public/projects/sara7a-app/framework.webp`, `public/projects/social-app/framework.webp`).

## Why

**Cancelled (Owner Decision)**: The duplicate `.png` files alongside `.avif`/`.webp` assets are intentionally kept as higher-quality original backups (while `.avif`/`.webp` are served on the site for performance), and `public/ya-logo-watermark-xl-2x.png` is used for email signatures. Unused media files under `public/` must not be deleted unless they are actively hurting the project.

*(Original rationale before cancellation: Duplicate `.png` counterparts and unreferenced static assets bloat the repository and production `dist/` output and violate the modern media guideline (`P001` Observed Drift, `P004` Observed Drift, `design-system/usage.md` Section 1.6).)*

## How

### Approach
1. Grep the entire repository (`src/`, `index.html`, `public/`, `scripts/`) for every candidate file before deleting to verify zero live references.
2. Delete duplicate `.png` files under `public/projects/forthmark/`, `public/projects/grabit/`, and `public/projects/rivu/` where `.avif` or `.webp` versions are referenced by `src/data/portfolioData.ts`.
3. Delete verified-unused assets: `public/ya-logo-watermark-xl-2x.png`, `public/projects/place_holder.webp`, `public/projects/sara7a-app/framework.webp`, and `public/projects/social-app/framework.webp`.
4. Update the resolved drift items in `docs/PRDs/P001-brand-differentiation-and-visual-identity.md`, `docs/PRDs/P004-projects-showcase-and-interactive-gallery.md`, and `docs/engineering/architecture.md`.

### Likely Affected Files
- `public/projects/forthmark/*.png` *(deleted)*
- `public/projects/grabit/*.png` *(deleted)*
- `public/projects/rivu/*.png` *(deleted)*
- `public/ya-logo-watermark-xl-2x.png` *(deleted)*
- `public/projects/place_holder.webp` *(deleted)*
- `public/projects/sara7a-app/framework.webp` *(deleted)*
- `public/projects/social-app/framework.webp` *(deleted)*
- `docs/PRDs/P001-brand-differentiation-and-visual-identity.md`
- `docs/PRDs/P004-projects-showcase-and-interactive-gallery.md`
- `docs/engineering/architecture.md`

### Guardrails
- Do **not** delete `public/projects/personal-portfolio/*` screenshots in this task — they must be audited alongside the `portfolio` case study rewrite in [TA016](./TA016-rewrite-portfolio-case-study.md).
- Do **not** remove any `.avif`/`.webp` file referenced in `src/data/portfolioData.ts`, `src/data/caseStudies.ts`, `index.html`, or `src/utils/seo.ts`.

### Verification
- [ ] Every image path referenced in `src/data/portfolioData.ts` and `index.html` exists under `public/` with zero 404s.
- [ ] No duplicate `.png` files remain alongside `.avif`/`.webp` assets in `forthmark/`, `grabit/`, or `rivu/`.
- [ ] `npm run lint` and `npm run build` pass cleanly (plus `npm run typecheck` once `TA001` is `Done`).
