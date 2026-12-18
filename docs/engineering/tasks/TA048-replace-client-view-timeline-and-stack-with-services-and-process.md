# TA048: Replace `ExperienceTimeline` & `TechStackBento` With Client Services & Process Sections in `VIEW_SHOWCASE`

- **Status**: `Done`
- **Last Groomed**: `2026-12-18`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: None
- **Related Docs**: [P001](../../PRDs/P001-brand-differentiation-and-visual-identity.md), [P003](../../PRDs/P003-dual-view-persona-experience.md), [P009](../../PRDs/P009-arabic-localization-and-rtl-experience.md), [T003](../../TDRs/T003-static-typed-data-layer-and-client-state.md), [T005](../../TDRs/T005-seo-geo-and-analytics-architecture.md), [Design System Overview](../design-system/overview.md), [Design System Usage](../design-system/usage.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Scope `ExperienceTimeline` (`#experience`) and `TechStackBento` (`#skills`) strictly to `VIEW_TECHNICAL` (Recruiter view) inside `src/pages/PortfolioHome.tsx`, and replace them in `VIEW_SHOWCASE` (Client / Curious view) with two concise, architectural, bilingual (EN + Egyptian Arabic) sections:

1. **Services (`#services`)**: A balanced 6-card grid (`1 / 2 / 3` columns) presenting clear, jargon-free client services **without public prices** (neither EGP nor USD, and no referral strikethroughs) in either English (`/`) or Arabic (`/ar`):
   - **Landing Pages**
   - **Interactive Menus & Ordering**
   - **Business Websites**
   - **Booking Systems & Dashboards**
   - **Custom Online Stores**
   - **Speed & SEO Upgrades**
   - **Per-card CTA**: Subtle quote-oriented CTA on each card that smooth-scrolls to `#contact` and pre-selects the matching project intent in `ContactSection`, letting the client request a tailored quote via WhatsApp or the Contact Form.
2. **How We Work (`#process`)**: A concise 4-step editorial workflow weaving in fixed scope/quote, 2 included revision rounds, live preview, client-owned domain/hosting, and 30-day post-launch bug support — plus a subtle 1-line footnote mentioning flexible milestone payments (`50/50` or `30/40/30`) and optional add-ons (bilingual EN/AR, monthly support).

Update `showcaseLinks` in `src/data/navigation.ts` (EN + AR) so Navbar links and scroll-spy point to `#services` and `#process` in `VIEW_SHOWCASE` while keeping `#experience` and `#skills` in `VIEW_TECHNICAL`.

## Why

Currently in `PortfolioHome.tsx`, prospective clients scrolling past `ProjectsSection` hit `ExperienceTimeline` (listing `Civil Engineering — Graduated July 2026` and `Route IT Trainee`) followed by `TechStackBento` (listing 30+ developer tools like `Docker`, `Redis`, `Eloquent ORM`, and `Pest`). For prospective clients, technical jargon creates friction and highlighting recent trainee status triggers beginner price objections — while leaving unanswered the questions clients actually care about: *"What exactly can you build for my business, and how do we work together safely?"* ([P003](../../PRDs/P003-dual-view-persona-experience.md)).

Keeping `#services` price-free (with per-card quote CTAs) avoids hurting international & Gulf negotiations via low EGP price anchoring, avoids capping high-budget Egyptian clients, eliminates inflation staleness, and prevents currency discrepancies when bilingual visitors toggle between `/` and `/ar`. Referral discounts remain scoped strictly to `ReferralBanner`, the `/links` pill, and `ContactSection` per [P008](../../PRDs/P008-client-referral-system.md).

## How

### Approach
1. Extend `src/data/portfolioData.ts` (with bilingual Egyptian Arabic overlay) and `src/data/uiCopy.ts`:
   - Add typed `ClientService` (`id`, `title`, `summary`, `contactIntent`, `icon`) for the 6 confirmed services (no `startingPriceEgp` or pricing fields) and `ProcessStep` (`step`, `title`, `summary`) for the 4 steps, plus the subtle milestone/add-ons footnote copy.
   - Ensure `contact.showcase.intentTags` aligns cleanly with the service card intents so clicking any service card CTA highlights a valid chip in `ContactSection`.
2. Build two concise, design-system-aligned components under `src/components/sections/`:
   - `ClientServicesSection.tsx` (`id="services"`): Balanced 6-card grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) using semantic tokens (`bg-surface`, `border-border`, `text-accent`), `SectionEyebrow`, and `lucide-react` icons — completely decoupled from `useReferral()` and displaying zero public prices. Clicking a card CTA dispatches a `select-contact-intent` custom event and smooth-scrolls to `#contact` via `scrollToElement()`.
   - `ClientProcessSection.tsx` (`id="process"`): Concise 4-step editorial sequence (matching the architectural restraint of `ExperienceTimeline`) followed by the subtle 1-line footnote covering flexible milestones (`50/50` or `30/40/30`) and optional add-ons (bilingual EN/AR, monthly support).
3. Update `src/components/sections/ContactSection.tsx` to listen for the `select-contact-intent` custom event and update `selectedIntent` when triggered from `#services`.
4. Update `src/pages/PortfolioHome.tsx`:
   - Render `<ClientServicesSection />` + `<ClientProcessSection />` (separated by alternating `<DepthSeparator variant="lift" | "sink" />`) when `view === "VIEW_SHOWCASE"`.
   - Render `<ExperienceTimeline />` + `<TechStackBento />` when `view !== "VIEW_SHOWCASE"` (`VIEW_TECHNICAL` & SSR prerender).
5. Update `showcaseLinks` in `src/data/navigation.ts` (`#services`, `#process` in EN & AR) and verify `Navbar` scroll-spy re-binds cleanly on persona switch.
6. Clear the observed drift note in `docs/PRDs/P003-dual-view-persona-experience.md` and update `docs/engineering/architecture.md` upon completion.

### Likely Affected Files
- `src/data/portfolioData.ts`
- `src/data/uiCopy.ts`
- `src/data/navigation.ts`
- `src/components/sections/ClientServicesSection.tsx` *(new)*
- `src/components/sections/ClientProcessSection.tsx` *(new)*
- `src/components/sections/ContactSection.tsx`
- `src/pages/PortfolioHome.tsx`
- `docs/PRDs/P003-dual-view-persona-experience.md`
- `docs/engineering/architecture.md`

### Blast Radius & Guardrails
- **Scannability & Brevity (`P001`, `P003`)**: Keep each service card and process step to 1–2 crisp lines with zero technical jargon (`NestJS`, `MongoDB`, etc.) bleeding into client copy.
- **Zero Public Pricing**: Never display EGP/USD prices or referral strikethroughs in `ClientServicesSection` on either `/` or `/ar`; keep referral discounts strictly in `ReferralBanner`, `/links`, and `ContactSection` (`P008`).
- **Design System (`docs/engineering/design-system/usage.md`)**: Use semantic CSS-var tokens, no `/opacity` modifiers on custom tokens where they fail in v3, Dark-mode-only glows, `sm:backdrop-blur-md`, keyboard focus rings, and `prefers-reduced-motion`.
- **Single Source of Truth (`T003`, `P009`)**: Keep all service/process data in `src/data/portfolioData.ts` and preserve natural Egyptian Arabic dialect.
- **SEO & GEO Hygiene (`T005`)**: SSR prerenders `VIEW_TECHNICAL` (`persona === null`); verify zero pricing or referral copy appears in `dist/index.html`, `dist/ar/index.html`, JSON-LD, or `dist/llms.txt`.

### Verification
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
- [x] Visual browser check in `VIEW_SHOWCASE` (EN & AR, Dark & Light mode, desktop `1280px` & mobile `375px`): 6-card `#services` grid renders symmetrically with zero prices and clear quote CTAs, `#process` renders 4 concise steps + milestone/add-on footnote, `ExperienceTimeline` and `TechStackBento` are hidden, and Navbar scroll-spy highlights all 5 links accurately.
- [x] Clicking any service card CTA smooth-scrolls to `#contact` and pre-selects the matching intent chip.
- [x] With an active referral code (`10%` or `20%`), `#services` remains price-free and unchanged while `ReferralBanner` and `ContactSection` reflect the active referral cleanly.
- [x] Visual browser check in `VIEW_TECHNICAL` (EN & AR): `ExperienceTimeline` and `TechStackBento` render unchanged and client sections do not appear.
- [x] Built `dist/index.html`, `dist/ar/index.html`, and `dist/llms.txt` contain zero pricing or referral discount copy.
