# TA049: Refine Freelance Experience Copy & Set Pre-Military Availability Status

- **Status**: `Done`
- **Last Groomed**: `2026-12-18`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: None
- **Related Docs**: [P001](../../PRDs/P001-brand-differentiation-and-visual-identity.md), [P003](../../PRDs/P003-dual-view-persona-experience.md), [P005](../../PRDs/P005-frictionless-contact-and-lead-capture.md), [P009](../../PRDs/P009-arabic-localization-and-rtl-experience.md), [T003](../../TDRs/T003-static-typed-data-layer-and-client-state.md), [T005](../../TDRs/T005-seo-geo-and-analytics-architecture.md), [System Architecture](../architecture.md), [Database](../database.md)

---

## What

Prepare a targeted, honest copy update in `src/data/portfolioData.ts` and `src/data/uiCopy.ts` (scheduled right before January 13, 2027 military enlistment) to:
1. Update the `"freelance-web-dev"` experience entry added in [TA043](./TA043-add-freelancing-current-experience-entry.md) so its wording accurately represents independent full-stack builds without overstating prior paid client history.
2. Replace live immediate-availability claims (`"Available for Full-Time Roles"`, `"Available to start immediately"`, and `"Response time: within 24 hours"`) in both English and Egyptian Arabic so recruiters and clients receive honest expectations while Yousif is in military training camp.

## Why

[TA043](./TA043-add-freelancing-current-experience-entry.md) added `Freelance Web Developer (July 2026 — Present)` describing *"Delivering end-to-end client websites"*, while `portfolioData.recruiter` and `ContactSection` currently advertise immediate full-time availability and a 24-hour response time. Because Yousif enters military service on **January 13, 2027** (starting with ~45 days offline in training camp) and has not yet completed paid freelance engagements, leaving those statements live risks damaging credibility with both recruiters and prospective clients who message during training camp.

## How

### Approach
1. Update the `"freelance-web-dev"` experience entry (EN & AR) in `src/data/portfolioData.ts` keeping the `"Freelance Web Developer"` title (`"مطور مواقع مستقل (Freelance)"`) and `kind: "work"` (preserving `T005` `alumniOf` education-only JSON-LD filtering from `TA043`), while revising the summary to focus honestly on end-to-end showcase & production-ready builds without overstating paid client history.
2. Update `recruiter.availabilityBadge`, `recruiter.availability`, and `contact.responseTimeValue` (EN & AR) in `src/data/portfolioData.ts` / `src/data/uiCopy.ts` to the general notice: `"Currently unavailable for new projects — responses may be delayed"` (and natural Egyptian Arabic equivalent).
3. Rebuild and verify generated `dist/index.html`, `dist/ar/index.html`, and `dist/llms.txt` reflect the updated availability cleanly (`T005`).

### Likely Affected Files
- `src/data/portfolioData.ts`
- `src/data/uiCopy.ts`

### Blast Radius & Guardrails
- Keep `src/data/portfolioData.ts` as the single source of truth (`T003`) so `llms.txt` and JSON-LD stay synced automatically (`T005`).
- Do not change layout, motion, or contact form functionality — copy-only update.
- Keep natural Egyptian Arabic dialect (`P009`).

### Verification
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
- [x] Generated `dist/llms.txt`, `dist/index.html`, and `dist/ar/index.html` contain zero stale `"Available to start immediately"` or `"within 24 hours"` claims.
- [x] Visual browser check in `VIEW_TECHNICAL` and `VIEW_SHOWCASE` (EN & AR, Dark & Light mode) confirms clean typography and badge sizing with no line-wrap overflow.

## Post-Military Follow-Up Reminder

After completing military service, update availability to active/available across all public profiles:
- **Website (`src/data/portfolioData.ts`, `src/data/uiCopy.ts`, & `docs/PRDs/P005-frictionless-contact-and-lead-capture.md`)**: Restore `recruiter.availabilityBadge`, `recruiter.availability`, `contact.technical.description`, `contact.responseTimeLabel` / `responseTimeValue`, and `contact.successBody` (EN & AR) from `"Currently unavailable..."` back to active availability & response times, and rebuild/redeploy.
- **LinkedIn**: Update headline/bio, Open to Work / availability status, and experience entries.
- **GitHub**: Update profile bio/status (`Hireable` / availability note) to reflect immediate availability.
