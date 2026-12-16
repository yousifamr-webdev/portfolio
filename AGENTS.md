# AI Agent Governance & Working Rules

> **Mandatory Entry Point**: Every AI agent or contributor working in this repository MUST read this file and the relevant documents under `docs/` before proposing plans, answering architectural questions, or modifying any code.

---

## 1. Core Principles

1. **Never Assume — Ask or Record Open Questions**
   - Do not invent product intent, user preferences, copy tone, or technical rationale.
   - If a requirement or reason is not explicitly documented in `docs/PRDs/` or `docs/TDRs/`, either ask the owner directly or record it under **Open Questions** in the relevant document before proceeding.
   - **Selectable Options Rule**: Whenever asking the owner clarifying, product, UX, or technical questions, present selectable multiple-choice options with a write-in ("Other") option (using the interactive question picker tool when available) rather than open-ended text-only question lists.
2. **Documentation Is the Source of Truth**
   - Product decisions live in `docs/PRDs/PXXX-*.md`.
   - Technical decisions live in `docs/TDRs/TXXX-*.md`.
   - Architecture, database (future), visual standards, and planned tasks (`TAXXX`) live in `docs/engineering/`.
3. **Update Docs With Every Decision**
   - When an Open Question is answered, move it into the **Confirmed Decisions** section of the relevant PRD/TDR and remove it from Open Questions.
   - When adding a new feature or changing an architectural choice, create or update the corresponding `PXXX` / `TXXX` document before or alongside the code change.
   - Keep `docs/README.md` in sync whenever a document is added, renamed, or changes status.

---

## 2. Mandatory Pre-Work Checklist

Before editing any code in this repository, an AI agent MUST:

1. Read `docs/README.md` to locate the relevant PRDs, TDRs, and Engineering docs.
2. Read every `PXXX` PRD affected by the task — check its **Confirmed Decisions** and **Open Questions**.
3. Read every `TXXX` TDR affected by the task — pay attention to whether a decision is `Confirmed` or `Legacy / AI-Initiated (Under Review)`.
4. If touching any UI, layout, animation, or styling: read all three files in `docs/engineering/design-system/` (`overview.md`, `tokens.md`, `usage.md`).
5. If touching data, SEO, or routing: read `docs/engineering/architecture.md` and `docs/TDRs/T003` + `T005`.

---

## 3. Non-Negotiable Product & Design Rules

- **Anti-"AI Slop" Standard (`P001`)**: Avoid generic portfolio tropes, repetitive AI-looking templates, gratuitous gradients, or bloated sections. Every visual element must feel intentional and aligned with the established architectural aesthetic.
- **Scannability & Brevity (`P001`, `P003`)**: Keep heroes and sections concise and high-signal. Do not re-enable commented-out verbose sections (such as `RecruiterHero` benchmarks or `ExperienceTimeline` achievement lists) unless explicitly requested.
- **Approved Visual Identity (`P001`, `docs/engineering/design-system/`)**:
  - Use semantic CSS variables / Tailwind tokens (`bg-canvas`, `bg-surface`, `bg-surface-elevated`, `text-text-base`, `text-text-muted`, `text-accent`, `border-border`). Do not hardcode hex colors in components.
  - Preserve Dark Mode as the default theme and keep Light Mode functional.
  - Preserve system typography as approved (do not add external webfonts unless a PRD decision changes this).
  - Preserve the custom `YA` geometric monogram (`PersonalLogo` / `WatermarkMonogram`).
- **Dual-View Awareness (`P002`, `P003`)**: Respect the distinction between `VIEW_TECHNICAL` (`recruiter`) and `VIEW_SHOWCASE` (`client` / `curious`). Never bleed technical jargon into client-facing copy.
- **Single Source of Truth (`T003`, `T005`)**: Portfolio projects, identity, skills, and experience belong in `src/data/portfolioData.ts`. Do not duplicate metadata across `index.html`, `src/utils/seo.ts`, or components; `dist/sitemap.xml`, `dist/llms.txt`, `dist/robots.txt`, and homepage JSON-LD are generated at build time from `portfolioData.ts` and `caseStudies.ts`.
- **SEO & GEO/AIO Evaluation (`T005`)**: Every new feature or route must explicitly account for Search Engine Optimization (SEO) and AI/Generative Engine Optimization (AIO/GEO) — deciding both what *should* be exposed to crawlers (canonical URLs, meta tags, Schema.org JSON-LD, semantic headings, prerendered HTML, `sitemap.xml`, `llms.txt`) and what *must remain excluded* (e.g., private or conditional offers such as referral discounts that must never leak into prerendered HTML, canonicals, JSON-LD, or `llms.txt`).
- **Mobile Smoothness & GPU Performance (`docs/engineering/design-system/usage.md`)**: Keep mobile touch scrolling and animations locked at 60/120fps — animate only GPU-composited properties (`transform: translate3d(...)`, `opacity`), isolate continuously moving or fixed layers with `contain: layout paint`, never apply `backdrop-blur-*` or heavy blur glows on mobile (`< sm`) sticky/animated surfaces, and honor `prefers-reduced-motion: reduce`.

---

## 4. Document Numbering & Status Conventions

- **PRDs (`docs/PRDs/`)**: `P001`, `P002`, `P003`, ... (one independent product decision per file).
- **TDRs (`docs/TDRs/`)**: `T001`, `T002`, `T003`, ... (one independent technical decision per file).
- **Allowed PRD / TDR Statuses**:
  - `Draft` — Initial capture; key decisions still pending.
  - `Active (With Open Questions)` — Core decision confirmed; secondary details pending owner input.
  - `Confirmed` — Fully decided and locked.
  - `Legacy / AI-Initiated (Under Review)` — Exists in the codebase from earlier AI-assisted work; rationale unconfirmed and subject to review.
  - `Deprecated` — Replaced or retired.
- **Engineering Tasks (`docs/engineering/tasks/`)**: `TA001`, `TA002`, `TA003`, ... (`TAXXX-short-kebab-slug.md`), indexed in `docs/engineering/tasks/README.md`.
  - Use `.agents/skills/plan-task/SKILL.md` (`plan-task`) whenever planning, scoping, splitting, or updating tasks (strictly one problem per task, zero assumptions, `What` / `Why` / `How` in sequence, mandatory architecture + database + similar-task checks, and keeping affected PRDs/TDRs updated whenever confirmed decisions change).
  - Use `.agents/skills/groom-task/SKILL.md` (`/groom-task`) when explicitly grooming a single `TAXXX` task against the live codebase and current docs from product and technical perspectives (updating `Last Groomed`, demoting stale tasks to `Draft` with `## Open Questions`, syncing confirmed PRD/TDR changes, and auto-splitting newly uncovered problems).
  - Use `.agents/skills/implement-task/SKILL.md` (`/implement-task`) **automatically** whenever implementing a planned `Ready` `TAXXX` task (or resuming a paused `In Progress` task), one task per invocation — enforcing `Status` and `Dependencies` gates, running a live-codebase & business-case pre-flight audit, pausing with a Drift Analysis instead of assuming when issues arise, verifying via CLI + browser checks for UI tasks, auditing and syncing all affected guiding documents (PRDs, TDRs, READMEs, engineering/design-system docs, and governance files) alongside task `Status` and verification checkboxes, and leaving git commits to the user.
  - **Allowed Task Statuses**:
    - `Draft` — Has unresolved `## Open Questions`. **Do not implement** a `Draft` task until all open questions are answered, removed, and the status is promoted to `Ready`.
    - `Ready` — Confirmed and ready for implementation.
    - `In Progress` — Currently being implemented.
    - `Done` — Implemented and verified (kept in `docs/engineering/tasks/` for historical duplicate checks).
    - `Cancelled` — Confirmed obsolete or superseded (kept in `docs/engineering/tasks/` with retirement rationale in `## Why` so IDs are never reused).
  - **Status Sync Rule**: When executing a `Ready` task, update its `Status` to `In Progress` when starting and `Done` upon completion in **both** the task file and `docs/engineering/tasks/README.md`.

---

## 5. Verification & Git Workflow Expectations (When Editing Code)

When code changes are authorized:
- Run `npm run typecheck`, `npm run lint`, and `npm run build` (which includes type-checking, client build, SSR bundle, and static prerendering) to verify zero regressions.
- For **any** UI, layout, CSS, or Tailwind change (including small ad-hoc visual tweaks outside formal `TAXXX` tasks), visually verify the rendered result in the browser (in both Dark Mode and Light Mode when applicable) before reporting completion — do not rely solely on `typecheck`/`lint`/`build` passing.
- **Clean Up All Tools & Test Sessions After Finishing**: Always close every browser tab/window opened during implementation or testing (e.g., `close_page` in Chrome/Edge DevTools MCP), stop local dev/preview servers, and terminate temporary background tasks immediately upon finishing so the owner's machine stays uncluttered and it is unmistakably clear when testing is complete.
- **Automate Before Handing Off Manual Checks**: Before handing any blocked verification or task step to the owner to perform manually, always check whether an MCP server, plugin, connector, browser tool, or local dev package could automate it — and proactively tell the owner what tool/access would unblock full automation instead of defaulting straight to manual handoff.
- Never silently delete or alter routes (`/`, `/links`, `/case-study/:slug`) without checking `scripts/prerender.mjs`, `src/entry-server.tsx`, and `src/utils/seo.ts`.
- Do not commit or push automatically after edits; use `.agents/skills/commit-push/SKILL.md` (`/commit-push`) only when explicitly requested to screen secrets, verify documentation freshness, stage, author Conventional Commits, verify, and push changes safely.
