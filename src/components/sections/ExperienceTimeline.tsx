// src/components/sections/ExperienceTimeline.tsx
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { getPortfolioData } from "../../data/portfolioData";
import { getHomepageUiCopy } from "../../data/uiCopy";
import { SectionEyebrow } from "../ui/SectionEyebrow";

export default function ExperienceTimeline() {
  const { language } = useLanguage();
  const data = getPortfolioData(language);
  const copy = getHomepageUiCopy(language).experience;

  return (
    <section
      className="relative mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 sm:pb-20 sm:pt-6 md:px-10 md:pb-24 md:pt-8"
      id="experience"
    >
      {/* Header */}
      <div className="flex flex-col items-start">
        <SectionEyebrow>{copy.eyebrow}</SectionEyebrow>

        <h2 className="mt-2 text-2xl font-bold tracking-tight text-text-base sm:mt-2.5 sm:text-4xl md:text-5xl">
          {copy.heading}
        </h2>
      </div>

      {/* Timeline Container */}
      <div className="relative mt-12 border-s border-border/80 ps-6 sm:mt-16 sm:ps-10 md:ps-12">
        {data.experience.map((item) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="group relative pb-14 last:pb-2 sm:pb-16"
          >
            {/* Precision Architectural Node Indicator */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -start-[1.95rem] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-accent/80 bg-canvas ring-4 ring-canvas transition-transform duration-300 group-hover:scale-125 sm:-start-[2.85rem] sm:top-2 sm:h-4 sm:w-4 md:-start-[3.35rem]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </span>

            {/* Header: Dominant Role, Prominent Company & Accessible Date */}
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-text-base sm:text-2xl md:text-[1.65rem]">
                  {item.role}
                </h3>
                <div className="mt-1.5 flex items-center gap-2">
                  <span className="text-sm font-semibold text-accent sm:text-base">
                    {item.company}
                  </span>
                </div>
              </div>

              <time
                dir="ltr"
                className="inline-flex w-fit items-center rounded-lg border border-border/80 bg-surface/80 px-3 py-1 font-mono text-xs font-medium text-text-muted sm:text-[13px]"
              >
                {item.period}
              </time>
            </div>

            {/* Role Summary */}
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-text-muted/90 sm:text-base sm:leading-7">
              {item.summary}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
