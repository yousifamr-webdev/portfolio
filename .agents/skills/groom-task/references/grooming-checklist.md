# Product & Technical Grooming Checklist

Use this reference during Steps 2 and 3 of `groom-task` to systematically audit a `TAXXX` task against the live codebase and current docs.

---

## 1. Technical & Live Codebase Audit

Inspect the real repository files (not just the task's `How` section):

### 1.1 File & Symbol Reality Check
- [ ] Every path in `Likely Affected Files` still exists (or is accurately marked `*(new)*` / `*(deleted)*`).
- [ ] Referenced components, props, hooks, interfaces, CSS variables, and asset paths match current code verbatim.
- [ ] No part of the task has already been implemented or superseded by recent changes.

### 1.2 Callers, Consumers & Blast Radius
- [ ] Traced direct callers/importers of every component, utility, context, or data field being changed.
- [ ] Checked `src/data/portfolioData.ts`, `src/data/caseStudies.ts`, and `src/data/navigation.ts` for schema/type ripple effects (`T003`).
- [ ] Checked React contexts & cross-component events (`PersonaContext`, `ThemeContext`, `focus-project` custom event, `location.state.scrollTo`).
- [ ] Checked routing, shell visibility (`SiteShell` in `src/App.tsx`), SSR hydration (`src/main.tsx`, `src/entry-server.tsx`), static prerendering (`scripts/prerender.mjs`), and `vercel.json` (`T001`).
- [ ] Checked SEO/GEO touchpoints (`src/utils/seo.ts`, `index.html`, `sitemap.xml`, `llms.txt`, `robots.txt`) (`T005`).

### 1.3 Dependencies, Database & Scope Integrity
- [ ] Checked `Dependencies` in `docs/engineering/tasks/README.md` — updated links if any dependency is now `Done`, `Cancelled`, or split.
- [ ] Checked sibling `Done` and `Cancelled` `TAXXX` tasks to confirm no overlapping problem was already solved differently.
- [ ] Re-verified `Database Impact` against `docs/engineering/architecture.md` and `docs/engineering/database.md`.
- [ ] Confirmed the task still solves strictly **one problem** — split any newly discovered independent problem or prerequisite DB work into its own `TAXXX` task.

---

## 2. Product & UX Audit

Verify the task still delivers the right product outcome under `docs/PRDs/`:

### 2.1 PRD & Brand Alignment
- [ ] Aligns with `P001` (anti-"AI slop" craft, approved dark-first palette + Light Mode, system fonts, `YA` monogram, scannability/brevity).
- [ ] Aligns with `P002` & `P003` (intro overlay rules, `VIEW_SHOWCASE` plain-language client tone vs `VIEW_TECHNICAL` recruiter tone — zero jargon bleed into client view).
- [ ] Aligns with feature-specific PRDs (`P004` Projects, `P005` Contact, `P006` `/links` Always-Dark & bespoke outline social icons, `P007` Case Studies).
- [ ] Any conflict with a locked `Confirmed` PRD/TDR decision is flagged in `## Open Questions` (never silently overridden).

### 2.2 User-Facing Edge Cases & Acceptance Quality
- [ ] Both **Dark Mode** (default) and **Light Mode** behavior are accounted for (including `/links` staying Always-Dark and glows scoped strictly to `dark:`).
- [ ] Direct sub-route entry (`persona === null` on `/links` or `/case-study/:slug`) is accounted for where relevant.
- [ ] Empty, error, failure, or missing-env-var states are explicitly defined (no silent failures or fake success states).
- [ ] Mobile vs desktop layout, touch target sizes (`>= 44px`), keyboard navigation (`Enter`/`Space`/`Escape`), focus rings, ARIA semantics, and `prefers-reduced-motion` are covered where relevant.
- [ ] Every item under `### Verification` is concrete and observable (not vague like "works properly").

---

## 3. Grooming Summary Format (Chat Output)

Keep the chat report concise and high-signal:

```markdown
### Grooming Summary — TAXXX: <Title>

- **Status**: `Ready` / `Draft` *(demoted — stale items need input)* | **Last Groomed**: `YYYY-MM-DD` *(or pending)*
- **Product Audit**: <1–3 crisp bullets on PRD alignment, UX/edge cases, or relevance>
- **Technical & Codebase Impact**: <1–3 crisp bullets on verified live files, callers/consumers, blast radius, DB impact, and dependencies>
- **Staleness / Actions Taken**: <what drifted, any tasks split, any PRDs/TDRs updated, or what needs confirmation>
```
