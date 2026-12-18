# P003: Dual-View Persona Experience

- **Status**: `Confirmed`
- **Owner**: Yousif Amr
- **Related Docs**: [P002](./P002-theatrical-intro-and-persona-gate.md), [P005](./P005-frictionless-contact-and-lead-capture.md), [T003](../TDRs/T003-static-typed-data-layer-and-client-state.md)

---

## 1. Problem & Context

Visitors come to a developer's portfolio with fundamentally different goals and technical literacy:
- **Recruiters / Engineering Managers** want technical proof, stack clarity, role readiness, and a fast resume download.
- **Potential Clients / Curious Visitors** want trust, business outcomes, and plain-language reassurance — technical jargon alienates them.

Offering a dual-view experience is a signature differentiator that gives each audience a tailored entry point while keeping both heroes short so visitors immediately reach the projects.

---

## 2. Confirmed Decisions

1. **Three Personas Mapped to Two Views**:
   - `recruiter` → `VIEW_TECHNICAL`
   - `client` and `curious` → `VIEW_SHOWCASE`
2. **Distinct Tone & Language**:
   - **Recruiter View (`VIEW_TECHNICAL`)**: Technical profile framing, resume download primary CTA, location/timezone/availability logistics, core stack dossier card.
   - **Client / Curious View (`VIEW_SHOWCASE`)**: Non-technical, outcome-focused value proposition (*"Your Website Should Work As Hard As You Do."*), trust highlights, portrait + featured delivery card.
3. **Short, High-Signal Heroes**:
   - Both heroes must remain concise so visitors immediately transition into viewing projects.
4. **Navbar Persona Switcher**:
   - Visitors can see their active mode (`Recruiter`, `Client`, `Curious`) and switch views at any time from the Navbar (desktop pill and mobile drawer). When `persona === null` on direct sub-route visits, display the neutral fallback label `"Switch View"`.
5. **Full-Page Persona Separation (Updated)**:
   - `ContactSection` adapts headline/subcopy, WhatsApp vs Copy Email primary CTA, intent chips, and default selection between `VIEW_SHOWCASE` and `VIEW_TECHNICAL`.
   - `ProjectsSection` adapts project visibility, card metadata, action links, and filters between `VIEW_SHOWCASE` (client-friendly build-platform badges, visual client projects only, no GitHub/raw stack pills) and `VIEW_TECHNICAL` (all projects including backend-only and `Personal Portfolio`, technical stack pills, `All / Full-Stack / Backend / Frontend` filters, and GitHub source links) per [P004](./P004-projects-showcase-and-interactive-gallery.md).
   - Scope `ExperienceTimeline` and `TechStackBento` strictly to `VIEW_TECHNICAL` (Recruiter view). In `VIEW_SHOWCASE` (Client / Curious view), replace them with a concise, price-free 6-service **Services** (`#services`) grid in both EN and AR (with per-card quote CTAs that smooth-scroll to `#contact` and pre-select the matching intent — keeping pricing off public cards to protect international, Gulf, and high-budget client negotiations) and a 4-step **How We Work** (`#process`) section weaving in fixed scope, 2 revision rounds, live preview, full client ownership, 30-day bug support, and a subtle milestone/add-ons footnote (updating `showcaseLinks` in `src/data/navigation.ts` to match).
   - Keep `client` and `curious` identical in `VIEW_SHOWCASE` (differing only in the Navbar active mode label).
6. **No URL Query-Param View Overrides**:
   - Do **not** add `?view=recruiter|client` query parameters; visitors should experience the portfolio through the standard Intro flow (or via `/links` for social media client traffic).

---

## 3. Current Implementation & Observed Drift

- **Implemented in**: `src/context/PersonaContext.tsx`, `src/pages/PortfolioHome.tsx`, `src/components/hero/ClientHero.tsx`, `src/components/hero/RecruiterHero.tsx`, `src/components/sections/ProjectsSection.tsx`, `src/components/sections/ClientServicesSection.tsx`, `src/components/sections/ClientProcessSection.tsx`, `src/components/sections/ContactSection.tsx`, `src/data/navigation.ts`.
- **Observed drift (do not edit yet)**:
  - ~~`portfolioData.ts` defines `showcase.title` and `showcase.description` with technical language (*"Architecting Scalable Backend Systems..."*), which `ClientHero.tsx` ignores in favor of hardcoded client-friendly copy.~~ — **Resolved by `TA003`**.
  - ~~`portfolioData.ts` defines `recruiter.metrics[]`, which is currently unused in `RecruiterHero.tsx`.~~ — **Resolved by `TA003`**.
  - ~~`ProjectsSection.tsx` ignores persona view for project descriptions.~~ — **Resolved by `TA006`**: `Project.technicalImpact` is now supported in `VIEW_TECHNICAL` with automatic fallback to `project.impact` when omitted, while keeping the section eyebrow and heading shared.
  - ~~`ContactSection.tsx` currently uses recruiter-oriented copy and defaults to `"Full-Time Role"` regardless of persona.~~ — **Resolved by `TA007`**.
  - When `persona === null` (e.g., SSR/prerender or direct load before selection), `PortfolioHome` defaults to `<RecruiterHero />` because `view !== "VIEW_SHOWCASE"`.
  - ~~`ProjectsSection` shows all projects, dev filters, raw stack pills, and GitHub links in `VIEW_SHOWCASE`.~~ — **Resolved by `TA047`**.
  - ~~`ExperienceTimeline` and `TechStackBento` are still rendered in `VIEW_SHOWCASE`, and client **Services** and **How We Work** sections do not exist yet.~~ — **Resolved by `TA048`**.

---

## 4. Open Questions

None — all dual-view persona decisions are **Confirmed**.
