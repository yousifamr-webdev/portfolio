import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { springTransition } from "../../utils/motion";

interface LanguageToggleProps {
  className?: string;
}

const STROKE_1_EN =
  "M 12.5 6.5 C 10.3 6.5 8.2 6.5 6 6.5 C 6 10.2 6 13.8 6 17.5 C 8.2 17.5 10.3 17.5 12.5 17.5";
const STROKE_1_AR =
  "M 20 6.5 C 17.5 5 14.2 5.6 14.2 8.4 C 14.2 10.5 16.5 11.4 18.8 11.2 C 20.2 11.1 21.2 10.8 22 10.5";

const STROKE_2_EN =
  "M 6 12 C 7.8 12 9.7 12 11.5 12 C 11.5 12 11.5 12 11.5 12";
const STROKE_2_AR =
  "M 19.5 11.2 C 13.5 11.8 11 15.2 12.8 18 C 14.5 20.4 18.8 20.2 22.2 18.2";

const STROKE_3_EN =
  "M 16.5 17.5 C 16.5 13.8 16.5 10.2 16.5 6.5 C 19.3 10.2 22.2 13.8 25 17.5 C 25 13.8 25 10.2 25 6.5";
const STROKE_3_AR = STROKE_1_AR;

export function LanguageToggle({ className = "" }: LanguageToggleProps) {
  const { language, toggleLanguage } = useLanguage();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isArabic = language === "ar";

  const transition = prefersReducedMotion ? { duration: 0 } : springTransition;

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={
        isArabic
          ? "التبديل إلى اللغة الإنجليزية"
          : "Switch language to Arabic"
      }
      title={isArabic ? "English" : "العربية"}
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border/70 bg-surface/60 text-accent sm:backdrop-blur-md transition-colors hover:border-accent hover:bg-surface-elevated focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${className}`.trim()}
    >
      <svg
        viewBox="0 0 32 24"
        className="h-5 w-6 overflow-visible"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <motion.path
          initial={false}
          animate={{ d: isArabic ? STROKE_1_AR : STROKE_1_EN }}
          transition={transition}
        />
        <motion.path
          initial={false}
          animate={{ d: isArabic ? STROKE_2_AR : STROKE_2_EN }}
          transition={transition}
        />
        <motion.path
          initial={false}
          animate={{ d: isArabic ? STROKE_3_AR : STROKE_3_EN }}
          transition={transition}
        />
      </svg>
    </button>
  );
}
