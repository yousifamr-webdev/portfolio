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
- **Payload**: `name`, `email`, `message`, `topic` (selected intent chip), `botcheck` (hidden honeypot checkbox), and `access_key`.
- **Credential Handling**: `access_key` is read from `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY` (documented in root `.env.example`, configured in Vercel Production + Preview env vars). If missing/empty at runtime, submission transitions cleanly into the inline error state without firing an invalid request.
- **Error & Fallback Behavior**: On missing key, non-OK HTTP status, `{ success: false }`, or network error, keeps all form inputs intact and renders an accessible `role="alert"` inline error banner offering **Retry**, **Copy Email**, **WhatsApp**, and an opt-in pre-filled **Open Email Client** (`mailto:`) link — never silently redirecting or faking `"Message Dispatched!"`.
- **Spam Protection**: Hidden zero-friction Web3Forms `botcheck` checkbox (`tabIndex={-1}`, `aria-hidden="true"`, visually hidden).

---

## 3. Observed Risks & Technical Debt

1. ~~**No Spam Protection**~~ — **Resolved by `TA009`**: Added hidden Web3Forms `botcheck` honeypot checkbox.
2. ~~**Misleading Error Handling**~~ — **Resolved by `TA009`**: Replaced silent `mailto:` redirect + fake success screen with an honest `role="alert"` inline error banner.
3. ~~**Hardcoded Key**~~ — **Resolved by `TA009`**: Moved `access_key` to `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY` and documented it in `.env.example`.

---

## 4. Confirmed Decisions

1. **Retain Web3Forms for Zero-Backend Simplicity**:
   - Continue using Web3Forms (`https://api.web3forms.com/submit`) so the portfolio remains 100% static with zero backend maintenance.
2. **Hardening & Configuration (Cleanup Phase)**:
   - Move the hardcoded `access_key` to `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY`.
   - Add a zero-friction hidden honeypot field (`botcheck`) for spam protection without introducing a CAPTCHA (`P005`).
   - Replace the silent `mailto:` fallback + fake `"Message Dispatched!"` success screen with an honest inline error state offering Retry and one-click fallback links (Copy Email / WhatsApp / Email Client).
3. **Optional Referral Code Payload (`P008`)**:
   - When a client referral code is active in `ReferralContext`, include `referral_code` in the Web3Forms `FormData` payload and append it to the `mailto:` error-fallback body so attribution is preserved across both delivery paths.

---

## 5. Open Questions

None — all contact delivery decisions are **Confirmed**.
