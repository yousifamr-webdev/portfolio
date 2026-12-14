# TA012: Align `/links` Page with Design Tokens, Shared Logo & Contact Spacing

- **Status**: `Draft`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA001](./TA001-add-strict-typescript-typechecking.md), [TA003](./TA003-centralize-editable-copy-in-portfolio-data.md)
- **Related Docs**: [P006: Links Bio & Promo Reel Page](../../PRDs/P006-links-bio-and-promo-reel-page.md), [T002: Styling & Design Tokens Architecture](../../TDRs/T002-styling-and-design-tokens-architecture.md), [T003: Static Typed Data Layer & Client State](../../TDRs/T003-static-typed-data-layer-and-client-state.md), [Design System Overview](../design-system/overview.md), [Design Tokens](../design-system/tokens.md), [Design System Usage](../design-system/usage.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Refactor `src/pages/LinksPage.tsx` to preserve its Always-Dark appearance using semantic design tokens scoped under a local `.dark` container, replace its raw inline `YA` SVG with `PersonalLogo`, fix uneven `flex-1` ghost contact button spacing (`WhatsApp`, `Email`, `Call`) using tight content-fit sizing (`w-fit`) with equal gaps, read the tagline from `src/data/portfolioData.ts`, and add an owner-confirmed client pre-filled greeting to the `WhatsApp` link.

## Why

`LinksPage.tsx` currently hardcodes raw hex values (`#070709`, `#0D0D0D`, `#D9B8FF`, `#F2F2F2`, `#BDBDC6`), duplicates the `YA` SVG path inline, creates visually uneven gaps between `WhatsApp`, `Email`, and `Call` due to `flex-1` over differing label lengths, hardcodes its tagline outside `portfolioData.ts`, and omits a client-oriented pre-filled WhatsApp greeting (`P006` Confirmed Decisions #5–#6 & Observed Drift, `T002` Observed Debt).

## How

### Approach
1. Scope the `.dark` class on the `/links` root container in `src/pages/LinksPage.tsx` so CSS custom properties always resolve to dark tokens even when the global `ThemeContext` is set to Light Mode.
2. Replace all raw hex color classes (`#0D0D0D`, `#D9B8FF`, `#E4CCFF`, `#F2F2F2`, `#BDBDC6`, `#18181E`, `#26262B`, `#121216`, `#070709`, etc.) with semantic Tailwind tokens (`bg-canvas`, `bg-surface`, `bg-surface-elevated`, `bg-accent`, `bg-accent-hover`, `text-text-base`, `text-text-muted`, `text-accent`, `text-accent-contrast`, `border-border`) and clean dark scrims/overlays.
3. Replace the inline raw `YA` `<svg>` inside the `See my work` CTA with `PersonalLogo` from `src/components/ui/Logo.tsx`, while keeping shared `WhatsAppIcon` / `lucide-react` `Mail` & `Phone` icons and intentionally keeping the 4 bespoke outline social icons (`LinkedInOutlineIcon`, `GitHubOutlineIcon`, `InstagramOutlineIcon`, `FacebookOutlineIcon`).
4. Replace `flex-1` on the transparent ghost contact buttons (`WhatsApp`, `Email`, `Call`) with tight content-fit sizing (`w-fit` + consistent horizontal padding) inside a centered container with uniform spacing and `44px` (`h-11`) touch targets.
5. Read the `/links` tagline from `src/data/portfolioData.ts` and attach the owner-confirmed client pre-filled `?text=...` greeting to the `WhatsApp` link.
6. Update resolved drift notes in `docs/PRDs/P006-links-bio-and-promo-reel-page.md`, `docs/TDRs/T002-styling-and-design-tokens-architecture.md`, and `docs/engineering/architecture.md`.

### Likely Affected Files
- `src/pages/LinksPage.tsx`
- `src/data/portfolioData.ts`
- `docs/PRDs/P006-links-bio-and-promo-reel-page.md`
- `docs/TDRs/T002-styling-and-design-tokens-architecture.md`
- `docs/engineering/architecture.md`

### Guardrails
- Do **not** let `/links` switch to Light Mode when the global theme is Light — `/links` must stay Always-Dark (`P006`).
- Do **not** replace the 4 bespoke outline social icons with the filled icons from `SocialIcons.tsx` (`P006`, `design-system/usage.md`).
- Do **not** add solid or bordered fills to the transparent ghost contact buttons (`P006`).
- Keep `Navbar`, `Footer`, and `IntroOverlay` hidden on `/links`, and preserve `selectPersona("client")` on `See my work` (`P006`).

### Verification
- [ ] Zero raw hex colors (`#...`) remain in `src/pages/LinksPage.tsx`.
- [ ] Switching the homepage to Light Mode and navigating to `/links` still renders `/links` cleanly in Dark Mode.
- [ ] The `See my work` CTA renders `PersonalLogo` and lands directly on `/` in `VIEW_SHOWCASE` (`client`).
- [ ] `WhatsApp`, `Email`, and `Call` ghost buttons are tightly sized (`w-fit`) with visually equal gaps and `44px` (`h-11`) touch targets.
- [ ] Clicking `WhatsApp` opens `wa.me/...` with the confirmed client pre-filled greeting message.
- [ ] Fullscreen promo reel modal (`Watch reel`, audio/controls, `Esc`/backdrop dismiss) works cleanly.
- [ ] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.

## Open Questions

- What exact pre-filled client WhatsApp greeting wording should `/links` use (or should it reuse the exact client WhatsApp greeting confirmed in [TA007](./TA007-persona-aware-contact-section.md))?
