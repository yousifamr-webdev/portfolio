# TA017: Author the `Grabit` Case Study

- **Status**: `Done`
- **Last Groomed**: `2026-12-15`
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
1. Add the `grabit` entry to `src/data/caseStudies.ts` using the confirmed header metadata (`Role`: `"Full-Stack Engineer (Solo)"`, `Timeline`: `"2025"`, `Type`: `"Full-Stack E-Commerce Platform"`) and the confirmed **hybrid accessible style** (`P007` Confirmed Decisions #5–#6): a concise 5-section writeup framing Grabit honestly as a **decoupled two-part e-commerce architecture** — the live Next.js 15 storefront (`grabit-marketplace`, pointed at a hosted sandbox API for always-on demo browsing) alongside the standalone modular NestJS 11 / MongoDB / Stripe / AWS S3 / Redis backend (`E-Commerce-NestJS-`) built to the same e-commerce domain.
2. Include only repo-verified structural facts (`11` NestJS domain modules, `10` Mongoose schemas, `2` checkout modes: Cash on Delivery & Stripe) and structured `Decision / Why / Trade-off` blocks covering: (1) storefront UX & custom brand kit, (2) Next.js Server Actions + NextAuth + edge middleware guards, (3) 11-module NestJS API + generic `DBRepo<T>`, (4) composable RBAC guards, AWS S3, Redis OTP & dual COD/Stripe checkout with refunds, and (5) the decoupled demo-API trade-off.
3. Embed the 3 owner-selected screenshots from `public/projects/grabit/` (`hero.avif`, `login.avif`, `orders.avif`) as captioned figures.
4. Add `caseStudySlug: "grabit"` to `"grabit-marketplace"` in `src/data/portfolioData.ts` so the featured `Grabit` card renders the `Case Study` CTA button (`P004` Confirmed Decision #5).
5. Verify `npm run build` automatically emits `dist/case-study/grabit/index.html` with `TechArticle` + `BreadcrumbList` JSON-LD and adds `/case-study/grabit` to `sitemap.xml` and `llms.txt` via [TA013](./TA013-dynamic-case-study-prerendering.md) and [TA014](./TA014-automate-seo-geo-and-canonical-domain.md).

### Likely Affected Files
- `src/data/caseStudies.ts`
- `src/data/portfolioData.ts`

### Guardrails
- **Never invent metrics, endpoint counts, model counts, latency claims, or timelines** — do not reuse unverified legacy strings from `portfolioData.ts` (`recruiter.metrics`) or `index.html` (`AGENTS.md` Principle 1).
- Do **not** bloat the article with generic filler paragraphs or unrequested testimonials (`P001`, `P007`).

### Verification
- [x] `/case-study/grabit` renders cleanly with owner-verified facts, `Decision / Why / Trade-off` blocks, and working `.avif` figures (zero broken images).
- [x] The `Grabit` card in `ProjectsSection` renders a working `Case Study` CTA linking to `/case-study/grabit`.
- [x] `npm run build` automatically generates `dist/case-study/grabit/index.html` with valid `TechArticle` JSON-LD and lists `/case-study/grabit` in `sitemap.xml` and `llms.txt`.
- [x] Verified on desktop and mobile (including mobile TOC from [TA015](./TA015-add-mobile-case-study-navigation.md)) in Dark and Light modes; `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
