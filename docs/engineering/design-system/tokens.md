# Design System — Tokens

- **Status**: `Confirmed`
- **Source Files**: `src/index.css`, `tailwind.config.js`, `src/utils/motion.ts`

---

## 1. Color Tokens (Semantic CSS Variables)

All UI colors MUST reference semantic Tailwind utilities mapped to CSS custom properties.

| CSS Variable | Tailwind Utility | Dark Mode (`.dark`, Default) | Light Mode (`:root`) | Role |
| :--- | :--- | :--- | :--- | :--- |
| `--bg-canvas` | `bg-canvas` | `#0D0D0D` | `#F8FAFC` | Primary page background |
| `--bg-canvas-backdrop` | *(CSS var only)* | `rgba(13, 13, 13, 0.8)` | `rgba(248, 250, 252, 0.78)` | Translucent backdrop surface |
| `--bg-surface` | `bg-surface` | `#171717` | `#FFFFFF` | Cards, panels, modals, footer |
| `--bg-surface-elevated` | `bg-surface-elevated` | `#222222` | `#F1F5F9` | Active pills, hover cards, nested badges |
| `--text-primary` | `text-text-base` | `#F3F4F6` | `#0F172A` | Headings, primary body, active labels |
| `--text-muted` | `text-text-muted` | `#9CA3AF` | `#64748B` | Secondary copy, metadata, inactive nav |
| `--accent` | `bg-accent` / `text-accent` / `border-accent` | `#D9B8FF` | `#263BAA` | Primary CTAs, active indicators, brand logo |
| `--accent-hover` | `bg-accent-hover` | `#E8D4FF` | `#1C2D88` | Hover state for accent fills |
| `--accent-contrast` | `text-accent-contrast` | `#171717` | `#FFFFFF` | Text/icons placed on top of `bg-accent` |
| `--border-color` | `border-border` | `#262626` | `#E2E8F0` | Hairline borders (often used at `/60`–`/80`) |
| `--grid-line` | *(CSS var only)* | `rgba(255, 255, 255, 0.02)` | `rgba(15, 23, 42, 0.032)` | 80px architectural drafting grid lines |

---

## 2. Typography Tokens (Approved System Stack + On-Demand Arabic Webfont)

The portfolio intentionally uses Tailwind's default system font stacks (`font-sans` and `font-mono`) with zero external webfont loading for English (`lang="en"`). When Arabic (`lang="ar"`) is active, **`Tajawal`** (`400;500;700`, `display=swap`) is loaded on demand (`P009`), and wide uppercase tracking (`tracking-[0.2em–0.24em]`) is removed on Arabic text so cursive glyphs stay connected.

| Role | Classes / Pattern | Usage |
| :--- | :--- | :--- |
| **Display / Hero H1** | `text-3xl sm:text-5xl md:text-[3.4rem]` or `text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.05–1.1] tracking-tight` | Primary hero headlines |
| **Section H2** | `text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-base` | Major section titles |
| **Card / Item H3** | `text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-text-base` | Project, skill category, timeline titles |
| **Section Eyebrow** | `SectionEyebrow` (`src/components/ui/SectionEyebrow.tsx`): bare `text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em–0.24em] text-accent` + `mt-2 sm:mt-2.5` on following heading | Hero, section & case-study eyebrow labels (no pill box or decorative bar) |
| **Body Copy** | `text-sm sm:text-base leading-relaxed sm:leading-8 text-text-muted` | Descriptions and summaries |
| **Monospace Metadata** | `font-mono text-xs font-medium text-text-muted` | Section indices (`01`, `02`), timeline dates, counters |
| **Brand Wordmark** | `uppercase tracking-[0.32em–0.42em] [word-spacing:-0.22em]` | `YOUSIF AMR` / `Web Development` lockup |

---

## 3. Layout, Spacing & Shape Tokens

| Token | Pattern | Usage |
| :--- | :--- | :--- |
| **Max Container Width** | `mx-auto max-w-7xl` | Navbar, Hero, Projects, Experience, Skills, Contact, Case Study, Footer |
| **Horizontal Padding** | `px-4 sm:px-6 md:px-10` | Standard section horizontal gutter |
| **Section Vertical Padding** | `pt-4 pb-16 sm:pt-6 sm:pb-20 md:pt-8 md:pb-24` | Consistent rhythm around `DepthSeparator` |
| **Navbar Offset** | `NAVBAR_OFFSET = 76` (`src/utils/scroll.ts`) | Smooth-scroll clearance and sticky TOC offset |
| **Border Radii** | `rounded-xl` (buttons/inputs/tags), `rounded-2xl sm:rounded-3xl` (cards), `rounded-[2rem–2.5rem]` (hero/contact showcase frames), `rounded-full` (pills, toggles, avatars) | Progressive corner softness by container scale |

---

## 4. Surfaces, Glass & Elevation

- **Primary Card Surface**: `border border-border/80 bg-surface/60 sm:backdrop-blur-md`
- **Hover Card Elevation**: `hover:border-accent/60 hover:bg-surface-elevated/70`
- **Elevated Pill / Badge**: `border border-border/80 bg-surface-elevated/60 sm:backdrop-blur-sm`
- **Ambient Radial Glows (Dark Mode Only)**: Large blurred `dark:bg-accent/5`, `dark:bg-accent/8`, `dark:bg-accent/10`, or `dark:bg-accent/20` circles (`blur-2xl sm:blur-[120px–140px]`, `pointer-events-none`, `aria-hidden="true"`) placed behind key focal areas — strictly `dark:`-scoped so Light Mode stays glow-free.
- **Mobile Performance Rule**: Heavy `backdrop-blur-*` utilities are prefixed with `sm:` on cards and pills to prevent mobile GPU jank.

---

## 5. Motion Tokens

Defined in `src/utils/motion.ts` and key interactive components:

| Token / Pattern | Values | Usage |
| :--- | :--- | :--- |
| **Shared `springTransition`** | `{ type: "spring", stiffness: 160, damping: 24 }` | Intro layout, `brand-monogram` shared-element morph, `ClientHero`, `RecruiterHero` (`src/utils/motion.ts`) |
| **Shared `snappyPillSpring`** | `{ type: "spring", stiffness: 350, damping: 30 }` | Active Navbar pill (`active-nav-pill`), Project filter pill (`active-project-filter`) (`src/utils/motion.ts`) |
| **Scroll Reveal** | `initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}` | Section cards (projects, skills) |
| **Shared `layoutId` Keys** | `"brand-monogram"`, `"active-nav-pill"`, `"active-nav-pill-case-study"`, `"active-project-filter"` | Must remain unique across mounted trees inside `<LayoutGroup>` |
