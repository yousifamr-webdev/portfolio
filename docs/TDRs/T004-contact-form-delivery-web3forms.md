# T004: Contact Form Delivery (Web3Forms)

- **Status**: `Confirmed`
- **Owner**: Yousif Amr
- **Related Docs**: [P005](../PRDs/P005-frictionless-contact-and-lead-capture.md), [System Architecture](../engineering/architecture.md)

---

## 1. Context & Origin

The contact form submission mechanism in `src/components/sections/ContactSection.tsx` was chosen and implemented by AI during earlier development. It is recorded here as a **Legacy / AI-Initiated Decision** so we can evaluate whether to keep and harden Web3Forms or replace it with a different delivery mechanism.

---

## 2. Current Implementation

- **Endpoint**: `POST https://api.web3forms.com/submit` directly from the browser using `FormData`.
- **Payload**: `name`, `email`, `message`, `topic` (selected intent chip), and `access_key`.
- **Credential Handling**: `access_key` (`052945b6-0721-41f4-a6b9-7b5668b2b47c`) is hardcoded directly in `src/components/sections/ContactSection.tsx`. (Note: Web3Forms access keys are designed to be public client-side identifiers, though hardcoding reduces configurability across environments.)
- **Fallback Behavior**: On non-success API response or network exception, calls `triggerMailtoFallback(formData)` (which navigates `window.location.href` to a `mailto:` URL) and still sets `status = "success"`.
- **Spam Protection**: None configured (no honeypot field, no rate limiting, no server-side validation).

---

## 3. Observed Risks & Technical Debt

1. **No Spam Protection**: Public Web3Forms endpoints without a `botcheck` honeypot or Turnstile/reCAPTCHA can attract automated spam submissions.
2. **Misleading Error Handling**: Falling back to `mailto:` while displaying `"Message Dispatched!"` can mislead users who don't have a desktop email client configured.
3. **Hardcoded Key**: Moving the key to `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY` (if Web3Forms is kept) separates config from source code.

---

## 4. Confirmed Decisions

1. **Retain Web3Forms for Zero-Backend Simplicity**:
   - Continue using Web3Forms (`https://api.web3forms.com/submit`) so the portfolio remains 100% static with zero backend maintenance.
2. **Hardening & Configuration (Cleanup Phase)**:
   - Move the hardcoded `access_key` to `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY`.
   - Add a zero-friction hidden honeypot field (`botcheck`) for spam protection without introducing a CAPTCHA (`P005`).
   - Replace the silent `mailto:` fallback + fake `"Message Dispatched!"` success screen with an honest inline error state offering Retry and one-click fallback links (Copy Email / WhatsApp / Email Client).

---

## 5. Open Questions

None — all contact delivery decisions are **Confirmed**.
