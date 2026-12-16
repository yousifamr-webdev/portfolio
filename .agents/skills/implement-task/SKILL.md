---
name: implement-task
description: >-
  Implements a single planned TAXXX engineering task (Status: Ready, or resuming a
  paused In Progress task) under docs/engineering/tasks/ with respect to the live
  codebase, architecture, database rules, design system, PRDs/TDRs, and the task's
  business case. Enforces Status and Dependencies gates, runs a pre-flight drift audit
  before touching code, pauses with a structured Drift Analysis instead of making
  assumptions whenever issues or drifts appear, verifies via CLI builds and browser
  checks for UI tasks, audits and syncs all affected guiding documents (PRDs, TDRs,
  READMEs, architecture, database, design system, and governance docs) so none sit
  stale, syncs task status, and keeps git clean of automatic commits. Invoke
  automatically whenever implementing a planned TAXXX task (as well as when the user
  explicitly invokes /implement-task).
---

# Implement Task (`implement-task`)

Execute a single `Ready` `TAXXX` engineering task from `docs/engineering/tasks/` faithfully against the live codebase, system architecture, confirmed PRDs/TDRs, and business case — without ever making assumptions.

## Strict Boundaries

- **Single task & automatic activation**: Implement strictly **one** `TAXXX` task per invocation. Invoke automatically whenever implementing a planned `TAXXX` task (or when the user explicitly invokes `/implement-task`). If no task ID is provided, ask the user which `Ready` (or paused `In Progress`) `TAXXX` task to implement and stop.
- **`Ready` status gate**: Only tasks with `Status: Ready` may begin implementation (`Status: In Progress` is allowed **only** when resuming a paused task after confirming current working-tree state). Hard-block `Draft`, `Done`, and `Cancelled` tasks.
- **Dependencies gate**: If any `TAXXX` task listed under `Dependencies` is not `Done`, **hard-stop**, report the blocking tasks and their statuses, and require explicit user confirmation before proceeding out of order.
- **Zero assumptions & business-case fidelity**: Implement strictly in alignment with `## What`, `## Why` (business case), `### Guardrails`, `docs/engineering/architecture.md`, `docs/engineering/database.md`, `docs/engineering/design-system/*`, and confirmed `docs/PRDs/` + `docs/TDRs/`. Never invent copy, UX behavior, schemas, or silent workarounds, and never silently override locked `Confirmed` PRD/TDR decisions.
- **Single-problem scope**: Keep code changes strictly scoped to the active `TAXXX` task. Never silently fix unrelated bugs or auto-create tasks for separate issues: note non-blocking unrelated findings in the final summary (offering to plan them via `plan-task`), and pause to ask if a separate issue blocks the current task.
- **No stale guiding documents**: Always audit and sync every guiding document that was or might have been affected by the implementation (PRDs, TDRs, READMEs, `docs/engineering/*`, `AGENTS.md`, and cross-doc links/indexes) so no documentation sits stale — while never silently overriding locked `Confirmed Decisions` without user approval.
- **Git hands-off**: Do **not** create git branches, stage files, or commit automatically. Leave all changes in the working tree for user review unless the user explicitly requests git actions.

## Workflow

Follow these steps in order for the target `TAXXX` task:

### 1. Validate Task Status & Dependencies (Hard Gates)

Read the target task file (`docs/engineering/tasks/TAXXX-*.md`) and `docs/engineering/tasks/README.md`:

1. **Check `Status`**:
   - `Ready`: Eligible to proceed to Step 2.
   - `In Progress`: Eligible **only** to resume a previously paused implementation. Inspect current working-tree edits (`git status` / affected files) and confirm context before continuing.
   - `Draft`: **HARD STOP.** Do not implement. Surface the task's `## Open Questions` and tell the user to resolve them via `plan-task` or `/groom-task` so the task reaches `Status: Ready` first.
   - `Done` or `Cancelled`: **HARD STOP.** Report the current status and ask what is different (pointing to `plan-task` if new work is needed).
   - If the task file `Status` and `docs/engineering/tasks/README.md` disagree, treat that mismatch as drift and ask the user before proceeding.
2. **Check `Dependencies`**:
   - Look up every `TAXXX` ID listed under `Dependencies` in `docs/engineering/tasks/README.md`.
   - If any listed dependency is **not** `Done`, **HARD STOP**, list each unfinished dependency with its current status and title, and ask the user whether to implement the prerequisite first or explicitly confirm proceeding out of order.

### 2. Load Authoritative Docs & Run Pre-Flight Audit (Before Any Code Edits)

Before changing `Status` to `In Progress` or touching any application file, read:
1. `AGENTS.md` and `docs/README.md`
2. `docs/engineering/architecture.md` and `docs/engineering/database.md`
3. Every affected `docs/PRDs/PXXX-*.md` and `docs/TDRs/TXXX-*.md` listed in `Related Docs` (or affected by the files being touched)
4. All three files in `docs/engineering/design-system/` (`overview.md`, `tokens.md`, `usage.md`) if the task touches UI, layout, styling, or motion

Never rely on `src/data/caseStudies.ts` (`portfolio` slug) as a source of truth (`P007`).

Then execute the **Pre-Flight Live Codebase & Business-Case Audit** in [references/implementation-checklist.md](./references/implementation-checklist.md):
- Verify every path, component, prop, hook, type, CSS variable, and asset mentioned in the task against live code.
- Trace direct callers, consumers, shared data (`src/data/portfolioData.ts`, `src/data/caseStudies.ts`, `src/data/navigation.ts`), contexts (`PersonaContext`, `ThemeContext`), custom events (`focus-project`), routing/shell visibility (`src/App.tsx`), SSR/prerendering (`src/entry-server.tsx`, `scripts/prerender.mjs`), and SEO/GEO (`src/utils/seo.ts`, `index.html`).
- Re-verify `Database Impact` against `docs/engineering/database.md`. If database work is now required without an approved `database.md` update, `TXXX` TDR, and prerequisite `TAXXX` task, stop immediately.
- Verify the task's business case (`## What` and `## Why`) still matches confirmed PRDs/TDRs and live code (e.g., not already implemented or superseded).
- Note `Last Groomed` — proceed cleanly if pre-flight passes even when `Last Groomed: Not groomed`.

**Pre-Flight Drift Gate**: If pre-flight uncovers **any** drift, PRD/TDR conflict, architectural mismatch, missing edge case, or unconfirmed detail:
1. Do **not** edit any application code.
2. If the task is stale, ambiguous, or contradicts live code/docs: immediately set `Status: Draft` in **both** the target `TAXXX` file and `docs/engineering/tasks/README.md`, and record every unresolved question under `## Open Questions`. (If the task appears already fully implemented or obsolete, do **not** silently set `Done` or `Cancelled` — present concrete code evidence and ask the user to confirm.)
3. Output a structured **Drift & Issue Analysis** (using the template in [references/implementation-checklist.md](./references/implementation-checklist.md)) with clear, grounded recommendations, and ask the user. Stop until resolved.

### 3. Mark `In Progress` & Implement Faithfully

Once pre-flight passes cleanly:
1. Set `Status: In Progress` in **both** the target `TAXXX` file and `docs/engineering/tasks/README.md` before making the first application code edit (unless already `In Progress` on resumption).
2. Implement the confirmed `### Approach` surgically while strictly upholding:
   - The task's `## What`, `## Why` (business case), and `### Guardrails`
   - `AGENTS.md` Section 3 non-negotiables: anti-"AI slop" craft (`P001`), scannability/brevity (`P001`, `P003`), semantic design tokens with zero hardcoded hex colors, Dark Mode default + Light Mode parity (and Always-Dark `/links` per `P006`), system typography, `YA` monogram, strict `VIEW_TECHNICAL` vs `VIEW_SHOWCASE` copy separation (`P002`, `P003`), and `portfolioData.ts` as single source of truth (`T003`, `T005`).
   - Route, SSR hydration, static prerendering (`scripts/prerender.mjs`), and SEO/GEO integrity (`AGENTS.md` Section 5).
3. Keep all code edits tightly scoped to this single problem.

### 4. Mid-Implementation Drift & Issue Protocol (Zero Assumptions)

If an unexpected bug, architectural conflict, missing requirement, unclear UX edge case, or PRD/TDR contradiction emerges **after** code edits have started:
1. **Pause immediately** — do not guess, invent copy/fallbacks, or silently alter locked decisions.
2. Keep `Status: In Progress` in both the task file and `docs/engineering/tasks/README.md` (do **not** silently revert partial edits or mark `Done`).
3. Present a concise **Drift & Issue Analysis** ([references/implementation-checklist.md](./references/implementation-checklist.md)) explaining what the task/business case expected, what was found in live code/docs, the impact on architecture and business case, and clear recommended options (e.g., confirm decision and continue in this task, split a separate `TAXXX` task, or revert partial edits and demote to `Draft`), then ask the user.
4. When the user answers: update the task spec and any affected `docs/PRDs/PXXX-*.md`, `docs/TDRs/TXXX-*.md`, `docs/engineering/database.md`, or `docs/README.md` immediately if a confirmed decision changed, then resume implementation.

If you spot an **unrelated bug or separate problem** outside the task's scope:
- **Non-blocking**: Leave it untouched; list it under `Out-of-Scope Issues Noted` in the final summary and offer to plan a separate `TAXXX` task via `plan-task`.
- **Blocking**: Pause with the Mid-Implementation Drift Protocol above and ask whether to split a prerequisite task or expand scope.

### 5. Verify Implementation (CLI + Browser + Task Checklist)

Run verification thoroughly using [references/implementation-checklist.md](./references/implementation-checklist.md):

1. **Mandatory CLI Gates**:
   - `npm run typecheck` (whenever defined in `package.json`)
   - `npm run lint`
   - `npm run build` (client build, SSR bundle, and static prerendering)
2. **Task-Specific Technical Checks**:
   - Verify every concrete check in the task's `### Verification` section (including generated outputs in `dist/`, prerendered HTML, or static SEO/GEO artifacts where applicable).
3. **Browser Verification & Mandatory Cleanup (UI / Visual / Interactive Tasks)**:
   - When the task touches UI, layout, styling, theme, motion, navigation, or user interactions: start the local server (`npm run preview` for production parity, or `npm run dev` when testing dev behavior), verify the key user flows, Dark Mode & Light Mode parity (or Always-Dark on `/links`), desktop & mobile responsiveness, interactive/error states, and zero browser console/hydration errors via the `browser` subagent or DevTools MCP.
   - **Mandatory Tool Cleanup**: Immediately upon finishing verification, close every browser tab/window opened during testing (e.g., `close_page` in Chrome/Edge DevTools MCP), stop the local dev/preview server, and clean up any temporary background processes so the user's machine stays uncluttered and it is clear testing has ended.
4. **Automate Before Handing Off Manual / External Checks**:
   - Never fabricate verification for external systems or blocked checks. However, **before** handing any unverified check over to the user as a manual task, first check whether an MCP server, plugin, connector, or local tool could automate it (even if not yet enabled/connected) and proactively offer that option to the user so they can grant access and keep the workflow automated. Only leave a checkbox unchecked as a true manual handoff if no automation path is viable or the user declines it.

### 6. Audit & Sync Guiding Docs, Close Task Status & Report

1. **Mandatory Guiding Documents Freshness & Wiring Audit**:
   Run the full checklist in [references/implementation-checklist.md](./references/implementation-checklist.md) (Section 4) against **every file actually modified, created, or deleted** during implementation — not just docs explicitly listed in the task's `### Likely Affected Files`:
   - **PRDs (`docs/PRDs/PXXX-*.md`) & TDRs (`docs/TDRs/TXXX-*.md`)**: Audit every doc in `Related Docs` plus any PRD/TDR whose domain, feature, stack, token, data-layer, delivery, or SEO/GEO scope overlaps the changed files. Update resolved debt/drift notes, "planned" vs implemented status notes, changed file paths/symbols/scripts, and any decisions confirmed during this run. Never silently alter locked `Confirmed Decisions` unless explicitly confirmed by the user; if a contradiction needs a product or technical decision, pause and ask via the Drift Protocol.
   - **Engineering & Design System Docs**: Check and update `docs/engineering/architecture.md` (directory tree, routing/shell matrix, build/prerender pipeline, technical debt inventory), `docs/engineering/database.md` (if persistence/storage changed), and `docs/engineering/design-system/` (`overview.md`, `tokens.md`, `usage.md`) whenever UI, styling, tokens, or motion rules were affected.
   - **Indexes, READMEs & Root Governance Wiring**: Verify and sync `docs/README.md` (directory structure, PRD/TDR statuses, summaries, and links), `docs/engineering/tasks/README.md`, root `README.md` (scripts, setup, env vars, stack/structure), `AGENTS.md` (rules, verification commands, workflow pointers), and any `.agents/skills/` references affected by the implementation.
   - **Cross-Doc Links & Sibling Task Awareness**: Confirm all relative links, `Related Docs` references, script names, and file paths across touched guiding docs resolve cleanly with no dead links or stale "TODO / planned" notes for just-shipped work. If any sibling `TAXXX` task is directly unblocked or impacted by renamed/changed files, note it in the final summary (do not silently edit unrelated tasks).
2. **Update `### Verification` Checkboxes**: Mark `- [x]` on every item actually verified in Step 5; leave any unverified manual item as `- [ ]`.
3. **Transition `Status`**:
   - **All verification items verified** → set `Status: Done` in **both** the target `TAXXX` file and `docs/engineering/tasks/README.md`.
   - **Any verification item requires manual user confirmation** → keep `Status: In Progress` in **both** files, list verified vs pending manual items clearly, and ask the user to confirm before marking `Status: Done`.
4. **Present the Implementation Summary** using the template in [references/implementation-checklist.md](./references/implementation-checklist.md) (explicitly reporting which guiding docs were audited and synced).

## Validation Checklist

Before concluding an implementation turn, verify:
- [ ] Only the single requested `TAXXX` task was implemented (and it started from `Ready`, or validly resumed `In Progress`).
- [ ] All unfinished `Dependencies` were either `Done` or explicitly overridden by the user.
- [ ] Pre-flight audit verified live files, callers, architecture, database impact, design system, and business case before code edits.
- [ ] Zero unconfirmed assumptions were made; any pre-flight drift demoted the task to `Draft` with `## Open Questions`, and any mid-implementation drift paused cleanly in `In Progress` with a Drift Analysis.
- [ ] `npm run lint`, `npm run build`, and `npm run typecheck` (if defined) passed with zero errors, UI/interactive tasks were verified in the browser, and **all opened browser tabs/tools and local dev/preview servers were closed/stopped** afterward.
- [ ] Before handing any blocked verification item to the user manually, checked and surfaced any MCP/plugin/connector/tool that could automate it instead.
- [ ] Full **Guiding Documents Freshness & Wiring Audit** ran across all potentially affected PRDs, TDRs, READMEs (`docs/README.md`, `docs/engineering/tasks/README.md`, root `README.md`), `docs/engineering/*` (`architecture.md`, `database.md`, `design-system/*`), `AGENTS.md`, and cross-doc links — leaving zero stale docs and zero silently altered locked PRD/TDR decisions.
- [ ] Only genuinely verified checkboxes were marked `[x]`; `Status` was synced identically in both the task file and `docs/engineering/tasks/README.md` (`Done` only if all verification items passed; `In Progress` if manual confirmation remains).
- [ ] No git branch, staging, or commit was executed unless explicitly requested by the user.

> **Next Step (Optional Git Commit & Push)**: Once you have reviewed the working-tree changes, run `/commit-push` ([`.agents/skills/commit-push/SKILL.md`](../commit-push/SKILL.md)) to stage, craft a Conventional Commit (with `Closes: TAXXX` / `Refs: TAXXX`), verify, and push safely.
