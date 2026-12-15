# TA024: Add Referral Top Announcement Bar & `/links` Referral Pill

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA023](./TA023-add-referral-state-and-url-capture.md)
- **Related Docs**: [P008](../../PRDs/P008-client-referral-system.md), [P001](../../PRDs/P001-brand-differentiation-and-visual-identity.md), [P003](../../PRDs/P003-dual-view-persona-experience.md), [P006](../../PRDs/P006-links-bio-and-promo-reel-page.md), [Design System Tokens](../design-system/tokens.md), [Design System Usage](../design-system/usage.md)

---

## What

Display understated referral offer confirmation UI exclusively to referred visitors:
1. A slim, dismissible top announcement bar (`src/components/ui/ReferralBanner.tsx`) shown in `SiteShell` only when a referral code is active, not dismissed for the current session, not on `/links`, and the active view is `VIEW_SHOWCASE`.
2. A subtle referral pill above the primary CTA on `/links` (`src/pages/LinksPage.tsx`) when a referral code is active, plus appending `Referral code: <CODE>` to the `/links` WhatsApp prefilled link.

## Why

Referred leads need immediate, calm confirmation that their friend's referral (`10% off`) is active—whether they land on `/` or `/links`—while non-referred public visitors and recruiters (`VIEW_TECHNICAL`) never see discount copy or promotional chrome ([P008](../../PRDs/P008-client-referral-system.md), [P001](../../PRDs/P001-brand-differentiation-and-visual-identity.md)).

## How

### Approach
1. Create `src/components/ui/ReferralBanner.tsx`:
   - Consume `useReferral()` and `usePersona()`.
   - Render `null` unless `referralCode !== null && !isBannerDismissed && view === "VIEW_SHOWCASE"`.
   - Style as a slim, architectural top bar using semantic design tokens (`bg-surface/95`, `border-b border-border/80`, `text-text-base`, `text-accent`, `sm:backdrop-blur-md`) so it looks native in both Dark Mode and Light Mode (zero hardcoded hex colors, no light-mode glows).
   - Display concise, understated copy: `Friend referral applied (<CODE>) · 10% off your first project`, a subtle `Claim` button/link that scrolls smoothly to `#contact` (using `scrollToElement("#contact")` on `/` or navigating to `/` with `{ state: { scrollTo: "#contact" } }` from `/case-study/:slug`), and an accessible dismiss `×` button (`aria-label="Dismiss referral banner"`) calling `dismissBanner()`.
2. Mount `ReferralBanner` cleanly in `SiteShell` (`src/App.tsx`) alongside `Navbar` (hidden on `/links` and while `IntroOverlay` is open), verifying that sticky navbar positioning and mobile layout stay cleanly aligned with zero overlap.
3. Update `src/pages/LinksPage.tsx`:
   - Consume `useReferral()`.
   - Update `whatsappUrl` to use `appendReferralToWhatsApp(portfolioData.contact.showcase.whatsappGreeting, referralCode)`.
   - When `referralCode` is active, render a subtle, centered pill above the `"See my work"` primary CTA (`10% off applied · <CODE>`) using `/links`'s Always-Dark semantic tokens (`border-accent/40 bg-surface/80 text-text-base`, `text-accent`).

### Likely Affected Files
- `src/components/ui/ReferralBanner.tsx` *(new)*
- `src/App.tsx`
- `src/pages/LinksPage.tsx`

### Guardrails
- Never render any discount text or banner when `referralCode === null` or when `view === "VIEW_TECHNICAL"` (Recruiter view) (`P008`).
- Use semantic design tokens only — zero hardcoded hex colors and dark-mode-only glows (`T002`, `design-system/usage.md`).
- Keep the banner slim and understated; no loud gradients or generic promo tropes (`P001`).
- Dismissing the banner hides it for the current session only — it must not clear the saved referral code from `localStorage`.

### Verification
- [x] Visiting `/` without a referral code shows zero referral UI.
- [x] Visiting `/?ref=AHMED10` displays the slim top banner in both Dark Mode and Light Mode; clicking `Claim` scrolls smoothly to `#contact`; clicking `×` hides the banner without clearing `localStorage`.
- [x] Switching to Recruiter view (`VIEW_TECHNICAL`) hides the referral banner; switching back to Client/Curious (`VIEW_SHOWCASE`) restores it (unless dismissed).
- [x] Visiting `/links?ref=KENZY10` displays the subtle referral pill above `See my work`, updates the WhatsApp `href` to include `Referral code: KENZY10`, and tapping `See my work` carries the referral to `/` with the top banner visible. *(Verified with `SARA10` prior to `TA026` and `AHMED10` at mobile 390px after `TA026`.)*
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
