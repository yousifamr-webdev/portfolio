# T002: Styling & Design Tokens Architecture

- **Status**: `Confirmed`
- **Owner**: Yousif Amr
- **Related Docs**: [P001](../PRDs/P001-brand-differentiation-and-visual-identity.md), [Design System Overview](../engineering/design-system/overview.md), [Design Tokens](../engineering/design-system/tokens.md), [Usage Guide](../engineering/design-system/usage.md)

---

## 1. Context

The portfolio requires a distinctive, cohesive dark-first visual identity with full light-mode support and fluid interactive transitions (`IntroOverlay` → `Navbar` monogram morph, sliding filter pills, modals) without relying on heavy UI component libraries that produce generic "AI slop" aesthetics.

---

## 2. Confirmed Decisions

1. **Semantic CSS Custom Properties (`src/index.css`)**:
   - Theme tokens are defined once on `:root` (light) and `.dark` (dark) using CSS variables (`--bg-canvas`, `--bg-surface`, `--bg-surface-elevated`, `--text-primary`, `--text-muted`, `--accent`, `--accent-hover`, `--accent-contrast`, `--border-color`, `--grid-line`).
2. **Tailwind Semantic Mapping (`tailwind.config.js`)**:
   - Tailwind `darkMode: 'class'` and `future.hoverOnlyWhenSupported: true`.
   - Extended colors map directly to CSS variables (`canvas`, `surface`, `surface-elevated`, `text-base`, `text-muted`, `accent`, `accent-hover`, `accent-contrast`, `border`).
3. **Dark Mode Default with Persistent Toggle (`src/context/ThemeContext.tsx`)**:
   - Defaults to `'dark'` (matching `<html lang="en" class="dark">` in `index.html`).
   - User selection persists in `localStorage` under key `portfolio-theme`.
4. **Motion & Iconography**:
   - `framer-motion` (`^13.2.0`) for spring physics (`src/utils/motion.ts`), `<LayoutGroup>`, shared-element transitions (`layoutId="brand-monogram"`, `layoutId="active-nav-pill"`, `layoutId="active-project-filter"`), and `<AnimatePresence>` exits.
   - `lucide-react` for UI icons, plus custom inline SVGs in `src/components/ui/Logo.tsx`, `WatermarkMonogram.tsx`, and `SocialIcons.tsx`.
5. **System Typography (English) & On-Demand Arabic Webfont (`Tajawal`)**:
   - Uses Tailwind's default system sans-serif and monospace font stacks with zero external webfont latency for English visitors.
   - When Arabic (`lang="ar"`) is active, loads **`Tajawal`** (`400;500;700`, `display=swap`) on demand so Arabic script matches the portfolio's architectural polish ([P009](../PRDs/P009-arabic-localization-and-rtl-experience.md)).
6. **Planned Tailwind v4 Upgrade (Future Phase)**:
   - Currently on Tailwind `3.4.17`; plan a dedicated upgrade to Tailwind CSS v4 in a future maintenance step.
7. **Global Reduced Motion**:
   - Wrap the application in Framer Motion's `<MotionConfig reducedMotion="user">` during cleanup so OS reduced-motion preferences are honored consistently.
8. **Dark-Mode-Only Ambient Glows**:
   - Do **not** add colored accent glows in Light Mode (`--accent-glow` rejected because glows degrade visual cleanliness on light surfaces). Scope ambient/button glow shadows to Dark Mode (`dark:`) only.

---

## 3. Observed Technical Debt & Drift

- ~~`src/pages/LinksPage.tsx` bypasses semantic tokens and hardcodes hex values (`#070709`, `#0D0D0D`, `#D9B8FF`, `#F2F2F2`, `#BDBDC6`) and duplicates social/logo SVGs.~~ — **Resolved by `TA012`** (`/links` now uses a local `.dark` container with semantic tokens and shared `PersonalLogo`, while intentionally retaining its 4 bespoke outline social icons per `P006`).
- ~~`ClientHero.tsx` and `RecruiterHero.tsx` define local `springTransition` constants with slightly different stiffness/damping instead of importing a shared token from `src/utils/motion.ts`.~~ — **Resolved by `TA010`** (`springTransition` and `snappyPillSpring` are now centralized in `src/utils/motion.ts`).
- ~~`useReducedMotion()` is checked in `RecruiterHero.tsx`, but not consistently across `IntroOverlay.tsx`, `ClientHero.tsx`, `ProjectsSection.tsx`, `ExperienceTimeline.tsx`, `TechStackBento.tsx`, or `ContactSection.tsx`.~~ — **Resolved by `TA010`** (root wrapped in `<MotionConfig reducedMotion="user">`, `IntroOverlay` skips the `1500ms` delay under `prefers-reduced-motion: reduce`, and imperative hover/wiggle transforms degrade cleanly).
- ~~Hover/focus glow shadows occasionally hardcode `rgba(217,184,255,...)` (dark-mode lavender) even when Light Mode (`#263BAA` cobalt) is active.~~ — **Resolved by `TA011`** (all lavender glow shadows and ambient radial accent glows are now strictly `dark:`-scoped, with `aria-hidden="true"` and `pointer-events-none` on decorative layers).

---

## 4. Open Questions

None — all styling, motion, and token decisions are **Confirmed**.
