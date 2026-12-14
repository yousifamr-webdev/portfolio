---
name: groom-task
description: >-
  Grooms a single existing TAXXX engineering task under docs/engineering/tasks/ from both
  product and technical perspectives before implementation. Traces live codebase logic,
  callers, blast radius, PRDs, TDRs, architecture, database.md, and sibling tasks to catch
  stale planning, demotes stale tasks to Draft with Open Questions without making assumptions,
  auto-splits newly uncovered problems, syncs confirmed PRD/TDR changes, and records Last Groomed.
  Activate ONLY when the user explicitly invokes /groom-task or names a specific task to groom.
---

# Groom Task (`groom-task`)

Audit a single planned `TAXXX` task against the **live codebase** and **current docs** from both product and technical perspectives before implementation, catching staleness without ever making assumptions.

## Strict Boundaries

- **Single task & explicit activation**: Groom strictly **one** `TAXXX` task per invocation. Activate only when the user explicitly invokes `/groom-task` or names a task to groom. If no task ID is provided, ask the user which `TAXXX` task to groom and stop.
- **No app code edits**: Never modify application code (`src/`, `public/`, `scripts/`, `index.html`, or build configs) during grooming. Allowed/required edits are limited to `docs/engineering/tasks/` plus `docs/PRDs/PXXX-*.md`, `docs/TDRs/TXXX-*.md`, `docs/engineering/database.md`, and `docs/README.md` when confirmed decisions change.
- **Zero assumptions**: If live code, docs, or requirements contradict the task or leave gaps, **never guess**. Record questions under `## Open Questions`, demote the task to `Status: Draft`, and ask the user.
- **No stale PRDs or TDRs**: Whenever confirmed grooming decisions change, supersede, or add a product or technical decision, apply the required updates to the affected PRD(s)/TDR(s) (and `docs/README.md` if needed) in the same turn.
- **One problem per task**: If tracing the live codebase uncovers a separate problem or newly required database migration, split it automatically into a new `TAXXX` task linked via `Dependencies`.

## Workflow

Follow these steps in order for the target `TAXXX` task:

### 1. Load the Task & Authoritative Docs

Read:
1. The target task file under `docs/engineering/tasks/TAXXX-*.md`
2. `docs/engineering/tasks/README.md` and every task listed under `Dependencies` (plus any sibling `TAXXX` tasks touching the same area, including `Done` and `Cancelled` tasks)
3. `AGENTS.md` and `docs/README.md`
4. `docs/engineering/architecture.md` and `docs/engineering/database.md`
5. Every affected `docs/PRDs/PXXX-*.md` and `docs/TDRs/TXXX-*.md`
6. All three files in `docs/engineering/design-system/` (`overview.md`, `tokens.md`, `usage.md`) if the task touches UI, layout, styling, or motion

Never rely on `src/data/caseStudies.ts` (`portfolio` slug) as a source of truth (`P007`).

### 2. Trace Live Codebase Logic & Technical Impact

Do **not** trust the task's `Likely Affected Files` or `How` section at face value — verify against the active repository using the checklist in [references/grooming-checklist.md](./references/grooming-checklist.md):

1. Read every file mentioned in the task and check whether files, exports, components, CSS classes, or assets still exist or were renamed/changed.
2. Trace direct callers, consumers, shared types (`src/data/portfolioData.ts`, `src/data/caseStudies.ts`), contexts (`PersonaContext`, `ThemeContext`), custom events (`focus-project`), routing/shell visibility (`src/App.tsx`), SSR/prerendering (`src/entry-server.tsx`, `scripts/prerender.mjs`), and SEO/GEO (`src/utils/seo.ts`, `index.html`).
3. Check whether any or all of the task is **already implemented** in live code, or whether recent commits invalidated part of the plan.
4. Re-verify `Database Impact` against `docs/engineering/architecture.md` and `docs/engineering/database.md`. If a database introduction or schema change is now needed: never assume engine/schema, add unknowns to `## Open Questions`, require updating `database.md` + a `TXXX` TDR, and split DB work into a prerequisite `TAXXX` task.
5. Check whether tracing real code revealed a **second distinct problem** (scope creep) that should be split out.

### 3. Audit Product Fit & Edge Cases

Evaluate the task from a product perspective using [references/grooming-checklist.md](./references/grooming-checklist.md):

1. Verify `What` and `Why` still match confirmed `docs/PRDs/PXXX-*.md` decisions (anti-"AI slop" & brevity `P001`, intro rules `P002`, `VIEW_SHOWCASE` vs `VIEW_TECHNICAL` copy boundaries `P003`, project showcase `P004`, frictionless contact `P005`, `/links` Always-Dark `P006`, case study conventions `P007`).
2. Check whether the underlying problem is still relevant or has been superseded/obsoleted.
3. Audit missing user-facing edge cases: empty/error/loading states, direct sub-route visits (`persona === null`), Dark Mode & Light Mode parity, mobile vs desktop behavior, keyboard/ARIA accessibility, and `prefers-reduced-motion`.

### 4. Handle Special Structural Outcomes

- **Already fully implemented in live code**: Do **not** auto-mark `Done` silently. Present concrete file/code evidence in your Grooming Summary and ask the user to confirm setting `Status: Done` (and clearing any remaining doc drift notes).
- **Obsolete or superseded task**: Do **not** delete or cancel silently. Present the evidence and ask the user to confirm retiring it with `Status: Cancelled` (recording the retirement rationale in `## Why`, setting `Last Groomed: YYYY-MM-DD`, removing `## Open Questions` if present, and syncing `docs/engineering/tasks/README.md` so IDs are never reused).
- **Hidden second problem uncovered**: Automatically split the separate problem into a new `TAXXX` file following [plan-task's template](../plan-task/references/task-template.md), link `Dependencies`, and update `docs/engineering/tasks/README.md`.

### 5. Safety-First Draft Loop (When Stale or Ambiguous)

If grooming finds **any** stale decision, PRD/TDR conflict, ambiguous requirement, missing product copy/edge case, or unconfirmed DB/architecture choice:

1. Immediately set `Status: Draft` in both the target `TAXXX` file and `docs/engineering/tasks/README.md` (so no coding agent can execute stale `Ready` work).
2. Remove or avoid placing any unconfirmed assumption in `## What`, `## Why`, or `## How`, and record every unresolved question clearly under `## Open Questions`.
3. Present a concise **Grooming Summary** organized into:
   - **Product Audit** (PRD alignment, UX/edge-case gaps, relevance)
   - **Technical & Codebase Impact** (live code findings, callers/consumers, blast radius, DB impact, dependencies)
   - **Staleness / Questions Detected**
4. Ask the user the open questions right away (providing clear, grounded recommendations where helpful, never assuming the answer).

### 6. Finalize Groomed Task (When Clean or After Answers Arrive)

Once zero open questions remain (either immediately if no staleness was found, or in a follow-up turn after the user answers):

1. Update the target `TAXXX` file while strictly preserving the unified template:
   - Metadata header: `Status: Ready`, `Last Groomed: YYYY-MM-DD` (today's date), `Database Impact`, `Dependencies`, `Related Docs`
   - Top-level headings strictly in order: `## What` → `## Why` → `## How` (omit `## Open Questions` completely)
   - Inside `## How`: keep `### Approach`, `### Likely Affected Files` (verified live paths), `### Blast Radius & Guardrails` (callers, consumers, theme/persona/SSR/route risks, and out-of-scope rules), and `### Verification` (concrete, testable checks including edge cases).
2. Apply any confirmed product or technical decision updates to affected `docs/PRDs/PXXX-*.md`, `docs/TDRs/TXXX-*.md`, `docs/engineering/database.md`, and `docs/README.md` immediately so no PRD or TDR goes stale.
3. Sync `docs/engineering/tasks/README.md` (status, one-line description if refined, and any newly split `TAXXX` tasks).

## Validation Checklist

Before concluding a grooming turn, verify:
- [ ] Only the single requested `TAXXX` task was groomed (plus any newly split `TAXXX` task(s) if a second problem was uncovered).
- [ ] Actual live codebase files and their direct callers/consumers were inspected — not just docs.
- [ ] If any staleness or ambiguity remains, `Status` is `Draft` with `## Open Questions` synced to `docs/engineering/tasks/README.md`.
- [ ] If grooming completed cleanly, `## Open Questions` is removed, `Status` is `Ready`, and `Last Groomed` is updated to today's `YYYY-MM-DD`.
- [ ] Top-level headings remain strictly `## What` → `## Why` → `## How` (→ `## Open Questions` only if `Draft`).
- [ ] Confirmed PRD/TDR/database decision changes were applied to `docs/` (zero stale PRDs/TDRs).
- [ ] Already-implemented or obsolete tasks were confirmed with the user before changing status to `Done` or `Cancelled`.
- [ ] Zero application source files were modified.

> **Next Step**: Once grooming finishes cleanly with `Status: Ready`, run `/implement-task` ([`.agents/skills/implement-task/SKILL.md`](../implement-task/SKILL.md)) on that single `TAXXX` task to execute and verify it.
