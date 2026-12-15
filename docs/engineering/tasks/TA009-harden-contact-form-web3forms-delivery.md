# TA009: Harden Contact Form Delivery, Spam Protection & Error UI

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA001](./TA001-add-strict-typescript-typechecking.md), [TA007](./TA007-persona-aware-contact-section.md)
- **Related Docs**: [P005: Frictionless Contact & Lead Capture](../../PRDs/P005-frictionless-contact-and-lead-capture.md), [T004: Contact Form Delivery (Web3Forms)](../../TDRs/T004-contact-form-delivery-web3forms.md), [System Architecture](../architecture.md), [Design System Usage](../design-system/usage.md), [Database](../database.md)

---

## What

Move the hardcoded Web3Forms `access_key` in `src/components/sections/ContactSection.tsx` to `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY` (documented in a new root `.env.example`), add a hidden zero-friction `botcheck` honeypot input, replace the silent `mailto:` fallback + false `"Message Dispatched!"` confirmation with an honest inline error state, and clean up dead imports/SVG duplication inside `ContactSection.tsx`.

## Why

Hardcoding the Web3Forms key in source hurts environment configurability, omitting a honeypot exposes the public endpoint to spam bots, and silently redirecting to `mailto:` while showing `"Message Dispatched!"` misleads visitors when API submission fails (`P005` Confirmed Decision #6, `T004` Confirmed Decisions #1–#2).

## How

### Approach
1. Replace the hardcoded Web3Forms `access_key` with `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY`; if missing or empty at runtime, transition cleanly into the inline error state instead of submitting an invalid request.
2. Add a root `.env.example` documenting `VITE_WEB3FORMS_ACCESS_KEY` (and `VITE_SITE_URL` from `T005`).
3. Add Web3Forms' standard hidden honeypot checkbox (`<input type="checkbox" name="botcheck" ... />`, visually hidden with `tabIndex={-1}` and `aria-hidden="true"`).
4. Remove automatic `triggerMailtoFallback` redirection on failure and stop setting `status = "success"` on non-OK / `{ success: false }` responses or network errors.
5. Render an accessible (`role="alert"`) inline error banner using `status === "error"` and `errorMessage` that preserves all entered form values and provides:
   - A **Retry** button.
   - Explicit one-click fallback links: **Copy Email**, **WhatsApp**, and an opt-in **Open Email Client** (`mailto:`) link pre-filled with the visitor's topic and message.
6. Remove the unused `LinkedInIcon` import and replace the inline WhatsApp `<svg>` with `WhatsAppIcon` from `src/components/ui/SocialIcons.tsx`.
7. Update resolved drift notes in `docs/PRDs/P005-frictionless-contact-and-lead-capture.md`, `docs/TDRs/T004-contact-form-delivery-web3forms.md`, and `docs/engineering/architecture.md`.

### Likely Affected Files
- `src/components/sections/ContactSection.tsx`
- `.env.example` *(new)*
- `docs/PRDs/P005-frictionless-contact-and-lead-capture.md`
- `docs/TDRs/T004-contact-form-delivery-web3forms.md`
- `docs/engineering/architecture.md`

### Guardrails
- Do **not** replace Web3Forms with a custom backend API or database (`T004`, `database.md`).
- Do **not** add CAPTCHA widgets or extra user-facing fields (`P005`).
- Do **not** automatically redirect the browser to `mailto:` on submission failure (`P005`, `T004`).
- Remember to configure `VITE_WEB3FORMS_ACCESS_KEY` in Vercel Production + Preview environment variables before deploying.

### Verification
- [x] No hardcoded Web3Forms access key exists in `src/`; submission reads `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY`.
- [x] Hidden `botcheck` honeypot exists in the form markup and is excluded from keyboard tab order and screen readers.
- [x] Successful Web3Forms submission clears inputs and shows `"Message Dispatched!"`. *(Confirmed by owner.)*
- [x] Simulated network/API failure (or missing env key) shows the inline `role="alert"` error banner without opening `mailto:` or showing `"Message Dispatched!"`, keeps user inputs intact, and offers Retry + Copy Email + WhatsApp + manual Email Client links.
- [x] `ContactSection.tsx` uses shared `WhatsAppIcon` with zero unused imports or dead state.
- [x] Verified in Dark Mode and Light Mode; `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
