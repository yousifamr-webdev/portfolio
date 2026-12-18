# Project Documentation Index

Welcome to the documentation hub for **Yousif Amr's Personal Portfolio**.  
This directory is the single source of truth for all product decisions, technical decisions, architecture, and design system rules.

> **For AI Agents**: Read [`AGENTS.md`](../AGENTS.md) at the repository root before making any changes.

---

## Directory Structure

```text
docs/
├── README.md                              # This index
├── PRDs/                                  # Product Requirements Documents (PXXX)
│   ├── P001-brand-differentiation-and-visual-identity.md
│   ├── P002-theatrical-intro-and-persona-gate.md
│   ├── P003-dual-view-persona-experience.md
│   ├── P004-projects-showcase-and-interactive-gallery.md
│   ├── P005-frictionless-contact-and-lead-capture.md
│   ├── P006-links-bio-and-promo-reel-page.md
│   ├── P007-case-studies-system.md
│   ├── P008-client-referral-system.md
│   └── P009-arabic-localization-and-rtl-experience.md
├── TDRs/                                  # Technical Decision Records (TXXX)
│   ├── T001-frontend-stack-and-static-prerendering.md
│   ├── T002-styling-and-design-tokens-architecture.md
│   ├── T003-static-typed-data-layer-and-client-state.md
│   ├── T004-contact-form-delivery-web3forms.md
│   └── T005-seo-geo-and-analytics-architecture.md
└── engineering/                           # Architecture, Database, Design System & Tasks
    ├── architecture.md
    ├── database.md
    ├── design-system/
    │   ├── overview.md
    │   ├── tokens.md
    │   └── usage.md
    └── tasks/                             # Engineering Tasks (TAXXX)
        ├── README.md                      # Single one-line task index
        └── TAXXX-*.md                     # Single-problem What/Why/How task specs
```

---

## Product Requirements Documents (PRDs)

Each PRD owns one independent product decision and tracks its unresolved assumptions as **Open Questions**.

| ID | Document | Status | Summary |
| :--- | :--- | :--- | :--- |
| **P001** | [Brand Differentiation & Visual Identity](./PRDs/P001-brand-differentiation-and-visual-identity.md) | `Confirmed` | Anti-"AI slop" positioning, hand-crafted YA branding, approved visual identity, and concise/scannable content philosophy. |
| **P002** | [Theatrical Intro & Persona Gate](./PRDs/P002-theatrical-intro-and-persona-gate.md) | `Confirmed` | Intentional intro overlay trade-off, 1.5s reveal, highlighted zero-pressure "Just curious" default, and subtle "Skip →" to Showcase (`curious`) view. |
| **P003** | [Dual-View Persona Experience](./PRDs/P003-dual-view-persona-experience.md) | `Confirmed` | Full-page persona separation for Recruiters (`VIEW_TECHNICAL`) vs Clients/Curious (`VIEW_SHOWCASE`: Services, Process, curated Projects & WhatsApp-first Contact). |
| **P004** | [Projects Showcase & Interactive Gallery](./PRDs/P004-projects-showcase-and-interactive-gallery.md) | `Confirmed` | Asymmetric Bento grid, interactive lightbox gallery, Recruiter discipline filters/GitHub links, and Client visual-only projects with build-platform badges (`Custom Code`, etc.). |
| **P005** | [Frictionless Contact & Lead Capture](./PRDs/P005-frictionless-contact-and-lead-capture.md) | `Confirmed` | Multi-channel contact (in-site form, copy email, phone, WhatsApp) minimizing friction and social anxiety. |
| **P006** | [Links Bio & Promo Reel Page (`/links`)](./PRDs/P006-links-bio-and-promo-reel-page.md) | `Confirmed` | Mobile-first social bio landing page with looping promo reel, fullscreen player, direct client-view CTA, and contact shortcuts. |
| **P007** | [Case Studies System (`/case-study/:slug`)](./PRDs/P007-case-studies-system.md) | `Confirmed` | Deep-dive hybrid case study system with desktop/mobile TOC; `portfolio` (`TA016`) and `grabit` (`TA017`) case studies authored and prerendered. |
| **P008** | [Client Referral System](./PRDs/P008-client-referral-system.md) | `Confirmed` | Serverless `?ref=` validation (`/api/validate-referral` + env var), 30-day `localStorage` persistence, calm static discount banner, WhatsApp & Web3Forms attribution, and client-view fallback input. |
| **P009** | [Arabic Localization (Egyptian Dialect) & RTL Experience](./PRDs/P009-arabic-localization-and-rtl-experience.md) | `Confirmed` | Natural Egyptian colloquial Arabic across all routes (`/ar/*`), auto system-language detection, `localStorage` persistence, on-demand Arabic webfont, RTL layout, Arabic SEO/GEO, and bidirectional `EN` ↔ `ع` morphing toggle. |

---

## Technical Decision Records (TDRs)

Each TDR records a technical choice in the repository, clearly distinguishing **Confirmed** decisions from **Legacy / AI-Initiated** choices that need review.

| ID | Document | Status | Summary |
| :--- | :--- | :--- | :--- |
| **T001** | [Frontend Stack & Static Prerendering](./TDRs/T001-frontend-stack-and-static-prerendering.md) | `Confirmed` | React 19, Vite 8, React Router, and custom build-time SSR prerendering (`scripts/prerender.mjs`) on Vercel. |
| **T002** | [Styling & Design Tokens Architecture](./TDRs/T002-styling-and-design-tokens-architecture.md) | `Confirmed` | Tailwind CSS v3 (planned v4 upgrade), semantic CSS custom properties (`:root` / `.dark`), `ThemeContext`, and Framer Motion transitions. |
| **T003** | [Static Typed Data Layer & Client State](./TDRs/T003-static-typed-data-layer-and-client-state.md) | `Confirmed` | Static TypeScript data files (`portfolioData.ts`, `caseStudies.ts`, `navigation.ts`), `sessionStorage` persona, `localStorage` theme. |
| **T004** | [Contact Form Delivery (Web3Forms)](./TDRs/T004-contact-form-delivery-web3forms.md) | `Confirmed` | Client-side Web3Forms submission hardened with env var, honeypot, and honest inline error state. |
| **T005** | [SEO, GEO & Analytics Architecture](./TDRs/T005-seo-geo-and-analytics-architecture.md) | `Confirmed` | Build-time generated SEO/GEO (`llms.txt`, `sitemap.xml`, JSON-LD), canonical `yousifamr.com` domain, and `@vercel/analytics`. |

---

## Engineering & Design System

| Document | Purpose |
| :--- | :--- |
| [System Architecture](./engineering/architecture.md) | High-level system diagram, directory layout, routing/shell matrix, build pipeline, and technical debt inventory. |
| [Database & ERD](./engineering/database.md) | Current static-site status + ready-to-use ERD and schema documentation template if a database is added later. |
| [Design System — Overview](./engineering/design-system/overview.md) | Visual philosophy, brand motifs (`YA` monogram, drafting grid, depth separators), and theme model. |
| [Design System — Tokens](./engineering/design-system/tokens.md) | Complete reference of colors, CSS variables, typography, radii, spacing, blur, and motion tokens. |
| [Design System — Usage Guide](./engineering/design-system/usage.md) | Strict component authoring rules, do's/don'ts, accessibility, and responsive conventions. |
| [Engineering Tasks Index](./engineering/tasks/README.md) | Single index of all planned, active, and completed `TAXXX` tasks under `docs/engineering/tasks/`. |
