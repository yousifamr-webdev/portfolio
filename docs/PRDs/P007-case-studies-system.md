# P007: Case Studies System (`/case-study/:slug`)

- **Status**: `Confirmed`
- **Owner**: Yousif Amr
- **Related Docs**: [P004](./P004-projects-showcase-and-interactive-gallery.md), [T001](../TDRs/T001-frontend-stack-and-static-prerendering.md), [T005](../TDRs/T005-seo-geo-and-analytics-architecture.md)

---

## 1. Problem & Context

Short project cards on the homepage are intentionally scannable, which means they cannot tell the full engineering or product story behind flagship work. The Case Studies system provides dedicated long-form pages (`/case-study/:slug`) where interested recruiters or clients can explore architecture, decisions, trade-offs, and outcomes in depth.

---

## 2. Confirmed Decisions

1. **Continuing Core Feature**:
   - The `/case-study/:slug` route and layout system is a permanent feature intended to host deep-dive case studies for both the personal portfolio and other selected projects in the future.
2. **Structured Long-Form Format**:
   - Each case study supports:
     - Header metadata (`Role`, `Timeline`, `Type`, `Tools`, plus `Live project` & `Source` links).
     - Sticky desktop Table of Contents (`On this page`) with scroll-spy highlighting.
     - Numbered narrative sections supporting paragraphs, bullet lists, metric `stats`, structured `Decision / Why / Trade-off` blocks, and captioned figures.
     - Bottom CTA card linking back to `#projects` or `#contact`.
3. **Graceful 404 Handling**:
   - Unknown slugs render `CaseStudyNotFound` with `robots: noindex, follow` SEO tags and a link back to `#projects`.
4. **Intro Bypass**:
   - Direct links to `/case-study/:slug` bypass `IntroOverlay` so shared article links open immediately, while keeping the global `Navbar` and `Footer` visible.
5. **Priority Roadmap & Hybrid Tone**:
   - Rewrite the `portfolio` case study first (directly grounded in `P001`–`P007` and `T001`–`T005`), followed by a new case study for `Grabit`.
   - Use a **hybrid accessible style**: lead with clear, plain-language problem and outcome framing, followed by structured technical `Decision / Why / Trade-off` blocks.
6. **Concise Length & AI-Crawler Value**:
   - Keep case studies significantly more concise and scannable than the legacy `portfolio` draft — short enough that human visitors will actually read them, while remaining structured and substantive for SEO and AI crawlers.
7. **Mobile Reading & Navigation Ergonomics (Cleanup/Enhancement Phase)**:
   - Because the desktop sticky Table of Contents (`On this page`) is hidden on mobile (`hidden lg:block`), mobile readers currently get stranded mid-article and must manually scroll all the way back to the top.
   - Add an unobtrusive mobile navigation/section-jump control (e.g., floating/compact TOC drawer or quick-jump + back-to-top bar) so browsing long-form case studies on mobile feels effortless.

---

## 3. Current Implementation & Observed Drift

- **Implemented in**: `src/pages/CaseStudyPage.tsx`, `src/components/case-study/MobileCaseStudyNav.tsx`, `src/data/caseStudies.ts`, `src/utils/seo.ts`, `scripts/prerender.mjs`.
- **Implemented enhancements**:
  - Mobile/tablet (`lg:hidden`) floating TOC drawer + Back-to-top bar, `scrollToElement()` adoption, and slug-change `activeSection` reset implemented by `TA015`.
- **Observed drift (do not edit yet)**:
  - ~~Only one slug (`portfolio`) exists today, and its content in `src/data/caseStudies.ts` is **outdated**.~~ — **Resolved by `TA016` & `TA017`**: `portfolio` was rewritten in the concise 5-section hybrid format grounded in `P001`–`P007` and `T001`–`T005` (`TA016`), and the `grabit` case study (`slug: "grabit"`) has been authored from owner-verified repo facts with `caseStudySlug: "grabit"` wired on `"grabit-marketplace"` (`TA017`).
  - ~~`scripts/prerender.mjs` and `public/sitemap.xml` hardcode `/case-study/portfolio`~~ — **Resolved by `TA013` & `TA014`** (dynamic slug discovery via `getPrerenderRoutes()` and build-time `dist/sitemap.xml` + `dist/llms.txt` generation).
  - ~~When arriving directly on `/case-study/:slug` in a fresh session (`persona === null`), Navbar displays `Mode: Explorer` (fallback label) instead of a defined persona.~~ — **Resolved by `TA008`** (now displays `"Switch View"` on both desktop and mobile).

---

## 4. Open Questions

None — all case study system decisions are **Confirmed**.
