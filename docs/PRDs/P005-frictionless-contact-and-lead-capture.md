# P005: Frictionless Contact & Lead Capture

- **Status**: `Confirmed`
- **Owner**: Yousif Amr
- **Related Docs**: [P003](./P003-dual-view-persona-experience.md), [P006](./P006-links-bio-and-promo-reel-page.md), [T004](../TDRs/T004-contact-form-delivery-web3forms.md)

---

## 1. Problem & Context

Modern visitors often abandon contact pages due to friction, low attention spans, or social anxiety around initiating a conversation on external apps (opening an email client, adding a phone number, etc.). The portfolio must provide **every convenient contact channel** while allowing visitors to send a message **directly inside the website** with minimal effort, putting the burden of follow-up on the portfolio owner.

---

## 2. Confirmed Decisions

1. **In-Site Contact Form (Zero Context-Switch)**:
   - Visitors can select an inquiry topic chip, enter their Name, Email, and Message, and submit without leaving the site.
   - Upon submission, show an immediate in-place confirmation card (*"Message Dispatched!"*) with an option to send another note.
2. **All Direct Contact Channels Available (Persona-Aware Primary CTA)**:
   - One-click **Copy Email Address** with visual confirmation feedback (`Email Copied!`) — primary (`bg-accent`) button in `VIEW_TECHNICAL` (Recruiter), secondary in `VIEW_SHOWCASE`, and duplicated in the Footer.
   - **WhatsApp** direct chat link (`wa.me/...`) with a pre-filled greeting message — primary (`bg-accent`) button in `VIEW_SHOWCASE` (Client / Curious) and secondary in `VIEW_TECHNICAL`.
   - **Call Directly** (`tel:`) button and clickable phone number.
   - Social profile links in the Footer (GitHub, LinkedIn, Facebook, Instagram, direct `mailto:`).
3. **Clear Logistics & Expectations**:
   - Display response time expectation (`within 24 hours`) and timezone/availability (`Cairo (UTC+2) · Remote worldwide`).
4. **Minimum-Friction 3-Field Form**:
   - Keep the form strictly to 3 fields (`Name`, `Email`, `Message`) plus intent chips — do not add extra fields like phone/WhatsApp that increase form friction.
5. **Persona-Aware Copy & Intent Chips (Cleanup Phase)**:
   - Adapt the contact headline, description, WhatsApp greeting, intent chips, and default selected chip between `VIEW_SHOWCASE` and `VIEW_TECHNICAL`:
     - **`VIEW_SHOWCASE` (`client` / `curious`)**: chips `"Start a Project"` (default), `"E-Commerce Store"`, `"Landing Page"`, `"General Inquiry"`; pre-filled WhatsApp greeting `"Hi Yousif, I'd love to discuss a project idea."` (shared with `/links`).
     - **`VIEW_TECHNICAL` (`recruiter`)**: preserve existing headline (`"Let's build something durable."`), subcopy, WhatsApp greeting, and chips (`"Full-Time Role"` default, `"Contract / MVP"`, `"Backend Architecture"`, `"General Inquiry"`).
6. **Honest Error State (Cleanup Phase)**:
   - Never silently trigger `mailto:` while displaying `"Message Dispatched!"`. On submission failure, show a clear inline error state with Retry and one-click fallback links (Copy Email / WhatsApp / Email Client).
7. **Client Referral Attribution (`P008`)**:
   - When an active referral code exists, automatically attach `referral_code` to Web3Forms submissions and the `mailto:` error-fallback body, and append `Referral code: <CODE>` to the Client-view WhatsApp prefilled greeting.
   - In `VIEW_SHOWCASE` only, when no code is active, provide a collapsed `"Have a referral code?"` toggle (no discount copy) that expands a compact code input; when active, show a compact applied indicator with a `Remove` control. Keep `VIEW_TECHNICAL` free of referral UI.

---

## 3. Current Implementation & Observed Drift

- **Implemented in**: `src/components/sections/ContactSection.tsx`, `src/components/footer/Footer.tsx`.
- **Temporary Pre-Military Override (`TA049`)**: Prior to January 13, 2027 military enlistment, `responseTimeValue` and `successBody` in `src/data/uiCopy.ts` (plus `recruiter.availabilityBadge`, `recruiter.availability`, and `contact.technical.description` in `src/data/portfolioData.ts`) are temporarily set to `"Currently unavailable for new projects — responses may be delayed"` (EN) / `"غير متاح حالياً لمشاريع جديدة — الردود قد تتأخر"` (AR). **Post-military reminder**: restore immediate availability / 24h response expectations across the website, LinkedIn, and GitHub once military service finishes.
- **Observed drift (do not edit yet)**:
  - ~~**Not Persona-Aware**: `ContactSection` always displays recruiter-heavy copy (*"Available for full-time backend and full-stack engineering roles, technical contracting, and scalable product architectures"*) and defaults `selectedIntent` to `"Full-Time Role"` even in `VIEW_SHOWCASE` (`client` / `curious`).~~ — **Resolved by `TA007`**.
  - ~~**Silent `mailto:` Fallback**: If the Web3Forms API fails, `ContactSection` silently opens the user's `mailto:` client AND still displays `"Message Dispatched!"` success UI (which contradicts the zero-context-switch goal if the API fails).~~ — **Resolved by `TA009`** (replaced with an honest inline `role="alert"` error banner offering Retry, Copy Email, WhatsApp, and an opt-in pre-filled Email Client link while preserving entered inputs).
  - ~~**Minor code clutter**: Unused `errorMessage` state and unused `LinkedInIcon` import in `ContactSection.tsx`, plus inline WhatsApp SVG instead of importing `WhatsAppIcon` from `SocialIcons.tsx`.~~ — **Resolved by `TA009`**.

---

## 4. Open Questions

None — all contact and lead-capture decisions are **Confirmed**.
