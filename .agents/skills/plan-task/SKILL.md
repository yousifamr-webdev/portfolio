---
name: plan-task
description: >-
  Plans and scopes engineering tasks for this repository under docs/engineering/tasks/
  using TAXXX IDs, zero-assumption What/Why/How specs, architecture and database checks,
  automatic single-problem splitting, similar-task duplicate detection, PRD/TDR sync so
  decisions never go stale, and a single docs/engineering/tasks/README.md index. Use
  whenever the user asks to plan, scope, break down, draft, or update a task, feature,
  bug fix, or refactor.
---

# Plan Task (`plan-task`)

Plan concrete, single-problem engineering tasks under `docs/engineering/tasks/` without making unconfirmed assumptions.

## Strict Boundaries

- **Planning-only (no app code edits)**: Only create or update files under `docs/engineering/tasks/` plus any `docs/PRDs/PXXX-*.md`, `docs/TDRs/TXXX-*.md`, `docs/engineering/database.md`, and `docs/README.md` files required to keep product/technical decisions up to date. Do **not** modify application code (`src/`, `public/`, `scripts/`, `index.html`, or build configs) during a planning turn unless the user explicitly asks to implement afterward.
- **No stale PRDs or TDRs**: Whenever a confirmed task changes, supersedes, or adds a product or technical decision, apply the required updates to the relevant PRD(s)/TDR(s) (and `docs/README.md` if added, renamed, or status changes) during the same planning turn.
- **Zero assumptions**: Never invent product intent, copy, UX choices, metrics, database schemas, or technical rationale. Put confirmed facts in `What` / `Why` / `How` and move every unconfirmed detail into `## Open Questions`.
- **One problem per task**: Keep every `TAXXX` file focused on a single problem. If a request or existing task spans multiple distinct problems, split it automatically into separate `TAXXX` tasks linked via `Dependencies`.

## Workflow

Follow these steps in order on every planning request:

### 1. Consult Architecture, Database & Docs First

Before drafting anything, read:
1. `AGENTS.md` and `docs/README.md`
2. `docs/engineering/architecture.md`
3. `docs/engineering/database.md`
4. `docs/engineering/tasks/README.md`
5. Every affected `docs/PRDs/PXXX-*.md` and `docs/TDRs/TXXX-*.md`
6. All three files in `docs/engineering/design-system/` (`overview.md`, `tokens.md`, `usage.md`) if the task touches UI, layout, styling, or motion

Never rely on `src/data/caseStudies.ts` (`portfolio` slug) as a source of truth (`P007`).

### 2. Check for Similar or Previously Solved Tasks (Hard Gate)

Scan `docs/engineering/tasks/README.md` and inspect any potentially overlapping `TAXXX` files.

- If a similar task was **already solved (`Done`)**, **retired (`Cancelled`)**, or is **already planned/active (`Draft`, `Ready`, `In Progress`)**, **STOP before creating any task file** and ask the user what is different before planning it.
- Only proceed once the user explains the difference. When proceeding, explicitly cite the prior `TAXXX` task and the difference inside `## Why`.

### 3. Check Database Impact

Using `docs/engineering/architecture.md` and `docs/engineering/database.md`, determine whether the task requires introducing a database or changing an existing schema/migration.

- Record `Database Impact` explicitly in every task's metadata header (e.g., `None (static site — no database)`).
- If a database introduction or schema/migration change **is** needed:
  1. Never assume engine, provider, ORM, table schema, or retention policy — record all unconfirmed decisions under `## Open Questions` and ask the user.
  2. Require updating `docs/engineering/database.md` (following its Section 3 ERD/table standard) and creating/updating a `TXXX` TDR before any migration or schema code is written.
  3. Automatically split database setup or schema/migration work into its own prerequisite `TAXXX` task and list it under `Dependencies` of any dependent feature task(s).

### 4. Sync Affected PRDs & TDRs (Prevent Stale Decisions)

Compare the user's requirements against every relevant `docs/PRDs/PXXX-*.md` and `docs/TDRs/TXXX-*.md` read in Step 1:

- **Confirmed decision change or addition**: If the user's confirmed task requirements modify, supersede, or add a product or technical decision, **immediately update** the affected PRD(s) and/or TDR(s) (`Confirmed Decisions`, context, status, or create a new `PXXX` / `TXXX` document for a brand-new independent decision) and update `docs/README.md` if any document was added, renamed, or changed status (`AGENTS.md` Principle 3).
- **Unconfirmed conflict with an existing PRD/TDR**: If the request appears to conflict with a locked `Confirmed` decision in a PRD or TDR and the user has not explicitly confirmed overriding it, do **not** silently alter the PRD/TDR yet. Flag the conflict in `## Open Questions` on the `Draft` task and ask the user; once confirmed, apply the PRD/TDR update immediately alongside updating the task.

### 5. Gather Requirements & Split Multi-Problem Work

Take the planned task input and requirements from the user (grounded in confirmed `docs/`).

- Evaluate whether the request (or an existing task being refined) solves **one problem** or multiple distinct problems. See splitting heuristics in [references/task-template.md](./references/task-template.md).
- Whenever multiple problems are detected, **automatically split** them into separate `TAXXX` files, link `Dependencies` between them, and present all created/updated files for review.

### 6. Write Task File(s) Under `docs/engineering/tasks/`

- Assign the next sequential 3-digit zero-padded ID (`TA001`, `TA002`, ...) higher than the highest ID in `docs/engineering/tasks/README.md`. Never reuse IDs.
- Save each file at `docs/engineering/tasks/TAXXX-short-kebab-slug.md`.
- Follow the exact markdown structure in [references/task-template.md](./references/task-template.md):
  - `# TAXXX: <Concise Title>`
  - Compact metadata header (`Status`, `Last Groomed: Not groomed`, `Database Impact`, `Dependencies`, `Related Docs`)
  - Strictly `## What`, `## Why`, `## How` in sequence (with concise implementation steps, likely affected files, guardrails, and verification steps inside `## How`)
  - `## Open Questions` included **only** while unresolved questions exist
- **Status & Open Questions rule**:
  - If any detail is ambiguous or unconfirmed: leave it **out** of `What`, `Why`, and `How`, set `Status: Draft`, add `## Open Questions`, and ask the user those questions in your response.
  - If all requirements are confirmed by the user and `docs/`: omit `## Open Questions` completely and set `Status: Ready`.

### 7. Update `docs/engineering/tasks/README.md`

Update the single index table in `docs/engineering/tasks/README.md` with one row per task (`| ID | Task | Status | Description |`), keeping each description to a single concise line and keeping `Status` identical to the task file.

### 8. Resolving Open Questions (Follow-Up Turns)

When the user answers questions for a `Draft` task:
1. Fold the confirmed answers into `## What`, `## Why`, and `## How`.
2. If any confirmed answer changes, overrides, or adds a product or technical decision, apply the required updates to the affected `docs/PRDs/PXXX-*.md`, `docs/TDRs/TXXX-*.md`, `docs/engineering/database.md` (if applicable), and `docs/README.md` immediately so no doc goes stale.
3. If an answer expands scope beyond one problem, split the added problem into a new `TAXXX` file and wire `Dependencies`.
4. Once all questions are answered, delete the `## Open Questions` section, set `Status: Ready` in the task file, and update `docs/engineering/tasks/README.md`.

## Validation Checklist

Before concluding a planning turn, verify:
- [ ] Every task file lives flat at `docs/engineering/tasks/TAXXX-short-kebab-slug.md`.
- [ ] Sections appear in exact order: metadata header → `## What` → `## Why` → `## How` (→ `## Open Questions` only if `Status: Draft`).
- [ ] Zero unconfirmed assumptions appear in `What`, `Why`, or `How`.
- [ ] `Database Impact` and `Last Groomed` are stated explicitly on every task.
- [ ] Any confirmed product/technical decision changes have been applied to the relevant `docs/PRDs/PXXX-*.md`, `docs/TDRs/TXXX-*.md`, and `docs/README.md` (zero stale PRDs/TDRs).
- [ ] Each task solves one focused problem; multi-problem requests are split with `Dependencies` linked.
- [ ] `docs/engineering/tasks/README.md` has a matching one-line entry and matching `Status` for every `TAXXX` file.
- [ ] No application source files were modified.

> **Next Steps**: Run `/groom-task` ([`.agents/skills/groom-task/SKILL.md`](../groom-task/SKILL.md)) on a single `TAXXX` task before implementation if time has passed or you want a live codebase + product staleness review, or run `/implement-task` ([`.agents/skills/implement-task/SKILL.md`](../implement-task/SKILL.md)) once the task is in `Status: Ready`.
