# Task Implementation Pre-Flight, Verification & Reporting Reference

Use this reference during Steps 2, 4, 5, and 6 of `implement-task` to audit live code, analyze drift without guessing, verify changes, and produce consistent chat reports.

---

## 1. Pre-Flight Live Codebase & Business-Case Audit

Run this checklist **before** transitioning to `In Progress` or editing any application file:

### 1.1 Business Case & Governance Alignment
- [ ] `## What` and `## Why` still match confirmed `docs/PRDs/PXXX-*.md` decisions (`P001`–`P007`) and `docs/TDRs/TXXX-*.md` decisions (`T001`–`T005`).
- [ ] Every constraint in `### Guardrails` and `AGENTS.md` Section 3 is accounted for (anti-"AI slop", brevity, semantic tokens / no hardcoded hex, Dark + Light mode parity, Always-Dark `/links`, system fonts, `YA` monogram, `VIEW_SHOWCASE` vs `VIEW_TECHNICAL` copy separation, `portfolioData.ts` single source of truth).
- [ ] No locked `Confirmed` PRD/TDR decision is contradicted by the task.

### 1.2 Live Codebase & Architecture Reality
- [ ] Every path in `### Likely Affected Files` exists as expected (or is cleanly marked `*(new)*` / `*(deleted)*`).
- [ ] Referenced components, props, hooks, interfaces, CSS tokens, and asset paths match current repository code verbatim.
- [ ] Direct callers and consumers have been traced (including `src/data/portfolioData.ts`, `src/data/caseStudies.ts`, `src/data/navigation.ts`, `PersonaContext`, `ThemeContext`, `focus-project` custom event, `location.state.scrollTo`).
- [ ] Routing, shell visibility (`SiteShell` in `src/App.tsx`), SSR hydration (`src/main.tsx`, `src/entry-server.tsx`), static prerendering (`scripts/prerender.mjs`), and SEO/GEO (`src/utils/seo.ts`, `index.html`, `sitemap.xml`, `llms.txt`, `robots.txt`) impact is accounted for.
- [ ] `Database Impact` matches `docs/engineering/architecture.md` and `docs/engineering/database.md` (no unapproved schema/DB introduction).
- [ ] The task is not already implemented or superseded in live code.

---

## 2. Drift & Issue Analysis Format (Chat Output When Blocked)

Use this format whenever pre-flight or mid-implementation discovers drift, ambiguity, a PRD/TDR conflict, or a blocking technical issue:

```markdown
### Drift & Issue Analysis — TAXXX: <Title>

- **Phase**: `Pre-Flight (before code edits)` *(task demoted to `Draft` + `## Open Questions`)* | `Mid-Implementation` *(paused in `In Progress`)*
- **Expected (Task & Business Case)**: <what the task spec / PRD / TDR expected>
- **Observed (Live Code / Docs)**: <concrete file paths, symbols, or doc rules that differ or conflict>
- **Impact (Business Case & Architecture)**: <why proceeding by assumption would risk regression, scope creep, or product drift>
- **Questions / Recommended Options**:
  1. <Question 1 — with a clear, grounded recommendation>
```

---

## 3. Verification Matrix

Verify every applicable category before completing Step 5:

### 3.1 CLI Build & Static Analysis Gates
- [ ] `npm run typecheck` passes with exit code `0` *(whenever defined in `package.json`)*.
- [ ] `npm run lint` passes with zero errors.
- [ ] `npm run build` passes cleanly (client bundle, SSR bundle, and `scripts/prerender.mjs` static prerendering).

### 3.2 Browser Verification (Required for UI, Layout, Theme, Motion, or Interactive Tasks)
- [ ] Start local preview/dev server (`npm run preview` preferred for built output parity; `npm run dev` when needed for dev-only checks).
- [ ] Verify the changed user flow(s) in the `browser` subagent against the task's `### Verification` criteria.
- [ ] Check **Dark Mode** (default) and **Light Mode** parity (and verify `/links` remains Always-Dark where applicable).
- [ ] Check desktop & mobile viewports, interactive/error states, keyboard focus/a11y, and reduced-motion behavior where relevant to the task.
- [ ] Confirm zero uncaught console errors or React hydration mismatches.
- [ ] **Close all opened browser tabs/tools and stop the local server** cleanly once browser checks complete (leaving zero leftover test tabs or background processes).

### 3.3 Manual / External Checks Boundary (Check for Automation First)
- Never check off (`[x]`) items that depend on external credentials, live email/webhook receipt, or blocked browser/tooling APIs.
- **Check for automation first**: Before handing any blocked item to the user as a manual check, check whether an MCP server, plugin, connector, or local tool could automate it and proactively tell the user so they can grant access. Only leave items unchecked (`[ ]`) in `In Progress` as a manual handoff if no automation tool applies or the user prefers to verify manually.

---

## 4. Guiding Documents Freshness & Wiring Audit (Step 6)

Run this audit against **every file actually modified, created, or deleted** (`git status` / `git diff --stat`) before closing the task — even if the task spec did not list doc files under `### Likely Affected Files`:

- [ ] **PRDs (`docs/PRDs/PXXX-*.md`)**: Checked every PRD in `Related Docs` and any PRD overlapping the changed features/routes/copy. Updated resolved drift/debt notes, "planned" vs shipped state notes, and referenced paths/symbols without silently altering locked `Confirmed Decisions`.
- [ ] **TDRs (`docs/TDRs/TXXX-*.md`)**: Checked every TDR in `Related Docs` and any TDR overlapping the changed stack, styling/tokens, data layer/state, contact form, or SEO/GEO/analytics. Updated resolved debt, current vs planned implementation notes, env vars, scripts, and file paths.
- [ ] **Engineering & Design System Docs**: Checked `docs/engineering/architecture.md` (directory tree, routing/shell matrix, build/prerender pipeline, technical debt inventory), `docs/engineering/database.md`, and `docs/engineering/design-system/` (`overview.md`, `tokens.md`, `usage.md`) when UI, styling, tokens, or motion changed.
- [ ] **READMEs, Indexes & Root Governance**: Checked `docs/README.md` (directory structure, PRD/TDR statuses, summaries, links), `docs/engineering/tasks/README.md` (`Status` parity), root `README.md` (scripts, setup, env vars, stack/structure), `AGENTS.md` (rules, verification commands, workflow pointers), and any affected `.agents/skills/` files.
- [ ] **Cross-Document Wiring & Links**: Verified all relative markdown links, `Related Docs` pointers, file paths, and status fields across touched docs resolve accurately and contain no stale "planned / TODO / known drift" notes for work just completed.
- [ ] **Old-Behavior Repo-Wide Grep Gate**: Whenever a task replaces a config rule, route, copy string, or UX behavior, grep across `src/`, `docs/`, and `README.md` for the *old* string/pattern (e.g., old SPA rewrites, old response-time copy, old persona labels) to catch stale Mermaid diagrams, TDRs, and secondary files.
- [ ] **`portfolio` Case Study Downstream Sync**: Whenever a task alters portfolio-level UX, dual-view behavior, intro routing, or architecture (`P001`–`P009`, `T001`–`T005`), inspect `src/data/caseStudies.ts` (`portfolio` slug, both EN & AR) as a downstream consumer and sync outdated claims (or explicitly report/plan them).
- [ ] **All-Consumers Edge-State Check**: Whenever a task changes branching on a shared context/hook (`usePersona`, `useLanguage`, `useReferral`), check **every** consumer (e.g., `Navbar.tsx`, `Footer.tsx`, `PortfolioHome.tsx`) across edge states (`persona === null`, SSR prerendering, direct sub-routes) — not only active toggle states.
- [ ] **Full-File Scan on Touched Guiding Docs**: When editing any guiding doc (`architecture.md`, `PXXX`, `TXXX`), scan the entire file (including Mermaid diagrams, overview paragraphs, and `Last Updated`), and explicitly surface any temporary overrides that diverge from a `Confirmed` PRD line.
- [ ] **Sibling Task Awareness**: Checked if any sibling `TAXXX` task under `docs/engineering/tasks/` is newly unblocked or references changed paths/symbols, and noted it in the final summary (without silently editing unrelated tasks).

---

## 5. Implementation Summary Format (Chat Output)

Keep the completion report concise, concrete, and high-signal:

```markdown
### Implementation Summary — TAXXX: <Title>

- **Status**: `Done` *(synced in task file & `docs/engineering/tasks/README.md`)* | `In Progress` *(awaiting manual user verification)*
- **Changes Made**: <1–4 crisp bullets citing modified/created/deleted files and how they fulfill `## What` & `## Why`>
- **Verification**:
  - CLI: `typecheck` *(if present)*, `lint`, `build` results
  - Browser / Task Checks: <specific checks verified, or `N/A (non-UI task)`>
  - Pending Manual Checks: <`None` or exact items needing user confirmation before marking `Done`>
- **Guiding Docs Audited & Synced**: <list of PRDs/TDRs/READMEs/engineering/design-system/governance docs updated & wired, or `Audited all relevant guiding docs — none stale`>
- **Out-of-Scope Issues / Sibling Tasks Noted**: <`None` or concise bullets noting unblocked/impacted sibling `TAXXX` tasks or offering to plan separate `TAXXX` task(s) via `plan-task`>
```
