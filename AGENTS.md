# AI Agent Governance & Working Rules

> **Mandatory Entry Point**: Every AI agent or contributor working in this repository MUST read this file and the relevant documents under `docs/` before proposing plans, answering architectural questions, or modifying any code.

---

## 1. Core Principles

1. **Never Assume — Ask or Record Open Questions**
   - Do not invent product intent, user preferences, copy tone, or technical rationale.
   - If a requirement or reason is not explicitly documented in `docs/PRDs/` or `docs/TDRs/`, either ask the owner directly or record it under **Open Questions** in the relevant document before proceeding.
2. **Documentation Is the Source of Truth**
   - Product decisions live in `docs/PRDs/PXXX-*.md`.
   - Technical decisions live in `docs/TDRs/TXXX-*.md`.
   - Architecture, database (future), and visual standards live in `docs/engineering/`.
   - **Never rely on `src/data/caseStudies.ts` (specifically the `portfolio` case study) as a source of truth** — it is known to be outdated until rewritten under `P007`.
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
- **Single Source of Truth (`T003`, `T005`)**: Portfolio projects, identity, skills, and experience belong in `src/data/portfolioData.ts`. Do not duplicate or diverge metadata across `index.html`, `public/llms.txt`, or components without keeping them synchronized.

---

## 4. Document Numbering & Status Conventions

- **PRDs (`docs/PRDs/`)**: `P001`, `P002`, `P003`, ... (one independent product decision per file).
- **TDRs (`docs/TDRs/`)**: `T001`, `T002`, `T003`, ... (one independent technical decision per file).
- **Allowed Statuses**:
  - `Draft` — Initial capture; key decisions still pending.
  - `Active (With Open Questions)` — Core decision confirmed; secondary details pending owner input.
  - `Confirmed` — Fully decided and locked.
  - `Legacy / AI-Initiated (Under Review)` — Exists in the codebase from earlier AI-assisted work; rationale unconfirmed and subject to review.
  - `Deprecated` — Replaced or retired.

---

## 5. Verification Expectations (When Editing Code)

When code changes are authorized:
- Run `npm run lint` and `npm run build` (which includes client build, SSR bundle, and static prerendering) to verify zero regressions.
- Never silently delete or alter routes (`/`, `/links`, `/case-study/:slug`) without checking `scripts/prerender.mjs`, `public/sitemap.xml`, and `src/utils/seo.ts`.
