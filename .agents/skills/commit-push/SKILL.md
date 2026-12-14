---
name: commit-push
description: >-
  Inspects repository changes, screens out secrets and unintended files, audits
  documentation and guidelines for staleness, runs a smart verification gate for
  app/config changes, splits unrelated changes into clean atomic Conventional Commits
  (with concise why-focused bodies and TAXXX footers when relevant), confirms a Commit
  & Push Plan with the user, and safely pushes to the remote branch without
  force-pushing or bypassing hooks. Activate ONLY when the user explicitly invokes
  /commit-push or explicitly asks to commit and push changes.
---

# Commit & Push (`commit-push`)

Stage, author professional Conventional Commits, verify safely, and push changes to the remote repository without assumptions or destructive git actions.

## Strict Boundaries

- **Explicit activation only**: Activate only when the user explicitly invokes `/commit-push` or explicitly asks to commit and push changes. Never run git commit or push automatically after coding or planning tasks.
- **No destructive or bypass flags**: Strictly **forbid** `git push --force`, `--force-with-lease`, `--no-verify`, hard resets, or amending already-pushed commits unless the user explicitly instructs otherwise.
- **Zero secret leaks**: Never stage or commit `.env*` files (note `.env` is not in `.gitignore` by default — only `*.local` is), API keys, private keys, tokens, credentials, or unintended build/temp artifacts (`dist/`, `dist-ssr/`, `node_modules/`, `repomix-output.xml`).
- **Explicit file staging**: Never run blind `git add -A` or `git add .`. Always stage explicit file paths per commit group.
- **Confirmation before mutating git history**: Always present the **Commit & Push Plan** and wait for user confirmation before running `git commit` or `git push` — unless the user explicitly asked to commit and push without confirmation in the same turn.

## Workflow

Follow these steps in order:

### 1. Inspect Git State & Branch Health

Run read-only git checks first:
- `git status --short --branch`
- `git diff --cached --stat` and `git diff --stat`
- Check for detached `HEAD`, unresolved merge/rebase state, or missing remote (`git remote -v`).

**Safety stops**:
- **Detached `HEAD` or merge/rebase in progress**: **HARD STOP.** Report the exact state and ask the user how to resolve before committing or pushing.
- **Nothing to commit**: Check if the current branch is ahead of its upstream (`ahead N`).
  - If there are unpushed commits, inspect them (`git log @{u}..HEAD --oneline`), show them in the **Commit & Push Plan**, and proceed directly to confirmation + push.
  - If the working tree is clean and nothing is ahead of upstream, report that the branch is already clean and up to date, and stop.

### 2. Inspect Diffs, Screen for Secrets & Plan Atomic Commits

Inspect the actual changes (`git diff --cached`, `git diff`, and newly untracked files):

1. **Respect pre-staged files**:
   - If files are **already staged** (`git diff --cached` is non-empty), commit **only** those staged changes. Leave unstaged/untracked files untouched and list them clearly in the plan.
   - If **nothing is staged**, inspect all modified and untracked files to build commit group(s).
2. **Screen for sensitive & unintended files** using [references/commit-conventions.md](./references/commit-conventions.md):
   - Check file paths and diff contents for `.env` files, hardcoded secrets/keys (e.g., `VITE_WEB3FORMS_ACCESS_KEY` values, tokens, private keys), debug leftovers, or build/log artifacts.
   - If any sensitive file or hardcoded secret is detected, **exclude it**, warn the user explicitly in the plan, and **stop** if an already-staged file contains a secret.
3. **Group into clean atomic commits**:
   - If changes form one cohesive unit (e.g., one `TAXXX` task or one focused update), plan a single commit.
   - If clearly unrelated logical changes exist together (for example, documentation/skills updates alongside an unrelated component bug fix), split them into separate atomic commits ordered logically (e.g., foundational/docs/config first, then feature/fix).

### 3. Run Documentation & Guidelines Freshness Gate

Before running build checks or drafting the Commit & Push Plan, verify that all repository documentation and guidelines affected by the pending changes are up to date and not stale:
1. **Index & Status Sync**:
   - Every `docs/engineering/tasks/TAXXX-*.md` file's `Status` matches its row in `docs/engineering/tasks/README.md`, and `Draft` tasks have `## Open Questions` while `Ready`/`Done`/`Cancelled` tasks do not.
   - Every `docs/PRDs/PXXX-*.md` and `docs/TDRs/TXXX-*.md` status matches `docs/README.md`.
2. **Guidelines & Technical Docs Freshness**:
   - Check `AGENTS.md`, `README.md`, `docs/engineering/architecture.md`, `docs/engineering/database.md`, `docs/engineering/design-system/*`, and every affected `PXXX` / `TXXX` doc against the pending code, config, or policy changes (scripts, build steps, resolved debt/drift notes, media/design rules, routes).
3. **Remediate Before Committing**:
   - If any stale doc or guideline is found: fix objective/confirmed drift immediately and include the updated doc(s) in the commit plan (or, if a contradiction requires a product/technical decision, pause and ask the user before committing).
   - Record the freshness check result in the **Commit & Push Plan** (`Docs Freshness: Passed` or list what was synced).

### 4. Run Smart Pre-Commit Verification Gate

Inspect all file paths included in the planned commit(s):

- **App / Build / Script files touched** (`src/`, `public/`, `scripts/`, `index.html`, `package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.*`, `tailwind.config.*`, `postcss.config.*`, `eslint.config.*`, `vercel.json`):
  - Run `npm run typecheck` (whenever defined in `package.json`), `npm run lint`, and `npm run build` (client + SSR + static prerendering).
  - If **any** check fails, **STOP immediately**, report the failure output, and do not commit or push broken code.
- **Docs / Markdown / `.agents/` files ONLY**:
  - Skip build/lint commands and record `Skipped (docs/skills-only changes)` in the plan.

### 5. Draft Professional Conventional Commit Message(s)

Follow the full rules and examples in [references/commit-conventions.md](./references/commit-conventions.md):
- Format: `<type>(<optional-scope>): <imperative lowercase summary>`
- Keep the subject line **≤ 72 characters** (target ≤ 50–65), imperative mood (`add`, `fix`, `remove` — never `added`, `fixes`), lowercase start, and **no trailing period**.
- Never combine multiple unrelated conventional headers in one subject line, never write vague messages (`update files`, `misc fixes`), and never add unrequested AI co-author trailers.
- Add a concise **body** (separated by one blank line, wrapped at ~72 chars) explaining *why* and key impact for non-trivial changes; omit the body for small, self-explanatory changes.
- Add a `TAXXX` task footer (`Refs: TAXXX` or `Closes: TAXXX`) whenever the commit implements or directly updates a tracked engineering task under `docs/engineering/tasks/`.

### 6. Present the Commit & Push Plan (Confirmation Gate)

Present the concise **Commit & Push Plan** using the template in [references/commit-conventions.md](./references/commit-conventions.md), including:
- Target branch & remote (explicitly call out when pushing directly to `main`, since pushes to `main` trigger production deployment on Vercel)
- Docs & guidelines freshness check result
- Verification gate result
- Any excluded sensitive files or remaining unstaged files
- Each planned commit's exact file list and full drafted commit message

**Wait for user approval** before running `git commit` or `git push` (skip pausing only if the user explicitly requested "commit and push without asking" in their prompt AND no secrets/blockers were found).

### 7. Execute Atomic Commit(s) & Safe Push

Once approved:
1. **Commit each planned group in order**:
   - When splitting unstaged work into multiple atomic commits, stage only the exact explicit file paths for commit `i`, verify `git diff --cached --stat`, and run `git commit` using safe PowerShell syntax (multiple `-m` arguments: `git commit -m "<subject>" -m "<body>"` — never bash heredocs).
   - If the user had pre-staged files in Step 2, commit the staged index directly without re-staging unstaged files.
2. **Push safely**:
   - Check whether the current branch has an upstream tracking branch (`git rev-parse --abbrev-ref --symbolic-full-name '@{u}'`).
   - If upstream exists: run `git push`.
   - If no upstream exists yet (new local branch): run `git push -u origin <current-branch>`.
   - **If push is rejected (non-fast-forward / remote ahead)**: **STOP immediately.** Never force-push. Show the exact git error and ask the user whether to run `git pull --rebase` or `git pull` (merge) before retrying `git push`.
3. **Verify final state**:
   - Run `git status --short --branch` and `git log -n <commit-count> --oneline` to confirm clean commit hashes and push status.
4. **Output the Commit & Push Summary** using the template in [references/commit-conventions.md](./references/commit-conventions.md).

## Validation Checklist

Before concluding a `commit-push` turn, verify:
- [ ] Activated explicitly via `/commit-push` or an explicit user request to commit and push.
- [ ] Screened all paths and diffs for secrets, `.env` files, hardcoded credentials, and build artifacts.
- [ ] Documentation & guidelines freshness gate ran and verified zero stale task/PRD/TDR statuses, debt notes, scripts, or rules.
- [ ] Pre-staged files were respected if present; otherwise changes were staged by explicit file paths and cleanly grouped into atomic commits.
- [ ] Smart verification gate ran (`typecheck` if defined, `lint`, `build`) whenever app/config/script files changed, and passed with zero errors.
- [ ] Every commit message follows Conventional Commits (≤ 72 char imperative subject, no trailing period, concise body when non-trivial, `TAXXX` footer when task-linked, no vague wording or unrequested trailers).
- [ ] Commit & Push Plan was confirmed by the user before committing/pushing (unless explicitly waived without safety blockers), calling out direct pushes to `main`.
- [ ] Push succeeded without `--force`, `--force-with-lease`, or `--no-verify` (using `-u origin <branch>` if no upstream existed), and final `git status` + commit hash(es) were verified and reported.
