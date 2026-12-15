# TA025: Integrate Referral Attribution & Fallback Input in `ContactSection`

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA023](./TA023-add-referral-state-and-url-capture.md)
- **Related Docs**: [P008](../../PRDs/P008-client-referral-system.md), [P005](../../PRDs/P005-frictionless-contact-and-lead-capture.md), [T004](../../TDRs/T004-contact-form-delivery-web3forms.md), [Design System Usage](../design-system/usage.md)

---

## What

Wire active referral codes into `ContactSection` lead capture (Web3Forms payload, `mailto:` error fallback, and Client-view WhatsApp prefilled message) and add a subtle, collapsed `"Have a referral code?"` fallback input in `VIEW_SHOWCASE` for referred clients who did not arrive via a referral link.

## Why

Referred clients may contact Yousif either via the in-site Web3Forms form or via WhatsApp, or they may type the website address directly and enter a friend's code manually. Per [P008](../../PRDs/P008-client-referral-system.md) and [P005](../../PRDs/P005-frictionless-contact-and-lead-capture.md), attribution must flow reliably into every contact channel without adding form friction for non-referred visitors, advertising discounts publicly, or leaking freelance referral UI into Recruiter view (`VIEW_TECHNICAL`).

## How

### Approach
1. Consume `useReferral()` inside `src/components/sections/ContactSection.tsx`.
2. **WhatsApp URL**:
   - In `VIEW_SHOWCASE` (`contactKey === "showcase"`), build `whatsappUrl` using `appendReferralToWhatsApp(activeContact.whatsappGreeting, referralCode)`.
   - In `VIEW_TECHNICAL` (`contactKey === "technical"`), keep the standard recruiter WhatsApp greeting without any referral suffix.
3. **Web3Forms & `mailto:` Fallback**:
   - Include `<input type="hidden" name="referral_code" value={referralCode} />` (or append `formData.append("referral_code", referralCode)`) whenever `referralCode` is active and `contactKey === "showcase"`.
   - In `buildMailtoUrl(formData)`, append `\nReferral code: ${referralCode}` to the email body when a referral code is present so attribution survives Web3Forms delivery failures.
4. **Client-View-Only Fallback Input (`contactKey === "showcase"` only)**:
   - **When `referralCode` is null**: Render a subtle, collapsed text button (`"Have a referral code?"` — strictly no mention of a discount). Clicking toggles a compact inline input + `"Apply"` button (plus inline validation feedback if the entered code fails `sanitizeReferralCode`). Submitting a valid code calls `applyReferralCode(input)`, which saves it to `localStorage`, reveals the top announcement bar, attaches the hidden field, and updates the WhatsApp link immediately.
   - **When `referralCode` is active**: Render a compact applied confirmation row inside the form (e.g., `Referral code <CODE> applied`) with a subtle `"Remove"` button calling `clearReferralCode()`.
   - Render neither the toggle nor the applied row when `contactKey === "technical"` (Recruiter view).

### Likely Affected Files
- `src/components/sections/ContactSection.tsx`

### Guardrails
- Keep the default form to the 3 core fields (`Name`, `Email`, `Message`) plus intent chips — the fallback referral input stays collapsed until clicked (`P005`).
- Never mention `"10% off"` or `"discount"` on the collapsed `"Have a referral code?"` trigger (`P008`).
- Never show referral UI or attach referral codes in `VIEW_TECHNICAL` (Recruiter view) (`P003`, `P008`).
- Preserve existing Web3Forms `botcheck` honeypot and honest `role="alert"` inline error state (`T004`).

### Verification
- [x] With an active referral code (`AHMED10`) in Client view, the Contact section WhatsApp `href` includes `Referral code: AHMED10`, the form displays the compact applied indicator with `Remove`, and submitting includes `referral_code=AHMED10` in the Web3Forms payload (and in the `mailto:` fallback link when delivery fails).
- [x] Without a referral code in Client view, only the subtle `"Have a referral code?"` trigger appears (zero discount text); expanding and applying `KENZY10` saves it, activates the top announcement bar, and updates the WhatsApp link immediately. *(Verified with `KENZY10` prior to `TA026` and `AHMED10` after `TA026`.)*
- [x] Clicking `Remove` clears the code from `localStorage`, hides the top banner, and restores the clean WhatsApp link.
- [x] In Recruiter view (`VIEW_TECHNICAL`), no referral toggle, applied indicator, or WhatsApp referral suffix appears.
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
