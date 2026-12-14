# TA017: Author the `Grabit` Case Study

- **Status**: `Draft`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA002](./TA002-fix-featured-project-reference.md), [TA013](./TA013-dynamic-case-study-prerendering.md), [TA014](./TA014-automate-seo-geo-and-canonical-domain.md), [TA015](./TA015-add-mobile-case-study-navigation.md)
- **Related Docs**: [P004: Projects Showcase & Interactive Gallery](../../PRDs/P004-projects-showcase-and-interactive-gallery.md), [P007: Case Studies System](../../PRDs/P007-case-studies-system.md), [T001: Frontend Stack & Static Prerendering](../../TDRs/T001-frontend-stack-and-static-prerendering.md), [T005: SEO, GEO & Analytics Architecture](../../TDRs/T005-seo-geo-and-analytics-architecture.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Author a new concise, hybrid-accessible case study for the flagship featured project `Grabit` (`slug: "grabit"`, `projectId: "grabit-marketplace"`) in `src/data/caseStudies.ts`, wire `caseStudySlug: "grabit"` on `"grabit-marketplace"` in `src/data/portfolioData.ts`, and verify automatic build-time prerendering and SEO/GEO inclusion.

## Why

`Grabit` is the portfolio's flagship featured full-stack project (`P004`), yet currently lacks a deep-dive case study. Authoring the `Grabit` case study is Priority 2 in the confirmed Case Studies roadmap (`P007` Confirmed Decision #5).

## How

### Approach
1. Add the `grabit` entry to `src/data/caseStudies.ts` using the confirmed **hybrid accessible style** (`P007` Confirmed Decisions #5–#6): plain-language commerce problem & outcomes paired with structured technical `Decision / Why / Trade-off` blocks grounded strictly in owner-verified facts (Next.js storefront, NestJS modular API, MongoDB/Mongoose, Zod, NextAuth, AWS S3).
2. Embed owner-selected screenshots from `public/projects/grabit/*.avif` as captioned figures where they clarify key product or architectural points.
3. Add `caseStudySlug: "grabit"` to `"grabit-marketplace"` in `src/data/portfolioData.ts` so the featured `Grabit` card renders the `Case Study` CTA button (`P004` Confirmed Decision #5).
4. Verify `npm run build` automatically emits `dist/case-study/grabit/index.html` with `TechArticle` + `BreadcrumbList` JSON-LD and adds `/case-study/grabit` to `sitemap.xml` and `llms.txt` via [TA013](./TA013-dynamic-case-study-prerendering.md) and [TA014](./TA014-automate-seo-geo-and-canonical-domain.md).

### Likely Affected Files
- `src/data/caseStudies.ts`
- `src/data/portfolioData.ts`

### Guardrails
- **Never invent metrics, endpoint counts, model counts, latency claims, or timelines** — do not reuse unverified legacy strings from `portfolioData.ts` (`recruiter.metrics`) or `index.html` (`AGENTS.md` Principle 1).
- Do **not** bloat the article with generic filler paragraphs or unrequested testimonials (`P001`, `P007`).

### Verification
- [ ] `/case-study/grabit` renders cleanly with owner-verified facts, `Decision / Why / Trade-off` blocks, and working `.avif` figures (zero broken images).
- [ ] The `Grabit` card in `ProjectsSection` renders a working `Case Study` CTA linking to `/case-study/grabit`.
- [ ] `npm run build` automatically generates `dist/case-study/grabit/index.html` with valid `TechArticle` JSON-LD and lists `/case-study/grabit` in `sitemap.xml` and `llms.txt`.
- [ ] Verified on desktop and mobile (including mobile TOC from [TA015](./TA015-add-mobile-case-study-navigation.md)) in Dark and Light modes; `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.

## Open Questions

- What verified header metadata (`Role`, `Timeline`, `Type`) should the `Grabit` case study display?
- Which specific architectural decisions, trade-offs, and verified metrics (if any) from the `Grabit` codebase do you want highlighted?
- Which screenshots from `public/projects/grabit/` (`cover.avif`, `hero.avif`, `login.avif`, `products.avif`, `categories.avif`, `orders.avif`) should appear as captioned figures?
