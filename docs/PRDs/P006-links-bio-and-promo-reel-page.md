# P006: Links Bio & Promo Reel Page (`/links`)

- **Status**: `Confirmed`
- **Owner**: Yousif Amr
- **Related Docs**: [P001](./P001-brand-differentiation-and-visual-identity.md), [P003](./P003-dual-view-persona-experience.md), [P005](./P005-frictionless-contact-and-lead-capture.md), [Design System Usage](../engineering/design-system/usage.md)

---

## 1. Problem & Context

Visitors arriving from social media bios (Instagram, Facebook, TikTok, etc.) are typically on mobile devices with short attention spans and are primarily prospective clients. Sending them straight to a desktop-oriented portfolio or a generic Linktree loses brand identity and conversion momentum.

`/links` provides a dedicated, branded, mobile-first bio hub that showcases a looping promotional reel and funnels visitors directly into the Client view of the portfolio or into direct contact.

---

## 2. Confirmed Decisions

1. **Core Product Feature**:
   - `/links` is an independent, permanent feature dedicated to social media bio traffic and client acquisition.
2. **Standalone Chrome-Free Experience**:
   - Hides the global `Navbar`, `Footer`, and `IntroOverlay` so the page behaves as a focused mobile card (`400px` framed card on desktop, full `100dvh` on mobile).
3. **Promotional Reel Backdrop + Fullscreen Player**:
   - Autoplays a muted looping promotional video (`/links/reel.mp4` with `/links/reel-poster.webp`) behind a dark bottom gradient scrim.
   - Includes a top-right `Watch reel` pill button that opens a fullscreen 9:16 modal player with audio/controls and `Esc`/backdrop dismiss.
4. **Direct Client Funnel CTA**:
   - Primary CTA (`See my work →`) calls `selectPersona("client")` and navigates directly to `/`, bypassing the intro gate and landing the visitor in `VIEW_SHOWCASE`.
5. **Instant Contact & Social Shortcuts**:
   - Ghost contact row: `WhatsApp` (with the shared client pre-filled greeting `"Hi Yousif, I'd love to discuss a project idea."`), `Email`, `Call`.
   - **Visual Spacing Fix (Cleanup Phase)**: Keep the contact buttons transparent (ghost style), but size buttons tightly to their content (`w-fit`) with equal spacing between them rather than `flex-1` (which currently makes visual gaps look uneven due to differing word lengths between `WhatsApp` and `Call`).
   - Social profile icon row: `LinkedIn`, `GitHub`, `Instagram`, `Facebook`.
6. **Always-Dark Theme & Intentional Icon Styling**:
   - `/links` intentionally stays **Always-Dark** regardless of the global Light/Dark toggle (required for contrast over the looping promo reel), while migrating raw hex colors to the official dark design tokens during cleanup.
   - Reuse `PersonalLogo` and shared `WhatsApp` / `Email` / `Call` icons, **while intentionally preserving the custom outline social icons** (`LinkedIn`, `GitHub`, `Instagram`, `Facebook`) on `/links` as part of this page's distinct design.
7. **Referral Link Support (`P008`)**:
   - `/links?ref=<CODE>` captures and persists the referral code globally, displays a subtle referral pill above the primary CTA (`10% off applied · CODE`) using `/links`'s dark tokens, appends `Referral code: <CODE>` to the WhatsApp shortcut, and carries the saved code into `/` when tapping `See my work`.

---

## 3. Current Implementation & Observed Drift

- **Implemented in**: `src/pages/LinksPage.tsx`, `src/App.tsx`, `scripts/prerender.mjs`, `src/utils/seo.ts`, `public/links/reel.mp4`, `public/links/reel-poster.webp`.
- **Observed drift (do not edit yet)**:
  - ~~**Hardcoded Hex Colors**: `LinksPage.tsx` uses hardcoded hex values (`#070709`, `#0D0D0D`, `#D9B8FF`, `#F2F2F2`, `#BDBDC6`) instead of semantic design tokens (`bg-canvas`, `bg-accent`, `text-text-base`, etc.).~~ — **Resolved by `TA012`** (Always-Dark `.dark` root container with zero raw hex colors).
  - ~~**Duplicate Inline SVGs**: Defines local `LinkedInOutlineIcon`, `GitHubOutlineIcon`, `InstagramOutlineIcon`, `FacebookOutlineIcon`, and an inline `YA` SVG instead of reusing `PersonalLogo` and `SocialIcons.tsx`.~~ — **Resolved by `TA012`** (`PersonalLogo` and shared `WhatsAppIcon` reused; the 4 bespoke outline social icons are intentionally retained per Confirmed Decision #6, and ghost contact buttons now use `w-fit` with equal gaps and the shared client WhatsApp greeting).
  - ~~**Tagline Copy**~~ — **Resolved by `TA003`**: `"Your digital partner — from idea to launch."` is now sourced from `portfolioData.links.tagline` in `LinksPage.tsx` and `getLinksSeo()`.

---

## 4. Open Questions

None — all `/links` decisions are **Confirmed**.
