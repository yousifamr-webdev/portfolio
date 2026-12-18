import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  Building2,
  CalendarCheck,
  Gauge,
  LayoutTemplate,
  ShoppingBag,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import {
  getPortfolioData,
  type ClientServiceIcon,
} from "../../data/portfolioData";
import { getHomepageUiCopy } from "../../data/uiCopy";
import { scrollToElement } from "../../utils/scroll";
import { SectionEyebrow } from "../ui/SectionEyebrow";

const serviceIcons: Record<ClientServiceIcon, LucideIcon> = {
  layout: LayoutTemplate,
  menu: UtensilsCrossed,
  building: Building2,
  calendar: CalendarCheck,
  "shopping-bag": ShoppingBag,
  gauge: Gauge,
};

export default function ClientServicesSection() {
  const { language } = useLanguage();
  const data = getPortfolioData(language);
  const copy = getHomepageUiCopy(language).clientServices;
  const shouldReduceMotion = Boolean(useReducedMotion());

  const handleRequestQuote = (contactIntent: string) => {
    window.dispatchEvent(
      new CustomEvent("select-contact-intent", {
        detail: { intent: contactIntent },
      }),
    );

    const contactSection = document.querySelector<HTMLElement>("#contact");
    if (contactSection) {
      scrollToElement(contactSection);
    }
  };

  return (
    <section
      className="relative mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 sm:pb-20 sm:pt-6 md:px-10 md:pb-24 md:pt-8"
      id="services"
    >
      {/* Header */}
      <div className="flex flex-col items-start">
        <SectionEyebrow>{copy.eyebrow}</SectionEyebrow>

        <h2 className="mt-2 text-2xl font-bold tracking-tight text-text-base sm:mt-2.5 sm:text-4xl md:text-5xl">
          {copy.heading}
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-muted sm:mt-4 sm:text-base">
          {copy.subtitle}
        </p>
      </div>

      {/* Balanced 6-Card Grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data.clientServices.map((service, index) => {
          const Icon = serviceIcons[service.icon];
          return (
            <motion.article
              key={service.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              className="group relative flex flex-col rounded-2xl border border-border bg-surface p-5 transition-colors duration-300 hover:border-accent hover:bg-surface-elevated sm:rounded-3xl sm:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-elevated text-accent transition-colors group-hover:border-accent">
                  <Icon size={18} aria-hidden="true" />
                </div>

                <span className="font-mono text-xs font-semibold text-text-muted opacity-60">
                  0{index + 1}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold tracking-tight text-text-base transition-colors group-hover:text-accent sm:text-xl">
                {service.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-text-muted sm:text-sm">
                {service.summary}
              </p>

              <div className="mt-auto pt-5">
                <button
                  type="button"
                  onClick={() => handleRequestQuote(service.contactIntent)}
                  className="group/cta inline-flex items-center gap-1.5 rounded-md text-xs font-semibold text-accent transition-colors hover:text-text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm cursor-pointer"
                >
                  <span>{copy.quoteCta}</span>
                  <ArrowDownRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:translate-y-0.5 rtl:scale-x-[-1] rtl:group-hover/cta:-translate-x-0.5"
                  />
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
