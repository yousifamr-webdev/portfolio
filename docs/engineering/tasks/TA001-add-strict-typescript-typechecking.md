# TA001: Add Strict TypeScript Type-Checking to the Build Pipeline

- **Status**: `Ready`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: None
- **Related Docs**: [T001: Frontend Stack & Static Prerendering](../../TDRs/T001-frontend-stack-and-static-prerendering.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Install `typescript`, add a strict root `tsconfig.json`, add a `typecheck` script (`tsc --noEmit`), wire type-checking into `npm run build`, and fix any latent TypeScript errors uncovered in `src/`.

## Why

The codebase is written in `.ts` and `.tsx` with `@types/react` and `@typescript-eslint/parser`, but Vite transpiles TypeScript without checking types (`T001` Observed Gap #1). Adding strict compile-time checking prevents broken props, invalid data references, and type regressions from shipping silently to production (`T001` Confirmed Decision #2).

## How

### Approach
1. Install `typescript` as a `devDependency` in `package.json`.
2. Create a strict root `tsconfig.json` targeting modern ES modules and React JSX (`jsx: "react-jsx"`, `moduleResolution: "bundler"`, `noEmit: true`, `strict: true`, Vite client types for `import.meta.env`) scoped cleanly to `src/`.
3. Add `"typecheck": "tsc --noEmit"` to `package.json` scripts and prepend it to `npm run build` before the client Vite build, SSR Vite build, and static prerendering.
4. Run `npm run typecheck` and resolve any genuine strict type errors in `src/` with minimal, surgical fixes.
5. Update technical debt notes in `docs/TDRs/T001-frontend-stack-and-static-prerendering.md` and `docs/engineering/architecture.md` once complete.

### Likely Affected Files
- `package.json`
- `package-lock.json`
- `tsconfig.json` *(new)*
- Any files in `src/` with latent strict TypeScript errors
- `docs/TDRs/T001-frontend-stack-and-static-prerendering.md`
- `docs/engineering/architecture.md`

### Guardrails
- Do **not** migrate frameworks or replace Vite, React Router, or custom build-time prerendering (`T001`).
- Do **not** introduce an automated test runner in this task (`T001`).
- Do **not** bundle unrelated copy, styling, or data schema refactors beyond what is strictly needed for `tsc --noEmit` to pass.

### Verification
- [ ] `tsconfig.json` exists at the repository root with `"strict": true` and `"noEmit": true`.
- [ ] `npm run typecheck` exits with code `0`.
- [ ] `npm run lint` exits with zero errors.
- [ ] `npm run build` runs type-checking, client build, SSR build, and static prerendering with zero errors.
- [ ] Introducing a temporary intentional type error in `src/` causes both `npm run typecheck` and `npm run build` to fail.
