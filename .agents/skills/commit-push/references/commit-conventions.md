# Commit Message Conventions, Secret Screening & Templates

Use this reference during Steps 2, 4, 5, and 6 of `commit-push`.

---

## 1. Conventional Commits 1.0.0 Standard

```text
<type>(<optional-scope>): <imperative lowercase summary>

<optional concise body explaining WHY and key impact, wrapped at ~72 chars>

<optional footers, e.g.: Closes: TA001 / Refs: TA009 / BREAKING CHANGE: ...>
```

### 1.1 Allowed Types

| Type | When to Use |
| :--- | :--- |
| `feat` | New user-facing feature, page, interactive behavior, or capability |
| `fix` | Bug fix, broken link/reference fix, visual regression fix, or accessibility fix |
| `docs` | Documentation changes (`docs/PRDs/`, `docs/TDRs/`, `docs/engineering/`, `README.md`, `AGENTS.md`) |
| `refactor` | Code restructuring that neither fixes a bug nor adds a feature |
| `style` | Visual/CSS/token adjustments or code formatting without behavior changes |
| `perf` | Performance or bundle/asset optimization |
| `build` | Build pipeline, dependencies, `package.json`, Vite/SSR/prerender scripts, or `tsconfig.json` |
| `ci` | CI/CD, deployment config (`vercel.json`), or automation workflows |
| `test` | Adding or updating tests |
| `chore` | Maintenance, asset cleanup, repo tooling, or workspace skills (`.agents/skills/`) |
| `revert` | Reverting a previous commit (cite the reverted commit hash in the body) |

### 1.2 Subject Line Rules
- **Imperative mood**: Write as a command — `"add strict TypeScript type-checking"`, `"fix broken featured project ID"`, `"remove commented-out legacy code"` (never `"added"`, `"fixes"`, `"removing"`).
- **Length**: Strictly **≤ 72 characters** (aim for **≤ 50–65 characters**).
- **Case & punctuation**: Lowercase first character after `: ` (preserve proper nouns/component names like `Navbar` or `Web3Forms`), and **no trailing period**.
- **Scope (optional)**: Use concise, recognizable scopes matching the repo area — e.g., `contact`, `projects`, `links`, `case-study`, `navbar`, `seo`, `prerender`, `tokens`, `data`, `docs`, `tasks`, `skills`, `build`. Omit scope if the change spans the whole repo cleanly.
- **Breaking changes**: Append `!` before `:` (e.g., `build!: upgrade Tailwind CSS to v4`) and explain migration/impact in a `BREAKING CHANGE:` footer.

### 1.3 Body & Footers Rules
- **When to add a body**: Include a short body (1–3 sentences or 2–4 tight bullets, wrapped at ~72 chars) whenever the commit is non-trivial — focus on **why** the change exists and high-level impact rather than listing every line edited.
- **When to omit a body**: Tiny, completely self-explanatory commits (e.g., `fix(data): point featuredProject.projectId to grabit-marketplace`).
- **Task footers**:
  - `Closes: TAXXX` — when the commit completes a `TAXXX` task (`Status: Done`).
  - `Refs: TAXXX` — when the commit updates, plans, grooms, or partially progresses a `TAXXX` task.
- **Forbidden anti-patterns**:
  - Vague subjects (`update files`, `misc fixes`, `wip`, `changes`).
  - Stuffing multiple unrelated conventional headers into one subject line (split into atomic commits instead).
  - Adding unrequested AI `Co-authored-by:` trailers.

### 1.4 PowerShell 5.1 Safe Commit Invocation
Avoid bash heredocs (`<<EOF`) in Windows PowerShell 5.1. Use separate `-m` flags per paragraph:

```powershell
git commit -m "build(ts): add strict TypeScript type-checking to build pipeline" -m "Install TypeScript with a strict root tsconfig.json and wire tsc --noEmit into npm run build so type regressions fail before deployment." -m "Closes: TA001"
```

---

## 2. Sensitive File & Secret Screening Checklist

Before staging or committing, verify **none** of the following are included:
- [ ] `.env`, `.env.local`, `.env.production`, `.env.*` *(except `.env.example` containing placeholder values only)*.
- [ ] Real API keys, access keys (e.g., real Web3Forms UUID keys), OAuth tokens, private keys (`*.pem`, `*.key`), or passwords in any modified/untracked file.
- [ ] Build outputs or cache artifacts (`dist/`, `dist-ssr/`, `node_modules/`, `*.log`, `repomix-output.xml`).
- [ ] Accidental scratch/temporary files or unintended debug `console.log` statements.

---

## 3. Chat Output Templates

### 3.1 Commit & Push Plan (Presented Before Mutating Git)

```markdown
### Commit & Push Plan

- **Branch / Remote**: `<branch>` → `origin/<branch>` *(note: pushing directly to `main` triggers Vercel production deployment — include only when on `main`)*
- **Docs & Guidelines Freshness**: `Passed (all task/PRD/TDR statuses, debt notes, and guidelines synced)`
- **Verification Gate**: `Passed (typecheck, lint, build)` | `Skipped (docs/skills-only changes)`
- **Excluded / Unstaged**: `None` *(or list remaining unstaged files / flagged sensitive files)*

#### Commit 1
- **Files**: `path/to/file1`, `path/to/file2`
- **Message**:
  ```text
  <type>(<scope>): <imperative summary>

  <optional concise body>

  <optional footer>
  ```

Reply to confirm (or tell me any edits) before I commit and push.
```

### 3.2 Commit & Push Summary (After Push Succeeds)

```markdown
### Commit & Push Summary

- **Branch / Remote**: `<branch>` → `origin/<branch>`
- **Commits Pushed**:
  - `<short-hash>` — `<commit subject>`
- **Verification**: `<CLI results or Skipped (docs/skills-only changes)>`
- **Working Tree**: `Clean` *(or list remaining unstaged/excluded files)*
```
