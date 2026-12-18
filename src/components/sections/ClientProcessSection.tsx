import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { getPortfolioData } from "../../data/portfolioData";
import { getHomepageUiCopy } from "../../data/uiCopy";
import { SectionEyebrow } from "../ui/SectionEyebrow";

export default function ClientProcessSection() {
  const { language } = useLanguage();
  const data = getPortfolioData(language);
  const copy = getHomepageUiCopy(language).clientProcess;
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section
      className="relative mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 sm:pb-20 sm:pt-6 md:px-10 md:pb-24 md:pt-8"
      id="process"
    >
      {/* Header */}
      <div className="flex flex-col items-start">
        <SectionEyebrow>{copy.eyebrow}</SectionEyebrow>

        <h2 className="mt-2 text-2xl font-bold tracking-tight text-text-base sm:mt-2.5 sm:text-4xl md:text-5xl">
          {copy.heading}
        </h2>
      </div>

      {/* 4-Step Editorial Grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
        {data.clientProcess.map((item, index) => (
          <motion.article
            key={item.step}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
            className="flex flex-col rounded-2xl border border-border bg-surface p-5 sm:rounded-3xl sm:p-6"
          >
            <span
              dir="ltr"
              className="inline-flex w-fit items-center rounded-lg border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs font-semibold text-accent"
            >
              {item.step}
            </span>

            <h3 className="mt-4 text-base font-bold tracking-tight text-text-base sm:text-lg">
              {item.title}
            </h3>

            <p className="mt-2 text-xs leading-relaxed text-text-muted sm:text-sm">
              {item.summary}
            </p>
          </motion.article>
        ))}
      </div>

      {/* Subtle Milestones & Optional Add-ons Footnote */}
      <p className="mt-6 max-w-3xl text-xs leading-relaxed text-text-muted sm:mt-8 sm:text-sm">
        {copy.footnote}
      </p>
    </section>
  );
}
