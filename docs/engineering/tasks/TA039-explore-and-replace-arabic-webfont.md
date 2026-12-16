# TA039: Explore & Replace On-Demand Arabic Webfont

- **Status**: `Done`
- **Last Groomed**: `2026-12-16`
- **Database Impact**: `None (static site — no database)`
- **Dependencies**: [TA038](./TA038-add-arabic-routes-prerendering-and-seo-geo.md)
- **Related Docs**: [P001](../../PRDs/P001-brand-differentiation-and-visual-identity.md), [P009](../../PRDs/P009-arabic-localization-and-rtl-experience.md), [T002](../../TDRs/T002-styling-and-design-tokens-architecture.md), [Design Tokens](../design-system/tokens.md), [Design System Usage Guide](../design-system/usage.md)

---

## What

Replace `IBM Plex Sans Arabic` with **`Tajawal`** (`400;500;700`, `display=swap`) as the on-demand Arabic webfont across all localized Arabic surfaces (`/ar`, `/ar/links`, `/ar/case-study/:slug`) in `src/context/LanguageContext.tsx` and `src/index.css`.

## Why

[TA034](./TA034-implement-rtl-layout-and-arabic-typography.md) introduced on-demand Arabic webfont loading using `IBM Plex Sans Arabic`. After comparing `Alexandria`, `Cairo`, `Readex Pro`, and `Tajawal` live side by side on `/ar`, the owner selected **`Tajawal`** as the cleanest fit for the portfolio's headlines, compact mobile UI, and long-form reading ergonomics.

## How

### Approach
1. Update `ARABIC_FONT_STYLESHEET_URL` in `src/context/LanguageContext.tsx` to `https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&display=swap`.
2. Update `html[lang="ar"] body` `font-family` in `src/index.css` to `"Tajawal", system-ui, -apple-system, "Segoe UI", Tahoma, Arial, sans-serif`.
3. Sync `docs/PRDs/P009-arabic-localization-and-rtl-experience.md`, `docs/TDRs/T002-styling-and-design-tokens-architecture.md`, and `docs/engineering/design-system/tokens.md` to record `Tajawal` as the confirmed on-demand Arabic webfont.

### Likely Affected Files
- `src/context/LanguageContext.tsx`
- `src/index.css`
- `docs/PRDs/P009-arabic-localization-and-rtl-experience.md`
- `docs/TDRs/T002-styling-and-design-tokens-architecture.md`
- `docs/engineering/design-system/tokens.md`

### Guardrails
- **Zero English Font Penalty (`P001`, `T002`)**: Keep English (`lang="en"`) 100% on zero-latency system fonts with zero external webfont network requests.
- **Connected Cursive Glyphs (`P009`)**: Preserve `letter-spacing: 0` neutralization on Arabic text while keeping `[dir="ltr"]` wordmarks and `.font-mono` intact.
- **Lightweight Subset & `display=swap`**: Load only required weights (`400;500;700`) with `display=swap` so Arabic rendering stays fast on mobile.

### Verification
- [x] In English (`lang="en"`), zero external webfont requests appear in the Network tab.
- [x] In Arabic (`lang="ar"`), `Tajawal` loads on demand and renders cleanly across `/ar`, `/ar/links`, and `/ar/case-study/:slug` in Dark Mode and Light Mode (desktop & mobile `375px`).
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly.
