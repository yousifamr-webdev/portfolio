import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, ChevronUp, List } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import type { CaseStudySection } from "../../data/caseStudies";
import { getCaseStudyUiCopy } from "../../data/uiCopy";

interface MobileCaseStudyNavProps {
  sections: readonly CaseStudySection[];
  activeSection: string;
  // eslint-disable-next-line no-unused-vars
  onSelectSection: (sectionId: string) => void;
}

export function MobileCaseStudyNav({
  sections,
  activeSection,
  onSelectSection,
}: MobileCaseStudyNavProps) {
  const { language } = useLanguage();
  const copy = getCaseStudyUiCopy(language);
  const [isOpen, setIsOpen] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLDivElement>(null);

  const activeIndex = Math.max(
    0,
    sections.findIndex((section) => section.id === activeSection),
  );
  const currentSection = sections[activeIndex] ?? sections[0];

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown, {
      passive: true,
    });

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isOpen]);

  if (!currentSection) return null;

  const handleBackToTop = () => {
    setIsOpen(false);
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 mx-auto max-w-lg lg:hidden"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-case-study-toc"
            initial={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
            }
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.18 }}
            className="mb-2.5 max-h-[55dvh] overflow-x-hidden overflow-y-auto rounded-2xl border border-border bg-surface p-2 shadow-xl"
          >
            <nav aria-label={copy.mobileTocAriaLabel}>
              <p className="px-3 pb-1.5 pt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-text-muted">
                {copy.onThisPage}
              </p>
              <ul className="grid gap-1">
                {sections.map((section, index) => {
                  const isActive = section.id === currentSection.id;
                  return (
                    <li key={section.id} className="min-w-0">
                      <a
                        href={`#${section.id}`}
                        aria-current={isActive ? "location" : undefined}
                        onClick={(event) => {
                          event.preventDefault();
                          setIsOpen(false);
                          onSelectSection(section.id);
                        }}
                        className={`flex min-h-[44px] min-w-0 items-center gap-2.5 rounded-xl px-3 py-2 text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          isActive
                            ? "bg-surface-elevated font-semibold text-accent"
                            : "text-text-muted hover:bg-surface-elevated/60 hover:text-text-base"
                        }`}
                      >
                        <span className="shrink-0 font-mono text-[11px] opacity-75">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="truncate">{section.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center rounded-2xl border border-border bg-surface p-1 shadow-lg">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-case-study-toc"
          aria-label={copy.mobileToggleTocAriaLabel}
          className="flex min-h-[44px] min-w-0 flex-1 items-center gap-2.5 rounded-xl px-3 text-start text-xs transition-colors hover:bg-surface-elevated/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
        >
          <List size={15} className="shrink-0 text-accent" aria-hidden="true" />
          <span className="shrink-0 font-mono text-[11px] font-semibold text-accent">
            {String(activeIndex + 1).padStart(2, "0")}/
            {String(sections.length).padStart(2, "0")}
          </span>
          <span className="truncate font-medium text-text-base">
            {currentSection.title}
          </span>
          <ChevronUp
            size={15}
            aria-hidden="true"
            className={`ms-auto shrink-0 text-text-muted transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        <span
          aria-hidden="true"
          className="mx-1 h-6 w-px shrink-0 bg-border/80"
        />

        <button
          type="button"
          onClick={handleBackToTop}
          aria-label={copy.backToTopAriaLabel}
          className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl text-text-muted transition-colors hover:bg-surface-elevated/70 hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
        >
          <ArrowUp size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
