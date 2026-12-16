# TA042: Make WhatsApp Primary CTA in `ContactSection` for `VIEW_SHOWCASE`

- **Status**: `Done`
- **Last Groomed**: `Not groomed`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA035](./TA035-localize-homepage-intro-nav-and-footer-egyptian-arabic.md)
- **Related Docs**: [P003](../../PRDs/P003-dual-view-persona-experience.md), [P005](../../PRDs/P005-frictionless-contact-and-lead-capture.md), [P008](../../PRDs/P008-client-referral-system.md), [P009](../../PRDs/P009-arabic-localization-and-rtl-experience.md), [Design Tokens](../design-system/tokens.md)

---

## What

Make **WhatsApp** the primary accent-filled CTA (`bg-accent text-accent-contrast`) and move **Copy Email Address** to a secondary outlined button (`border-border bg-surface-elevated/70`) inside `ContactSection` (`src/components/sections/ContactSection.tsx`) when `view === "VIEW_SHOWCASE"` (Client / Curious), while preserving **Copy Email Address** as the primary CTA in `VIEW_TECHNICAL` (Recruiter).

## Why

Prospective freelance clients (`VIEW_SHOWCASE`) convert fastest on direct, low-friction WhatsApp conversations (which also carry their `?ref=` attribution automatically per `P008`), whereas recruiters (`VIEW_TECHNICAL`) typically copy an email address for ATS/hiring workflows (`P003`, `P005`).

## How

### Approach
1. In `src/components/sections/ContactSection.tsx` (Direct Connect Actions row):
   - When `isShowcase` (`VIEW_SHOWCASE`): render **WhatsApp** first with the primary CTA classes (`bg-accent text-accent-contrast dark:shadow-[0_0_24px_rgba(217,184,255,0.25)]`) and `WhatsAppIcon` styled in `text-accent-contrast` (plus `ArrowUpRight` in `text-accent-contrast`), followed by **Copy Email Address** and **Call Directly** with secondary outlined classes (`border border-border bg-surface-elevated/70 text-text-base`).
   - When `!isShowcase` (`VIEW_TECHNICAL`): preserve **Copy Email Address** first as the primary CTA (`bg-accent`), followed by **Call Directly** and **WhatsApp** as secondary outlined buttons.

### Likely Affected Files
- `src/components/sections/ContactSection.tsx`

### Guardrails
- Keep `WhatsAppIcon` and `ArrowUpRight` contrast accessible (`text-accent-contrast`) on top of `bg-accent` in both Dark Mode (`#171717` on `#D9B8FF`) and Light Mode (`#FFFFFF` on `#263BAA`).
- Preserve referral attribution in `whatsappUrl` (`appendReferralToWhatsApp`) and keep `VIEW_TECHNICAL` free of referral copy (`P008`).
- Keep the secondary `Copy Email` button inside the error-fallback banner unchanged.

### Verification
- [x] In `VIEW_SHOWCASE` (both English and Arabic, Dark Mode and Light Mode), **WhatsApp** renders first with `bg-accent text-accent-contrast` styling and **Copy Email Address** renders as a secondary outlined button.
- [x] In `VIEW_TECHNICAL` (Recruiter view), **Copy Email Address** remains the primary `bg-accent` CTA.
- [x] Clicking **Copy Email Address** still copies `contact@yousifamr.com` and shows `"Email Copied!"` / `"الإيميل اتنسخ!"`, and **WhatsApp** preserves the localized greeting + active `?ref=` code.
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
