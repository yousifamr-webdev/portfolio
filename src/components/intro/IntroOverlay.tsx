import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { BriefcaseBusiness, Compass, Terminal } from "lucide-react";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useLanguage } from "../../context/LanguageContext";
import { usePersona } from "../../context/PersonaContext";
import { getHomepageUiCopy } from "../../data/uiCopy";
import { springTransition } from "../../utils/motion";
import { LanguageToggle } from "../ui/LanguageToggle";
import { PersonalLogo } from "../ui/Logo";

const THEATRICAL_INTRO_KEY = "has_seen_theatrical_intro";
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function IntroOverlay() {
  const { language } = useLanguage();
  const { persona, selectPersona, shouldAnimateIntroExit } = usePersona();
  const copy = getHomepageUiCopy(language).intro;
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [isReopening, setIsReopening] = useState(Boolean(persona));
  const [isRevealed, setIsRevealed] = useState(Boolean(persona));
  const didStartIntro = useRef(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    const reducedMotionActive =
      prefersReducedMotion ||
      (typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const hasSeenIntro =
      sessionStorage.getItem(THEATRICAL_INTRO_KEY) === "true";

    if (reducedMotionActive || (hasSeenIntro && !didStartIntro.current) || persona) {
      sessionStorage.setItem(THEATRICAL_INTRO_KEY, "true");
      setIsReopening(true);
      setIsRevealed(true);
      return;
    }

    sessionStorage.setItem(THEATRICAL_INTRO_KEY, "true");
    didStartIntro.current = true;
    const timer = window.setTimeout(() => setIsRevealed(true), 1500);
    return () => window.clearTimeout(timer);
  }, [persona, prefersReducedMotion]);

  const skipTheatricalMotion = isReopening || prefersReducedMotion;

  const handleSelect = (nextPersona: "client" | "recruiter" | "curious") => {
    window.scrollTo({ top: 0, behavior: "instant" });
    selectPersona(nextPersona);
  };

  const handleSkip = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    selectPersona("recruiter");
  };

  return (
    <motion.section
      aria-label={copy.sectionAriaLabel}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-canvas px-4 sm:px-6 md:px-12"
      exit={
        shouldAnimateIntroExit && !prefersReducedMotion
          ? { opacity: 0, transition: { duration: 0.25, ease: "easeInOut" } }
          : { opacity: 0, transition: { duration: prefersReducedMotion ? 0.12 : 0 } }
      }
      initial={{ opacity: 1 }}
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[500px] w-[500px] rounded-full dark:bg-accent/5 blur-2xl sm:blur-[120px]" />
      </div>

      {/* Language toggle */}
      <LanguageToggle className="absolute start-6 top-6 sm:start-8 sm:top-8 z-10" />

      {/* Skip button */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute end-6 top-6 sm:end-8 sm:top-8 z-10 inline-flex h-10 items-center text-xs font-semibold uppercase tracking-[0.25em] text-text-muted transition-colors hover:text-text-base cursor-pointer"
      >
        {copy.skipLabel}
      </button>

      {/* Main Container */}
      <motion.div
        transition={springTransition}
        className="relative z-10 flex w-full max-w-6xl flex-col items-center justify-center gap-8 md:flex-row md:gap-14 lg:gap-20"
      >
        {/* Left Column: Monogram + Wordmark */}
        <motion.div
          layout
          transition={springTransition}
          className="flex flex-col items-center justify-center origin-center shrink-0"
        >
          <motion.div
            layout
            layoutId="brand-monogram"
            initial={skipTheatricalMotion ? false : { scale: 3.8, opacity: 0 }}
            animate={{
              scale: skipTheatricalMotion ? 1 : isRevealed ? 1 : 1.38,
              opacity: 1,
            }}
            transition={{
              layout: springTransition,
              default: springTransition,
              scale: skipTheatricalMotion
                ? springTransition
                : isRevealed
                  ? springTransition
                  : { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
              opacity: { duration: skipTheatricalMotion ? 0.15 : 0.65, ease: "easeOut" },
            }}
            className="relative flex shrink-0 transform-gpu items-center justify-center text-accent will-change-transform"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-32 w-32 rounded-full dark:bg-accent/20 blur-2xl"
            />
            <PersonalLogo
              tight
              aria-label="Yousif Amr Monogram"
              className="h-28 w-28 text-accent sm:h-36 sm:w-36 md:h-48 md:w-48 lg:h-60 lg:w-60"
            />
          </motion.div>

          <AnimatePresence>
            {isRevealed && (
              <motion.div
                layout
                initial={skipTheatricalMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  layout: springTransition,
                  opacity: {
                    duration: skipTheatricalMotion ? 0.15 : 0.6,
                    delay: skipTheatricalMotion ? 0 : 0.15,
                    ease: "easeOut",
                  },
                  y: {
                    duration: skipTheatricalMotion ? 0.15 : 0.6,
                    delay: skipTheatricalMotion ? 0 : 0.15,
                    ease: "easeOut",
                  },
                }}
                dir="ltr"
                className="mt-2 flex flex-col items-center text-center select-none"
              >
                <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium tracking-[0.42em] [word-spacing:-0.22em] text-text-base uppercase pl-[0.42em] whitespace-nowrap">
                  YOUSIF AMR
                </p>
                <p className="mt-0.5 sm:mt-2 text-[0.6rem] md:text-sm font-semibold uppercase tracking-[0.38em] text-text-muted pl-[0.38em]">
                  Web Development
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Subtle Architectural Divider */}
        {isRevealed && (
          <motion.div
            aria-hidden="true"
            initial={skipTheatricalMotion ? { opacity: 0 } : { opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{
              duration: skipTheatricalMotion ? 0.15 : 0.4,
              delay: skipTheatricalMotion ? 0 : 0.2,
            }}
            className="hidden md:block h-64 w-[1px] bg-gradient-to-b from-transparent via-border to-transparent"
          />
        )}

        {/* Right Column: Question + Mode Buttons */}
        <AnimatePresence>
          {isRevealed && (
            <motion.div
              initial={
                skipTheatricalMotion
                  ? { opacity: 0, x: 0 }
                  : { opacity: 0, x: 36 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: prefersReducedMotion ? 0 : 20 }}
              transition={{
                ...springTransition,
                delay: skipTheatricalMotion ? 0 : 0.1,
                opacity: { duration: skipTheatricalMotion ? 0.15 : 0.4 },
              }}
              className="flex w-full max-w-xl flex-col items-center text-center"
            >
              <p className="mt-2 text-2xl font-bold tracking-tight text-text-base sm:text-4xl md:text-5xl lg:text-6xl">
                {copy.question}
              </p>

              <div className="mt-7 sm:mt-8 grid grid-cols-2 gap-2.5 sm:gap-3.5 w-full max-w-[340px] sm:max-w-[460px] md:max-w-[500px]">
                {/* Potential client */}
                <motion.button
                  type="button"
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { scale: 1.03, borderColor: "var(--accent)" }
                  }
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  onClick={() => handleSelect("client")}
                  className="group flex w-full items-center justify-center gap-1.5 sm:gap-2.5 rounded-full border border-border/80 bg-surface/70 py-3 sm:py-3.5 px-2 sm:px-4 text-xs sm:text-sm md:text-base font-semibold text-text-base sm:backdrop-blur-md shadow-sm transition-colors hover:border-accent hover:bg-surface-elevated hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap cursor-pointer"
                >
                  <BriefcaseBusiness className="h-4 w-4 sm:h-[18px] sm:w-[18px] shrink-0 text-text-muted transition-colors group-hover:text-accent" />
                  <span>{copy.potentialClient}</span>
                </motion.button>

                {/* Recruiter */}
                <motion.button
                  type="button"
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { scale: 1.03, borderColor: "var(--accent)" }
                  }
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  onClick={() => handleSelect("recruiter")}
                  className="group flex w-full items-center justify-center gap-1.5 sm:gap-2.5 rounded-full border border-border/80 bg-surface/70 py-3 sm:py-3.5 px-2 sm:px-4 text-xs sm:text-sm md:text-base font-semibold text-text-base sm:backdrop-blur-md shadow-sm transition-colors hover:border-accent hover:bg-surface-elevated hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap cursor-pointer"
                >
                  <Terminal className="h-4 w-4 sm:h-[18px] sm:w-[18px] shrink-0 text-text-muted transition-colors group-hover:text-accent" />
                  <span>{copy.recruiter}</span>
                </motion.button>

                {/* Just Curious */}
                <div className="col-span-2 flex justify-center w-full">
                  <motion.button
                    type="button"
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                    onClick={() => handleSelect("curious")}
                    className="flex w-[calc(50%-5px)] sm:w-[calc(50%-7px)] items-center justify-center gap-1.5 sm:gap-2.5 rounded-full border border-accent bg-accent py-3 sm:py-3.5 px-2 sm:px-4 text-xs sm:text-sm md:text-base font-bold text-accent-contrast dark:shadow-[0_0_30px_rgba(217,184,255,0.35)] transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap cursor-pointer"
                  >
                    <Compass className="h-4 w-4 sm:h-[18px] sm:w-[18px] shrink-0" />
                    <span>{copy.justCurious}</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
}
