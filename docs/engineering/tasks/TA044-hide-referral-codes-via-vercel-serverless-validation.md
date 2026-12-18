# TA044: Hide Referral Codes Behind Vercel Serverless Validation (`/api/validate-referral`)

- **Status**: `Done`
- **Last Groomed**: `2026-12-18`
- **Database Impact**: `None (stateless Vercel Serverless Function backed by server-only environment variable — no database)`
- **Dependencies**: None
- **Related Docs**: [P008](../../PRDs/P008-client-referral-system.md), [T001](../../TDRs/T001-frontend-stack-and-static-prerendering.md), [T003](../../TDRs/T003-static-typed-data-layer-and-client-state.md), [T005](../../TDRs/T005-seo-geo-and-analytics-architecture.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Move client referral code validation and discount percentage lookup out of the frontend JavaScript bundle (`src/data/referrals.ts`) into a stateless Vercel Serverless Function (`api/validate-referral.ts`) backed by a server-only environment variable (`REFERRAL_CODES_JSON`). Update `ReferralContext`, `src/utils/referral.ts`, `ContactSection.tsx`, and `vercel.json` so both `?ref=<CODE>` URL capture and manual contact-form fallback validation query `/api/validate-referral` without exposing friend codes or `VIP20` in browser DevTools.

## Why

Previously, [TA026](./TA026-add-referral-code-allowlist.md) and [TA031](./TA031-support-per-code-referral-discounts-and-vip20.md) stored all valid referral codes (`BESHOY10`, `AHMAD10`, `KENZY10`, `YAHIA10`, `ARSANY10`, `HASSAN10`, and `VIP20`) directly inside `src/data/referrals.ts`. Because Vite bundles `src/data/` into the public client JavaScript, anyone inspecting DevTools or the built bundle can see every referrer's name and discover the private `VIP20` (20% off) code reserved for the owner's father's high-profile referrals.

Moving the allowlist to a server-only Vercel Environment Variable + `/api/validate-referral` endpoint keeps all codes completely hidden from the client bundle while requiring zero database, zero paid infrastructure, and allowing codes to be added or revoked from Vercel project settings without redeploying frontend source code ([P008](../../PRDs/P008-client-referral-system.md), [T003](../../TDRs/T003-static-typed-data-layer-and-client-state.md)).

## How

### Approach
1. Add a stateless Vercel Serverless Function at `api/validate-referral.ts` (using Web Standard `GET`/`POST(request: Request): Response` handlers so no `@vercel/node` dependency is needed; `tsconfig.json` scopes `tsc --noEmit` to `src/`):
   - Accept `GET /api/validate-referral?code=<RAW_CODE>` (or `POST` JSON body), trim and uppercase the input, and validate format (`/^[A-Z0-9_-]{2,20}$/`).
   - Parse the server-only environment variable `process.env.REFERRAL_CODES_JSON` (e.g., `{"VIP20":20,"AHMAD10":10,...}`) safely with try/catch.
   - Return `200` with `{ valid: true, code, discount }` for valid codes, or `{ valid: false }` for unknown/invalid codes — never returning the full map or leaking other codes.
   - Set `Cache-Control: no-store` on responses so code updates or revocations take effect immediately.
2. Update `vercel.json` SPA rewrite so `/api/*` paths are excluded from the catch-all `index.html` rewrite (e.g., `"/((?!api/).*)"` → `"/index.html"`).
3. Remove `src/data/referrals.ts` (and verify no static code strings remain anywhere in `src/`). Document `REFERRAL_CODES_JSON` in `.env.example` (marked server-only — never prefixed with `VITE_`).
4. Update `src/utils/referral.ts` and `src/context/ReferralContext.tsx`:
   - Keep format sanitization (`sanitizeReferralCodeFormat`) synchronous so `/?ref=<FORMAT_VALID_CODE>` can still immediately bypass `IntroOverlay` into Client view without flashing, then validate asynchronously against `/api/validate-referral`.
   - Persist `{ code, discount, savedAt }` in `localStorage["portfolio-referral"]` (30-day TTL) once verified by the endpoint; if validation returns `{ valid: false }`, silently clear/ignore on URL load (or surface the existing inline error in `ContactSection` when submitted manually).
   - Update `applyReferralCode` in `ReferralContext` to be `async` (`Promise<string | null>`) and handle loading/error state gracefully in `ContactSection.tsx` (disabling the `Apply` button while validating).
   - Handle local `vite dev` fallback cleanly (document running `vercel dev` for local API testing, or add a Vite dev-only middleware plugin reading `process.env.REFERRAL_CODES_JSON` from `.env.local` so `npm run dev` works seamlessly without bundling secrets into `dist/`).
5. Clear observed drift notes in `docs/PRDs/P008-client-referral-system.md` and update `docs/engineering/architecture.md` once implemented.

### Likely Affected Files
- `api/validate-referral.ts` *(new)*
- `vercel.json`
- `.env.example`
- `vite.config.js` *(optional dev-only middleware reading `.env.local` for local testing)*
- `src/data/referrals.ts` *(deleted)*
- `src/utils/referral.ts`
- `src/context/ReferralContext.tsx`
- `src/components/sections/ContactSection.tsx`
- `docs/PRDs/P008-client-referral-system.md`
- `docs/TDRs/T003-static-typed-data-layer-and-client-state.md`
- `docs/engineering/architecture.md`

### Blast Radius & Guardrails
- **Zero secrets in client bundle**: Never prefix the env var with `VITE_`, and verify after `npm run build` that neither `VIP20` nor any friend code string appears anywhere inside `dist/assets/*.js`, `dist/**/*.html`, or `dist/llms.txt` (`P008`, `T005`).
- **SEO & GEO exclusion preserved**: Zero referral or discount copy may appear in prerendered HTML, canonicals, JSON-LD, or `dist/llms.txt` (`P008`, `T005`).
- **No `IntroOverlay` flash on valid `/?ref=`**: Preserve synchronous `?ref=` capture + intro bypass into Client view (`TA023`) and preserve first-click navigation on `/links?ref=` (`TA030`).
- **Graceful offline/error handling**: If `/api/validate-referral` fails due to a transient network error during manual input, show an honest inline error without breaking the contact form.

### Verification
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
- [x] Searching built `dist/` confirms zero occurrences of `VIP20`, `BESHOY10`, `AHMAD10`, `KENZY10`, `YAHIA10`, `ARSANY10`, or `HASSAN10`.
- [x] Validating a valid friend code returns `{ valid: true, discount: 10 }`, `VIP20` returns `{ valid: true, discount: 20 }`, and `?ref=lmao` returns `{ valid: false }` and is ignored on URL load / rejected inline in `ContactSection`.
- [x] Landing on `/?ref=<VALID>` and `/ar?ref=<VALID>` bypasses `IntroOverlay` into Client view, strips `?ref=`, persists `{ code, discount, savedAt }` for 30 days, and attaches the code to WhatsApp and Web3Forms.
- [x] Landing on `/links?ref=<VALID>` displays the referral pill and navigates cleanly on the first click of `See my work`.
