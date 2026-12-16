# Design System — Overview

- **Status**: `Confirmed`
- **Related Docs**: [P001: Brand Differentiation & Visual Identity](../../PRDs/P001-brand-differentiation-and-visual-identity.md), [Design Tokens](./tokens.md), [Usage Guide](./usage.md), [T002](../../TDRs/T002-styling-and-design-tokens-architecture.md)

---

## 1. Design Philosophy

The portfolio's visual language is built around **architectural precision and intentional restraint** — directly countering generic, noisy "AI slop" templates.

Core visual pillars:
1. **Dark-First Editorial Aesthetic**: Deep charcoal surfaces (`#0D0D0D` / `#171717`) paired with a refined lavender accent (`#D9B8FF`) in Dark Mode, complemented by a crisp, high-contrast slate & cobalt (`#F8FAFC` / `#263BAA`) Light Mode.
2. **Structural Craftsmanship**: Subtle 80px architectural drafting grid (`bg-architectural-grid`), delicate hairline borders (`border-border/80`), soft `DepthSeparator` lift/sink transitions between sections, and frosted glass surfaces (`backdrop-blur`).
3. **Personal Brand Ownership**: The hand-crafted geometric **YA monogram** anchors the brand identity across the Intro splash, sticky Navbar (via shared-element Framer Motion morphing), Footer, and oversized low-opacity background watermarks (`WatermarkMonogram`).
4. **Scannable Hierarchy**: Generous breathing room, bare uppercase tracked eyebrows (`SectionEyebrow`), tight bold headings, muted body copy, and concise sections that guide visitors straight to the work.
5. **Tactile, Purposeful Motion**: Spring-based transitions (`stiffness: 160–350`, `damping: 22–30`) and layout animations (`layoutId`) that connect states spatially rather than decorating passively.

---

## 2. Signature Brand Elements

| Element | Component / Class | Role |
| :--- | :--- | :--- |
| **YA Geometric Monogram** | `PersonalLogo` (`src/components/ui/Logo.tsx`) | Primary logo mark; supports `tight={true}` (trimmed viewBox `360 385 385 315` for Navbar/Footer/Intro) and full square canvas (`0 0 1080 1080`). |
| **Background Watermark** | `WatermarkMonogram` (`src/components/ui/WatermarkMonogram.tsx`) | Decorative oversized monogram in `ghost` (filled, `opacity 0.015–0.03`) or `outline` (stroked) variants, cropped along section edges (`Hero`, `Experience`, `Footer`). |
| **Architectural Drafting Grid** | `.bg-architectural-grid` (`src/index.css`) | Fixed 80px × 80px hairline grid (`--grid-line`) with a radial fade mask on `md+` screens. |
| **Depth Separators** | `DepthSeparator` (`src/components/ui/DepthSeparator.tsx`) | `16px` (`h-4`) directional micro-shadow bands (`lift` / `sink`) creating subtle elevation transitions between major homepage sections. |
| **Animated Hamburger** | `HamburgerButton` (`src/components/ui/HamburgerButton.tsx`) | Custom 3-path SVG stroke-dasharray morphing menu toggle for mobile viewports (`lg:hidden`). |
| **Morphing Language Toggle** | `LanguageToggle` (`src/components/ui/LanguageToggle.tsx`) | Custom 3-path bidirectional SVG stroke-morphing toggle (`EN` ↔ `ع`) mounted in `Navbar`, `IntroOverlay`, and `/links`. |

---

## 3. Theme Model

- **Default Theme**: `dark` (applied via `<html lang="en" class="dark">` and `ThemeContext`).
- **Secondary Theme**: `light` (toggled via Navbar Sun/Moon button, persisted in `localStorage["portfolio-theme"]`).
- **Confirmed Always-Dark Exception**: `/links` (`LinksPage.tsx`) intentionally remains always-dark for contrast over its looping promo reel, using the official dark design tokens (see [P006](../../PRDs/P006-links-bio-and-promo-reel-page.md)).
- **Dark-Mode-Only Glows**: Ambient and button glow shadows are scoped exclusively to Dark Mode (`dark:`) — do not apply colored glows in Light Mode (see [T002](../../TDRs/T002-styling-and-design-tokens-architecture.md)).
