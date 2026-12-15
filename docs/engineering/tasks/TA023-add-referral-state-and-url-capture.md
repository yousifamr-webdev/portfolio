# TA023: Add Client Referral State, URL Capture & Intro Bypass

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: None
- **Related Docs**: [P008](../../PRDs/P008-client-referral-system.md), [P002](../../PRDs/P002-theatrical-intro-and-persona-gate.md), [T003](../../TDRs/T003-static-typed-data-layer-and-client-state.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Build the client-side referral state foundation (`src/utils/referral.ts` and `src/context/ReferralContext.tsx`) that captures `?ref=<CODE>` on any route, normalizes and sanitizes the code, persists it in `localStorage` for 30 days, strips `?ref=` from the browser URL bar after saving, tracks session-scoped banner dismissal, and automatically selects `"client"` persona (bypassing `IntroOverlay`) when a referred visitor lands on `/`.

## Why

Per [P008](../../PRDs/P008-client-referral-system.md), friends will share unique referral links pointing to either `/` or `/links` without any backend or hardcoded code registry. Centralizing URL capture, validation/sanitization, 30-day `localStorage` persistence, SSR-safe hydration, and the `/` intro bypass in a single React Context ensures every downstream UI surface (top banner, `/links` pill, contact form, and WhatsApp links) reads one consistent source of truth.

## How

### Approach
1. Create `src/utils/referral.ts` with pure, SSR-safe helpers:
   - `REFERRAL_STORAGE_KEY = "portfolio-referral"`, `REFERRAL_DISMISSED_KEY = "portfolio-referral-banner-dismissed"`, `REFERRAL_TTL_MS = 30 * 24 * 60 * 60 * 1000`.
   - `sanitizeReferralCode(raw: string): string | null` — trims whitespace, uppercases, and accepts `^[A-Z0-9_-]{2,20}$` (rejecting empty, overly long, or malformed strings).
   - `readStoredReferral()` / `writeStoredReferral(code)` / `clearStoredReferral()` — safely guard `typeof window === "undefined"` and `try/catch` around `localStorage`, expiring entries older than 30 days.
   - `appendReferralToWhatsApp(baseGreeting: string, code: string | null): string` — returns `baseGreeting` unchanged when `code` is null, or `${baseGreeting} Referral code: ${code}` when active.
2. Create `src/context/ReferralContext.tsx` exporting `ReferralProvider` and `useReferral()`:
   - Hydrate safely on the client (avoiding SSR hydration mismatches per `TA021` — render `null` during SSR and sync stored/URL state in client `useEffect`).
   - Listen to React Router `location.search`: when a valid `?ref=` parameter is present, save it to `localStorage`, reset session banner dismissal so a fresh referral link always shows the banner, and clean `ref` from the URL bar using `navigate(..., { replace: true })` while preserving any other query parameters and hash.
   - Expose `{ referralCode, isBannerDismissed, applyReferralCode, clearReferralCode, dismissBanner }`.
3. Mount `ReferralProvider` in `src/App.tsx` (inside the router so it can read `useLocation` / `useNavigate`) and wire the `/?ref=` intro bypass:
   - When landing on `/` with a valid `?ref=` query parameter (and no recruiter persona explicitly chosen in the current session), call `selectPersona("client")` so `IntroOverlay` is skipped and the visitor lands directly in `VIEW_SHOWCASE`.
   - Keep `src/entry-server.tsx` compatible with `ReferralProvider` so static prerendering succeeds cleanly.

### Likely Affected Files
- `src/utils/referral.ts` *(new)*
- `src/context/ReferralContext.tsx` *(new)*
- `src/App.tsx`
- `src/main.tsx` *(if provider wrapping is needed)*
- `src/entry-server.tsx` *(verify SSR compatibility)*
- `docs/engineering/architecture.md` *(update state & directory tree once implemented)*

### Guardrails
- Zero backend calls, zero database usage, and zero hardcoded friend-name/code registries (`P008`, `T003`).
- Never access `window`, `localStorage`, or `sessionStorage` during initial SSR render — prevent React hydration error `#418` (`TA021`).
- Do not bypass `IntroOverlay` for normal non-referral visits to `/` (`P002`).
- Do not strip unrelated query parameters or URL hash fragments when cleaning `?ref=`.

### Verification
- [x] Visiting `/?ref=ahmed10` saves `AHMED10` in `localStorage["portfolio-referral"]` with a timestamp, cleans `?ref=ahmed10` from the URL bar, and lands directly in Client view (`VIEW_SHOWCASE`) without showing `IntroOverlay`.
- [x] Visiting `/links?ref=kenzy10` saves `KENZY10` in `localStorage["portfolio-referral"]` and cleans `?ref=kenzy10` from the URL bar. *(Verified with `SARA10` before `TA026` allowlist and `AHMED10` after `TA026`.)*
- [x] Visiting `/?ref=a` or `/?ref=<script>` ignores the invalid value, does not save anything, and preserves normal `IntroOverlay` behavior. *(Superseded/strengthened by `TA026`: unknown `?ref=lmao` verified ignored with `IntroOverlay` intact.)*
- [x] Expired entries (>30 days old in `localStorage`) are automatically cleared on load. *(Verified in `readStoredReferral()` logic.)*
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly with zero SSR hydration warnings.
