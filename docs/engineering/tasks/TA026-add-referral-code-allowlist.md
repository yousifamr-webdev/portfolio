# TA026: Add Static Referral Code Allowlist (`src/data/referrals.ts`)

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA023](./TA023-add-referral-state-and-url-capture.md)
- **Related Docs**: [P008](../../PRDs/P008-client-referral-system.md), [T003](../../TDRs/T003-static-typed-data-layer-and-client-state.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Introduce a plain static allowlist module (`src/data/referrals.ts`, seeded with `"AHMED10"`) and enforce allowlist membership in `src/utils/referral.ts` so arbitrary/unknown `?ref=` values (such as `?ref=lmao`) are silently ignored on URL load, cleared if stale in `localStorage`, and rejected with a clear inline message in `ContactSection`'s manual referral input.

## Why

Without an allowlist, any visitor typing `?ref=lmao` into the URL bar or contact form would trigger the `10% off` referral banner. Adding a lightweight static allowlist in `src/data/referrals.ts` prevents bogus codes from activating the referral UI while keeping the site 100% static with no backend or database ([P008](../../PRDs/P008-client-referral-system.md), [T003](../../TDRs/T003-static-typed-data-layer-and-client-state.md)).

## How

### Approach
1. Create `src/data/referrals.ts` exporting `VALID_REFERRAL_CODES: readonly string[] = ["AHMED10"]` (normalized uppercase, with a brief comment explaining how to add/remove friend codes).
2. Update `src/utils/referral.ts`:
   - Build a `Set` of normalized uppercase codes from `VALID_REFERRAL_CODES`.
   - Enforce allowlist membership inside `sanitizeReferralCode(raw)` so URL `?ref=` capture, `readStoredReferral()` (automatically purging removed/retired codes from `localStorage`), `writeStoredReferral()`, and `applyReferralCode()` all validate against the allowlist consistently.
3. Update `src/components/sections/ContactSection.tsx`:
   - Update the manual referral input error copy to `"That referral code isn't recognized. Double-check the code from your friend."` when `applyReferralCode()` returns `null`.

### Likely Affected Files
- `src/data/referrals.ts` *(new)*
- `src/utils/referral.ts`
- `src/components/sections/ContactSection.tsx`
- `docs/engineering/architecture.md` *(add `referrals.ts` to `src/data/` tree)*

### Guardrails
- Keep `src/data/referrals.ts` as a plain list of codes (no friend-name mapping; keep the generic `"Friend referral applied (<CODE>)"` banner copy per `P008`).
- Do not bypass `IntroOverlay` or strip/save anything when `?ref=` is not in `VALID_REFERRAL_CODES` (e.g., `?ref=lmao`).
- Keep zero referral/discount copy in prerendered HTML (`dist/index.html`, `dist/links/index.html`) and `dist/llms.txt` (`T005`).

### Verification
- [x] Visiting `/?ref=lmao` ignores the code: `IntroOverlay` still appears normally, no referral banner renders, and nothing is saved to `localStorage`.
- [x] Visiting `/?ref=ahmed10` bypasses `IntroOverlay`, cleans the URL, shows the top banner (`AHMED10`) in both Dark Mode and Light Mode, and works on desktop and mobile viewports.
- [x] Entering `LMAO` in `ContactSection`'s manual `"Have a referral code?"` input shows the inline unrecognized-code error; entering `ahmed10` applies cleanly.
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly with zero SEO/AIO leaks in `dist/`.
