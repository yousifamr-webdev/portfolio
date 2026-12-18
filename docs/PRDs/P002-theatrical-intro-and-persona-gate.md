# P002: Theatrical Intro & Persona Gate

- **Status**: `Confirmed`
- **Owner**: Yousif Amr
- **Related Docs**: [P003](./P003-dual-view-persona-experience.md), [T002](../TDRs/T002-styling-and-design-tokens-architecture.md), [T003](../TDRs/T003-static-typed-data-layer-and-client-state.md)

---

## 1. Problem & Context

Standard UI/UX heuristics advise against placing an extra gate or splash screen before primary content. However, this portfolio intentionally makes a calculated trade-off: a short, memorable theatrical intro hooks the visitor on first load and introduces the unique persona-tailored experience.

---

## 2. Confirmed Decisions

1. **Intentional UX Trade-Off**:
   - Show a full-screen `IntroOverlay` before revealing the homepage on a fresh session to create a strong first impression and differentiate the portfolio.
2. **Minimize Friction**:
   - Keep the initial reveal animation short (`1500ms` delay before showing the question and buttons).
   - Present three clear choices under `"Who is visiting?"`:
     - `Potential client` → sets `persona = "client"` (`VIEW_SHOWCASE`)
     - `Recruiter` → sets `persona = "recruiter"` (`VIEW_TECHNICAL`)
     - `Just curious` → sets `persona = "curious"` (`VIEW_SHOWCASE`)
3. **Zero-Pressure Highlighted Default ("Just curious")**:
   - Visually highlight `Just curious` as the primary accented pill button so visitors feel zero pressure or hesitation.
   - Validated in informal testing with friends: all chose `Just curious` effortlessly.
4. **Subtle Escape Hatch ("Skip →")**:
   - Place a low-emphasis `Skip →` button in the top-right corner.
   - `Skip →` routes directly to `curious` (`VIEW_SHOWCASE`) so impatient prospective clients or casual visitors land in the client-facing Showcase view rather than the technical resume, while Recruiters explicitly select the `Recruiter` option.
5. **Bypass on Direct Sub-Routes & Referral Links**:
   - Direct navigation to `/links` or `/case-study/:slug` bypasses the intro overlay (`showIntro = !isIntroComplete && !isCaseStudy && !isLinks`).
   - Landing on `/` with a valid `?ref=<CODE>` referral link bypasses the intro overlay and automatically selects `persona = "client"` (`VIEW_SHOWCASE`) per [P008](./P008-client-referral-system.md).
6. **Session-Based Persistence (`sessionStorage`)**:
   - Keep persona persistence in `sessionStorage` so every new browser visit still experiences the signature intro hook, while refreshes within the same session never repeat it.
7. **Uncluttered Reopen UX (No `Close` / `Esc`)**:
   - Do **not** add a `Close` button or `Esc` dismiss when reopening the intro from the Navbar. If a user changes their mind, they can simply click their current view again; adding extra chrome would clutter the visual design.
8. **Reduced Motion Accessibility**:
   - Honor `prefers-reduced-motion` by skipping the 1.5s theatrical delay and revealing the persona choices immediately with minimal fade.

---

## 3. Current Implementation & Observed Drift

- **Implemented in**: `src/components/intro/IntroOverlay.tsx`, `src/context/PersonaContext.tsx`, `src/App.tsx`.
- **Current behavior**:
  - Uses `sessionStorage` (`user_persona` and `has_seen_theatrical_intro`), so the intro plays once per browser tab/session and is skipped on refresh within the same tab.
  - Reopening the intro from the Navbar (`Mode: <Persona>`) skips the 1.5s theatrical delay (`isReopening = true`) and shows choices immediately.
  - Shared-element Framer Motion transition (`layoutId="brand-monogram"`) morphs the `YA` monogram from the intro into the Navbar.
  - Background page is marked `inert={showIntro}` and body scroll is locked while the overlay is open.
  - `Skip →` routes to `curious` (`VIEW_SHOWCASE`) per `TA046`.

---

## 4. Open Questions

None — all intro and persona-gate decisions are **Confirmed**.
