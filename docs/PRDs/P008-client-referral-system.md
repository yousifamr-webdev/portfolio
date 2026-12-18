# P008: Client Referral System

- **Status**: `Confirmed`
- **Owner**: Yousif Amr
- **Related Docs**: [P001](./P001-brand-differentiation-and-visual-identity.md), [P002](./P002-theatrical-intro-and-persona-gate.md), [P003](./P003-dual-view-persona-experience.md), [P005](./P005-frictionless-contact-and-lead-capture.md), [P006](./P006-links-bio-and-promo-reel-page.md), [T003](../TDRs/T003-static-typed-data-layer-and-client-state.md), [T004](../TDRs/T004-contact-form-delivery-web3forms.md)

---

## 1. Problem & Context

As a freelance web developer launching client acquisition through word-of-mouth referrals, friends and VIP referrers need unique shareable links that give referred clients a clear, understated perk while attributing the lead back to the referrer—without introducing a database, leaking private codes (`VIP20` or friend names) in client-side DevTools, or adding noisy promotional clutter on public pages.

Referrals and payouts (referrer commission of **10%** of the amount actually paid on the first 2 paid referrals, rising to **15%** from the 3rd paid referral onward; no fixed minimum payout; no pre-registration required; no bundled freebies; paid once after full client payment clears) are tracked manually by the owner.

---

## 2. Confirmed Decisions

1. **Client Offer & Understated Framing**:
   - Standard friend referral codes give **10% off** the client's first project; high-profile VIP referrals (`VIP20`) give **20% off** (no bundled "freebie" like basic SEO, keeping the positioning confident and credible for high-value clients).
   - **Never visible publicly**: Visitors without an active referral code—and visitors in `VIEW_TECHNICAL` (Recruiter view)—must never see any discount copy or referral banner.
2. **Code Format, Server-Side Validation & Generic Banner (`TA044`)**:
   - Codes follow a readable name/tier + discount convention (e.g., friend codes at 10%, and `VIP20` at 20% for high-profile VIP referrals).
   - Valid codes and their discount percentages are stored **server-side** in a Vercel Environment Variable (never prefixed with `VITE_` and never bundled into client JavaScript) and validated via a stateless Vercel Serverless Function (`/api/validate-referral`). Input is trimmed and uppercased before matching; unknown or arbitrary codes (e.g., `?ref=lmao`) are silently ignored on URL load and rejected with an inline error in the manual contact-form fallback.
   - No database or friend-name map: valid codes render a generic confirmation banner (`Referral applied (<CODE>) · <X>% off your first project`) and `/links` pill (`<X>% off applied · <CODE>`), while WhatsApp & Web3Forms keep attribution clean as `Referral code: <CODE>`.
3. **Global URL Capture, Clean URL & 30-Day Persistence**:
   - `?ref=<CODE>` is captured on any route, supporting both `yousifamr.com/?ref=<CODE>` and `yousifamr.com/links?ref=<CODE>`.
   - Once captured, `?ref=` is stripped from the browser URL bar (preserving any other query params/hash).
   - The active code is persisted in `localStorage` (`portfolio-referral`) with a **30-day expiry** so visitors who open a link on mobile and return later keep their referral.
4. **Landing & Persona Gate Behavior**:
   - Landing on `/?ref=<CODE>` skips `IntroOverlay` and automatically sets `persona = "client"` (`VIEW_SHOWCASE`) so referred leads go straight to the client experience.
   - Landing on `/links?ref=<CODE>` displays a subtle referral pill on `/links` (e.g., `10% off applied · CODE`), appends the code to the `/links` WhatsApp prefilled message, and carries the code into `/` when tapping `See my work`.
5. **Calm Static Dismissible Announcement Bar (`TA045`, supersedes `TA027` marquee)**:
   - Displayed in `SiteShell` directly beneath `Navbar` (sharing one sticky top container) only when a referral code is active, not dismissed for the current session, not on `/links`, and active view is `VIEW_SHOWCASE` (hidden in `VIEW_TECHNICAL`).
   - Uses semantic design tokens (Dark & Light mode native) as a **calm, single-line static centered bar** (replacing the continuously scrolling marquee from `TA027` so the discount feels refined and high-trust rather than promotional).
   - Shows compact `Claim` + `×` controls on desktop; on mobile, keeps the row clean and tappable to jump to `#contact` with `×` pinned on the end edge (dismissing hides the bar for the current session without clearing the stored code).
6. **Lead Capture & Fallback Input (`ContactSection`)**:
   - **Contact form (Web3Forms + `mailto:` fallback)**: Automatically attaches `referral_code` when active.
   - **WhatsApp links**: Appends `Referral code: <CODE>` to the client WhatsApp prefilled greeting in both `ContactSection` and `/links`.
   - **Fallback input (Client/Showcase view only)**: When no code is active, show a subtle collapsed trigger (`"Have a referral code?"` — no mention of a discount). Expanding and applying a code saves it to `localStorage`, reveals the top banner, attaches it to the form, and updates WhatsApp links immediately. When a code is already active, show a compact applied indicator with a `Remove` option.
7. **Out of Scope**:
   - No database, admin dashboard, or server-side payout ledger; only a stateless Vercel Serverless Function (`/api/validate-referral`) backed by a server-only environment variable is used for code validation. Attribution and payouts remain verified manually by the owner.

---

## 3. Current Implementation & Observed Drift

- **Implemented in**: `api/validate-referral.ts`, `vercel.json`, `src/utils/referral.ts`, `src/context/ReferralContext.tsx`, `src/components/ui/ReferralBanner.tsx`, `src/App.tsx`, `src/components/navigation/Navbar.tsx`, `src/index.css`, `src/pages/LinksPage.tsx`, `src/components/sections/ContactSection.tsx` (completed via [TA023](../engineering/tasks/TA023-add-referral-state-and-url-capture.md), [TA024](../engineering/tasks/TA024-add-referral-banner-and-links-pill.md), [TA025](../engineering/tasks/TA025-integrate-referral-into-contact-form-and-whatsapp.md), [TA026](../engineering/tasks/TA026-add-referral-code-allowlist.md), [TA027](../engineering/tasks/TA027-redesign-referral-banner-sticky-marquee.md), [TA030](../engineering/tasks/TA030-fix-links-referral-first-click-navigation.md), [TA031](../engineering/tasks/TA031-support-per-code-referral-discounts-and-vip20.md), [TA044](../engineering/tasks/TA044-hide-referral-codes-via-vercel-serverless-validation.md), and [TA045](../engineering/tasks/TA045-convert-referral-banner-from-marquee-to-static-bar.md)).
- **SEO & GEO/AIO Exclusion Verified**: Prerendered HTML (`dist/index.html`, `dist/links/index.html`) and `dist/llms.txt` contain zero referral or discount copy, and zero referral codes or `REFERRAL_CODES_JSON` secrets ship in `dist/`.
- **Observed drift**: None — `TA044` (serverless validation) and `TA045` (calm static `ReferralBanner`) are both implemented and verified.

---

## 4. Open Questions

None — all client referral system decisions are **Confirmed**.
