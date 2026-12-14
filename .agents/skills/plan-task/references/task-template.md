# Task Planning Template & Reference

## 1. Allowed Task Statuses

Track the exact same `Status` in both the task file header and `docs/engineering/tasks/README.md`:

| Status | Meaning |
| :--- | :--- |
| `Draft` | Has unresolved `## Open Questions` — **do not implement** until clarified and promoted to `Ready`. |
| `Ready` | Zero open questions; all requirements are confirmed and ready for implementation. |
| `In Progress` | Currently being implemented. |
| `Done` | Implemented and verified; kept in `docs/engineering/tasks/` so future planning checks can detect previously solved tasks. |
| `Cancelled` | Confirmed obsolete or superseded during grooming/review; kept in `docs/engineering/tasks/` (with retirement reason in `## Why`) so IDs are never reused and duplicate checks see the history. |

---

## 2. Task File Template (`docs/engineering/tasks/TAXXX-short-kebab-slug.md`)

> Omit `## Open Questions` completely when `Status` is `Ready`, `In Progress`, or `Done`. Include it whenever `Status` is `Draft`.

```markdown
# TAXXX: <Concise Single-Problem Title>

- **Status**: `Ready` <!-- or `Draft` while Open Questions remain -->
- **Last Groomed**: `Not groomed` <!-- updated to `YYYY-MM-DD` by groom-task once audited -->
- **Database Impact**: `None (static site — no database)` <!-- or describe required DB change + prerequisite TAXXX/database.md/TDR updates -->
- **Dependencies**: None <!-- or [TA001](./TA001-slug.md) -->
- **Related Docs**: [PXXX](../../PRDs/PXXX-slug.md), [TXXX](../../TDRs/TXXX-slug.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

State the exact, confirmed outcome and scope of this single problem in 1–2 crisp paragraphs or bullets. Include only confirmed requirements — zero assumptions.

## Why

Explain the user, product, or technical problem being solved and link to the relevant PRDs, TDRs, or architectural context. If a similar task was solved earlier (e.g., `[TA004](./TA004-slug.md)`), state explicitly what is different this time.

## How

### Approach
1. Concrete step grounded in confirmed docs and existing codebase patterns.
2. Concrete step.

### Likely Affected Files
- `path/to/file.ts`
- `docs/...` *(clear observed drift/debt notes once implemented; note that PRD/TDR decision changes themselves are applied immediately during planning)*

### Guardrails
- Confirmed out-of-scope boundaries and non-negotiable constraints from `AGENTS.md`, PRDs, TDRs, or Design System.

### Verification
- [ ] Specific observable check confirming the problem is solved.
- [ ] `npm run lint` and `npm run build` pass cleanly (plus `npm run typecheck` once `TA001` is `Done`).

## Open Questions

<!-- ONLY include this section when Status is Draft. Remove once all questions are answered. -->
- Question 1 that must be answered by the owner before implementation?
```

---

## 3. Single Index Format (`docs/engineering/tasks/README.md`)

Maintain a single markdown table with one row and a concise one-line description per task:

```markdown
# Engineering Tasks Index

Single index of all planned, active, and completed tasks under `docs/engineering/tasks/` (`TAXXX`).

> **Planning Rule**: Use the `plan-task` skill (`.agents/skills/plan-task/SKILL.md`) to create or update tasks. Never execute a task with `Status: Draft` until its `Open Questions` are resolved.

| ID | Task | Status | Description |
| :--- | :--- | :--- | :--- |
| **TA001** | [Add Strict TypeScript Type-Checking](./TA001-add-strict-typescript-typechecking.md) | `Ready` | Install TypeScript, add strict `tsconfig.json`, and wire `tsc --noEmit` into `npm run build`. |
```

---

## 4. Single-Problem Splitting Heuristics

Split automatically into separate `TAXXX` tasks whenever a request or existing task has any of these signals:
- **Multiple unrelated problems**: e.g., fixing a broken data reference, removing commented-out dead code, and pruning unused image files in `public/`.
- **Database/schema prerequisite + application feature**: Always split DB introduction/migration + `database.md` / TDR work into its own prerequisite `TAXXX` task.
- **Distinct pages, components, or artifacts solving separate user problems**: e.g., rewriting the `portfolio` case study vs authoring the `Grabit` case study, or adapting `ProjectsSection` vs `ContactSection` vs `Navbar` fallback copy.
- **Independent infrastructure changes**: e.g., dynamic prerender route discovery vs automated build-time SEO/GEO file generation & canonical domain migration.
- **Independent verification gates**: If two parts can be implemented, reviewed, and verified completely independently without leaving the app half-broken, they belong in separate `TAXXX` tasks linked via `Dependencies` when ordering matters.
