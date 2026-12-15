# TA031: Support Per-Code Referral Discounts, `VIP20` & Clean Mobile Contact Indicator

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA026](./TA026-add-referral-code-allowlist.md)
- **Related Docs**: [P008](../../PRDs/P008-client-referral-system.md), [T003](../../TDRs/T003-static-typed-data-layer-and-client-state.md), [Design System Usage](../design-system/usage.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

1. Upgrade `src/data/referrals.ts` from a flat code array into a typed per-code discount map (`REFERRAL_DISCOUNTS`), renaming the father's code from `VIP10` to `VIP20` with a **20%** discount (keeping all 6 friend codes at **10%**).
2. Expose `referralDiscountPercent` from `ReferralContext` and render `${referralDiscountPercent}% off` dynamically in `ReferralBanner` and `LinksPage` while keeping WhatsApp and Web3Forms attribution clean as `Referral code: <CODE>`.
3. Replace the cluttered boxed applied-referral pill in `ContactSection` with a clean, borderless inline status row (`[Tag] <CODE> · <X>% off` on the left + compact `×` remove button on the right) that stays uncluttered on mobile viewports (`320px+`).

## Why

The owner's father refers high-profile clients and likely won't take a commission, making a 10% offer feel underwhelming for his network. Supporting per-code discount percentages in `src/data/referrals.ts` lets `VIP20` cleanly display `20% off` while keeping friend codes at `10% off` with zero backend complexity ([P008](../../PRDs/P008-client-referral-system.md), [T003](../../TDRs/T003-static-typed-data-layer-and-client-state.md)). At the same time, replacing `ContactSection`'s boxed `Referral code <CODE> applied` + `Remove` row with a borderless `[Tag] <CODE> · <X>% off` + `×` inline row eliminates mobile crowding and removes dead Tailwind v3 `/opacity` classes (`border-accent/30 bg-accent/5`).

## How

### Approach
1. Update `src/data/referrals.ts`:
   - Replace `VALID_REFERRAL_CODES` with `REFERRAL_DISCOUNTS: Readonly<Record<string, number>>` mapping:
     - `BESHOY10: 10`, `AHMAD10: 10`, `KENZY10: 10`, `YAHIA10: 10`, `ARSANY10: 10`, `HASSAN10: 10`
     - `VIP20: 20` (replacing `VIP10`)
2. Update `src/utils/referral.ts`:
   - Build a normalized `Map<string, number>` from `REFERRAL_DISCOUNTS`.
   - Keep `sanitizeReferralCode()` checking map membership (so removed `VIP10` or unknown `LMAO` are automatically rejected/purged from `localStorage`), and export `getReferralDiscountPercent(code: string | null): number | null`.
3. Update `src/context/ReferralContext.tsx`:
   - Derive and expose `referralDiscountPercent: number | null` from `referralCode` via `getReferralDiscountPercent(referralCode)`.
4. Update UI surfaces:
   - `src/components/ui/ReferralBanner.tsx`: Render `${referralDiscountPercent}% off your first project` (and matching `aria-label`).
   - `src/pages/LinksPage.tsx`: Render `${referralDiscountPercent}% off applied · ${referralCode}` in the `/links` referral pill.
   - `src/components/sections/ContactSection.tsx`: Replace the boxed applied-code pill with a slim borderless inline status row (`flex items-center justify-between gap-2`) showing `[Tag] <CODE> · <X>% off` on the left and a compact `×` icon button (`aria-label="Remove referral code"`) on the right. Keep WhatsApp greetings and Web3Forms `referral_code` strictly `Referral code: <CODE>` without percentage clutter.

### Likely Affected Files
- `src/data/referrals.ts`
- `src/utils/referral.ts`
- `src/context/ReferralContext.tsx`
- `src/components/ui/ReferralBanner.tsx`
- `src/pages/LinksPage.tsx`
- `src/components/sections/ContactSection.tsx`
- `docs/engineering/architecture.md` *(update `referrals.ts` one-line comment once implemented)*

### Guardrails
- Never leak `20% off`, `10% off`, or `VIP20` into prerendered HTML (`dist/index.html`, `dist/links/index.html`) or `dist/llms.txt` (`T005`).
- Keep `VIP10` removed so only `VIP20` is active (old `VIP10` entries in `localStorage` auto-clear cleanly via `readStoredReferral()`).
- Never use Tailwind v3 `/opacity` modifiers on custom hex CSS variables (`design-system/usage.md`).
- Keep WhatsApp prefilled text and Web3Forms payload strictly `Referral code: <CODE>` without percentage clutter (`P008`).

### Verification
- [x] Visiting `/?ref=VIP20` renders `Referral applied VIP20 · 20% off your first project` in the sticky marquee banner, and `/links?ref=VIP20` renders `20% off applied · VIP20` with WhatsApp `href` ending in `Referral code: VIP20`.
- [x] Visiting `/?ref=BESHOY10` renders `Referral applied BESHOY10 · 10% off your first project` (and `/links?ref=BESHOY10` renders `10% off applied · BESHOY10`).
- [x] In `ContactSection` on mobile (`390×844`) and desktop (Dark & Light Mode), the applied referral indicator renders as a clean borderless inline row (`[Tag] VIP20 · 20% off` + compact `×` button) with zero crowding or wrapping, and clicking `×` removes the code cleanly.
- [x] Visiting `/?ref=VIP10` is ignored (no longer in allowlist).
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly with zero SEO/AIO leaks in `dist/`.
