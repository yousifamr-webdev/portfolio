# TA030: Fix `/links?ref=` First-Click Primary CTA Navigation Bug

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA023](./TA023-add-referral-state-and-url-capture.md)
- **Related Docs**: [P008](../../PRDs/P008-client-referral-system.md), [P006](../../PRDs/P006-links-bio-and-promo-reel-page.md), [T003](../../TDRs/T003-static-typed-data-layer-and-client-state.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Fix a React Router lifecycle bug in `src/context/ReferralContext.tsx` where landing on `/links?ref=<CODE>` causes the first click on the primary `"See my work"` CTA (`<Link to="/" onClick={() => selectPersona("client")}>`) to re-render `/links` instead of navigating to `/`, requiring a second click to reach the main portfolio.

## Why

In React, child `useLayoutEffect` hooks execute **before** parent `useLayoutEffect` hooks. Because `ReferralProvider` is mounted inside `<BrowserRouter>` (`src/main.tsx`), calling `navigate(..., { replace: true })` inside `ReferralProvider`'s `useIsomorphicLayoutEffect` fires **before** React Router v7's `<BrowserRouter>` attaches its `history.listen()` subscription in its own `useLayoutEffect`. As a result:

1. The browser URL bar updates to `/links`, but React Router's internal `location.search` stays stuck at `"?ref=<CODE>"`.
2. When the user clicks `"See my work"` (`onClick={() => selectPersona("client")}`), `persona` transitions from `null` to `"client"`.
3. Because `persona` is in `ReferralProvider`'s `useIsomorphicLayoutEffect` dependency array, the effect re-runs with the stale `location.search` and calls `navigate({ pathname: "/links", search: "" }, { replace: true })` — now with `history.listen()` attached — overwriting the `<Link to="/">` navigation back onto `/links`.
4. Only on the second click (once `location.search` is finally `""`) does navigation to `/` succeed.

Separating synchronous referral capture / `IntroOverlay` bypass (`useIsomorphicLayoutEffect`) from React Router URL cleanup (`useEffect`, without `persona` in its dependencies) fixes the race completely while preserving zero-flash intro bypass on `/?ref=<CODE>` ([P008](../../PRDs/P008-client-referral-system.md), [P006](../../PRDs/P006-links-bio-and-promo-reel-page.md)).

## How

### Approach
1. Split the `?ref=` handling in `src/context/ReferralContext.tsx` into two focused effects:
   - **`useIsomorphicLayoutEffect` (capture & zero-flash intro bypass)**: Reads `location.search`; if a valid `?ref=` code is present, persists it to `localStorage`, updates `referralCode` / resets banner dismissal, and calls `selectPersona("client")` on home routes when `persona === null` — **without** calling `navigate()`.
   - **`useEffect` (URL cleanup after `<BrowserRouter>` is subscribed)**: Runs after paint (when `<BrowserRouter>`'s `history.listen()` is guaranteed to be active), checks `location.search` for a valid `?ref=`, and calls `navigate({ pathname, search, hash }, { replace: true, state })` with **only** route/navigation dependencies (`location.pathname`, `location.search`, `location.hash`, `location.state`, `navigate`) — never `persona` or `selectPersona`.
2. Verify that landing on `/links?ref=VIP10` cleans the URL in both the browser bar and React Router state immediately on mount, and that the **very first click** on `"See my work"` navigates straight to `/` in Client view with `ReferralBanner` (`VIP10`) visible.

### Likely Affected Files
- `src/context/ReferralContext.tsx`

### Guardrails
- Preserve zero-flash `IntroOverlay` bypass when landing directly on `/?ref=<CODE>` (`TA023`).
- Preserve SSR hydration parity — never touch `window`, `localStorage`, or `sessionStorage` during initial render (`TA021`).
- Do not strip unrelated query parameters or hash fragments when removing `ref`.

### Verification
- [x] In a fresh browser session (cleared `sessionStorage` & `localStorage`), open `/links?ref=VIP10`, verify the `10% off applied · VIP10` pill appears and the URL cleans to `/links`, then click `"See my work"` **once** and confirm immediate navigation to `/` in Client view with the sticky `VIP10` marquee banner visible.
- [x] In a fresh browser session, open `/?ref=VIP10` and confirm `IntroOverlay` is bypassed cleanly into Client view with URL cleaned to `/` and `VIP10` banner visible. *(Verified with `/?ref=BESHOY10`.)*
- [x] Open `/links?ref=lmao` (invalid code) and confirm no pill appears and the first click on `"See my work"` navigates immediately to `/` in Client view with no referral banner. *(Verified invalid `lmao` ignored and first-click navigation to `/` succeeded immediately.)*
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly with zero console or React hydration errors.
