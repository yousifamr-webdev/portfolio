import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Clock,
  Code2,
  MapPin,
} from "lucide-react";
import type { MouseEvent } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { getPortfolioData } from "../../data/portfolioData";
import { getHomepageUiCopy } from "../../data/uiCopy";
import { springTransition } from "../../utils/motion";
import { scrollToElement } from "../../utils/scroll";
import { SectionEyebrow } from "../ui/SectionEyebrow";

export default function RecruiterHero() {
  const { language } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const { identity, recruiter } = getPortfolioData(language);
  const copy = getHomepageUiCopy(language).recruiterHero;

  const handleScrollTo = (
    e: MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) scrollToElement(target);
  };

  const leftAnimation = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: springTransition,
      };

  const rightAnimation = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, x: 20 },
        animate: { opacity: 1, x: 0 },
        transition: { ...springTransition, delay: 0.12 },
      };

  return (
    <section
      aria-labelledby="recruiter-hero-heading"
      className="relative lg:flex lg:items-center lg:h-[100vh] mx-auto max-w-7xl overflow-hidden px-4 pb-16 pt-4 sm:px-6 sm:pb-20 sm:pt-6 md:px-10 md:pb-40 md:pt-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[18%] top-[22%] -translate-y-1/2"
      >
        <div className="h-[280px] w-[280px] rounded-full dark:bg-accent/8 blur-2xl sm:h-[420px] sm:w-[420px] sm:blur-[120px]" />
      </div>

      <div className="relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        {/* Left Column: Role & Hiring Conversion Actions */}
        <motion.div {...leftAnimation} className="flex flex-col items-start">
          <SectionEyebrow>{recruiter.eyebrow}</SectionEyebrow>

          <h1
            id="recruiter-hero-heading"
            className="mt-2 sm:mt-2.5 max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.035em] text-text-base"
          >
            {recruiter.title}
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-text-muted sm:mt-6 sm:text-base sm:leading-8">
            {recruiter.subtitle}
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <a
              href="/Yousif_Amr_Resume.pdf"
              download="Yousif_Amr_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-semibold text-accent-contrast dark:shadow-[0_0_24px_rgba(217,184,255,0.22)] transition-opacity duration-200 hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas cursor-pointer"
            >
              <ArrowDownToLine size={16} aria-hidden="true" />
              <span>{copy.downloadResume}</span>
            </a>

            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, "projects")}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border/80 bg-surface/70 px-5 py-3.5 text-sm font-semibold text-text-base sm:backdrop-blur-sm transition-colors duration-200 hover:border-accent hover:bg-surface-elevated hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas cursor-pointer"
            >
              <span>{copy.viewProjects}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "contact")}
              className="inline-flex items-center justify-center rounded-xl border border-border/80 bg-surface/70 px-6 py-3.5 text-sm font-semibold text-text-base sm:backdrop-blur-sm transition-colors hover:border-accent hover:bg-surface-elevated hover:text-accent cursor-pointer"
            >
              {copy.letsTalk}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-text-muted">
            <span className="flex items-center gap-1.5">
              <MapPin size={14} aria-hidden="true" className="text-accent" />
              <span>{recruiter.location}</span>
            </span>

            <span className="flex items-center gap-1.5">
              <Clock size={14} aria-hidden="true" className="text-accent" />
              <span>{recruiter.availability}</span>
            </span>
          </div>
        </motion.div>

        {/* Right Column: Profile Dossier Card */}
        <motion.aside
          {...rightAnimation}
          aria-label={copy.asideAriaLabel}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-border/80 bg-surface/60 p-5 shadow-2xl sm:rounded-[2.25rem] sm:p-6 sm:backdrop-blur-xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full dark:bg-accent/10 blur-2xl"
            />

            <div className="flex items-center gap-4 sm:gap-5 border-b border-border/60 pb-5">
              <div className="group relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-border/80 bg-canvas shadow-md sm:h-28 sm:w-28">
                <img
                  src="/portrait-small.webp"
                  alt={copy.portraitAlt}
                  decoding="async"
                  className="aspect-square h-full w-full object-cover object-top contrast-105 transition-transform duration-500 group-hover:scale-105"
                  fetchPriority="high"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-border/40"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-surface px-2.5 py-0.5 text-[10px] font-medium text-text-muted">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{recruiter.availabilityBadge}</span>
                </div>

                <h2 className="mt-2 text-lg font-bold tracking-tight text-text-base sm:text-xl truncate">
                  {identity.name}
                </h2>

                <p className="mt-0.5 text-xs font-semibold text-accent tracking-wide">
                  {recruiter.dossierSubtitle}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
                  <Code2 size={13} aria-hidden="true" className="text-accent" />
                  <span>{copy.coreStack}</span>
                </p>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {recruiter.stack.map((technology) => (
                  <span
                    key={technology}
                    className="inline-flex items-center rounded-xl border border-border/70 bg-canvas/70 px-3 py-1.5 text-xs font-medium text-text-base transition-colors duration-200 hover:border-accent hover:text-accent"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
