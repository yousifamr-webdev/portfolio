# TA007: Make `ContactSection` Copy & Intent Chips Persona-Aware

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA001](./TA001-add-strict-typescript-typechecking.md), [TA003](./TA003-centralize-editable-copy-in-portfolio-data.md)
- **Related Docs**: [P003: Dual-View Persona Experience](../../PRDs/P003-dual-view-persona-experience.md), [P005: Frictionless Contact & Lead Capture](../../PRDs/P005-frictionless-contact-and-lead-capture.md), [T003: Static Typed Data Layer & Client State](../../TDRs/T003-static-typed-data-layer-and-client-state.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Adapt `src/components/sections/ContactSection.tsx` and `src/data/portfolioData.ts` to read the active `view` from `usePersona()` and display persona-tailored contact headline, description, message placeholder, pre-filled WhatsApp greeting, inquiry intent chips, and default selected chip for `VIEW_SHOWCASE` (`client` / `curious`) versus `VIEW_TECHNICAL` (`recruiter`).

## Why

`ContactSection` currently greets prospective clients with recruiter-oriented copy (*"Available for full-time backend and full-stack engineering roles..."*) and defaults to `"Full-Time Role"`, contradicting the dual-view experience and alienating non-technical clients (`P003` Observed Drift, `P005` Confirmed Decision #5).

## How

### Approach
1. Add typed persona-specific contact config (`VIEW_SHOWCASE` vs `VIEW_TECHNICAL`) in `src/data/portfolioData.ts`:
   - **`VIEW_SHOWCASE` (`client` / `curious`)**: client-friendly headline, subcopy, message placeholder, pre-filled WhatsApp greeting (`"Hi Yousif, I'd love to discuss a project idea."` — shared with `/links` in `TA012`), intent chips (`"Start a Project"`, `"E-Commerce Store"`, `"Landing Page"`, `"General Inquiry"`), and default chip `"Start a Project"`.
   - **`VIEW_TECHNICAL` (`recruiter`)**: preserve existing headline (`"Let's build something durable."`), subcopy (`"Available for full-time backend and full-stack engineering roles, technical contracting, and scalable product architectures."`), WhatsApp greeting (`"Hi Yousif, I'd like to discuss a project / role."`), intent chips (`"Full-Time Role"`, `"Contract / MVP"`, `"Backend Architecture"`, `"General Inquiry"`), and default chip `"Full-Time Role"`.
2. Read active `view` from `usePersona()` in `src/components/sections/ContactSection.tsx` and render the corresponding copy, WhatsApp link greeting, and intent chips.
3. Reset `selectedIntent` automatically to the active view's default chip whenever the visitor switches personas via the Navbar switcher.
4. Clear the persona-awareness drift notes in `docs/PRDs/P003-dual-view-persona-experience.md` and `docs/PRDs/P005-frictionless-contact-and-lead-capture.md`.

### Likely Affected Files
- `src/data/portfolioData.ts`
- `src/components/sections/ContactSection.tsx`
- `docs/PRDs/P003-dual-view-persona-experience.md`
- `docs/PRDs/P005-frictionless-contact-and-lead-capture.md`

### Guardrails
- Keep the form strictly 3 fields (`Name`, `Email`, `Message`) plus intent chips — do **not** add phone/WhatsApp fields (`P005`).
- Keep `client` and `curious` identical in `VIEW_SHOWCASE` (`P003`).
- Do **not** mix Web3Forms delivery hardening, honeypot spam protection, or error UI changes here — those belong in [TA009](./TA009-harden-contact-form-web3forms-delivery.md).

### Verification
- [x] In `VIEW_SHOWCASE` (`client` / `curious`), `ContactSection` shows client-friendly copy, intent chips (`"Start a Project"` default, `"E-Commerce Store"`, `"Landing Page"`, `"General Inquiry"`), and WhatsApp greeting `"Hi Yousif, I'd love to discuss a project idea."` with zero `"Full-Time Role"` default or backend jargon.
- [x] In `VIEW_TECHNICAL` (`recruiter`), `ContactSection` preserves the existing technical/recruiter headline, subcopy, WhatsApp greeting, and chips with `"Full-Time Role"` as default.
- [x] Switching personas via the Navbar immediately updates `ContactSection` copy and resets `selectedIntent` to the new view's default chip.
- [x] Verified in Dark Mode and Light Mode; `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
