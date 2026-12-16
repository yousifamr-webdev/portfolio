import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Mail, Phone, Play, Tag, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LanguageToggle } from "../components/ui/LanguageToggle";
import { PersonalLogo } from "../components/ui/Logo";
import { WhatsAppIcon } from "../components/ui/SocialIcons";
import { useLanguage } from "../context/LanguageContext";
import { usePersona } from "../context/PersonaContext";
import { useReferral } from "../context/ReferralContext";
import { getPortfolioData } from "../data/portfolioData";
import { getLinksUiCopy } from "../data/uiCopy";
import { appendReferralToWhatsApp } from "../utils/referral";
import { localizePath } from "../utils/routes";
import { getLinksSeo, updatePageSeo } from "../utils/seo";

function LinkedInOutlineIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubOutlineIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function InstagramOutlineIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookOutlineIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function LinksPage() {
  const { language } = useLanguage();
  const { selectPersona } = usePersona();
  const { referralCode, referralDiscountPercent } = useReferral();
  const [isReelOpen, setIsReelOpen] = useState(false);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const data = getPortfolioData(language);
  const copy = getLinksUiCopy(language);
  const { identity } = data;

  const phoneDigits = identity.phone.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(
    appendReferralToWhatsApp(
      data.contact.showcase.whatsappGreeting,
      referralCode,
      language,
    ),
  )}`;
  const telUrl = `tel:+${phoneDigits}`;

  useEffect(() => {
    updatePageSeo(getLinksSeo(language));
  }, [language]);

  useEffect(() => {
    if (!isReelOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsReelOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const video = modalVideoRef.current;
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      video?.pause();
    };
  }, [isReelOpen]);

  const socialLinks = [
    { label: "LinkedIn", href: identity.linkedin, Icon: LinkedInOutlineIcon },
    { label: "GitHub", href: identity.github, Icon: GitHubOutlineIcon },
    { label: "Instagram", href: identity.instagram, Icon: InstagramOutlineIcon },
    { label: "Facebook", href: identity.facebook, Icon: FacebookOutlineIcon },
  ];

  return (
    <div
      className="dark flex min-h-[100dvh] w-full items-center justify-center bg-canvas text-text-base sm:px-4 sm:py-6"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 60% 45% at 50% 15%, rgba(217, 184, 255, 0.08), transparent 70%)",
      }}
    >
      <main className="relative flex min-h-[100dvh] w-full flex-col justify-end overflow-hidden bg-canvas sm:h-[min(844px,94dvh)] sm:min-h-0 sm:w-[400px] sm:rounded-[28px] sm:border sm:border-border/80 sm:shadow-[0_32px_90px_rgba(0,0,0,0.78)]">
        {/* Background looping promotional reel */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 overflow-hidden bg-surface"
        >
          <video
            className="block h-full w-full object-cover object-top"
            src="/links/reel.mp4"
            poster="/links/reel-poster.webp"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
          />
        </div>

        {/* Lowered dark gradient scrim so the reel shines across the upper ~55% */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,13,13,0.08) 0%, rgba(13,13,13,0.16) 38%, rgba(13,13,13,0.88) 58%, rgba(13,13,13,0.98) 72%)",
          }}
        />

        {/* Language toggle */}
        <LanguageToggle className="absolute start-[18px] top-[max(18px,env(safe-area-inset-top))] z-[4]" />

        {/* Minimal fullscreen reel trigger */}
        <button
          type="button"
          onClick={() => setIsReelOpen(true)}
          aria-label={copy.watchReelAriaLabel}
          className="absolute end-[18px] top-[max(18px,env(safe-area-inset-top))] z-[4] inline-flex items-center gap-[7px] rounded-full border border-border/80 bg-canvas/55 px-[13px] py-2 text-xs font-medium tracking-[0.01em] text-text-base backdrop-blur-md transition duration-150 hover:border-accent/50 hover:bg-surface/80 active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Play className="h-3 w-3 fill-current" aria-hidden="true" />
          {copy.watchReelLabel}
        </button>

        {/* Foreground content stack */}
        <div className="relative z-[3] flex w-full flex-col gap-[14px] px-6 pb-[calc(22px+env(safe-area-inset-bottom))] pt-6">
          <header className="flex flex-col items-center gap-2 text-center">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-accent bg-surface-elevated shadow-[0_12px_30px_rgba(0,0,0,0.55)]">
              <img
                src="/portrait-small.webp"
                alt={identity.name}
                width={96}
                height={96}
                className="block h-full w-full object-cover object-[center_22%]"
              />
            </div>

            <h1 className="text-[30px] font-bold leading-[1.12] tracking-[-0.02em] text-text-base">
              {identity.name}
            </h1>

            <p className="whitespace-nowrap text-[clamp(12.5px,3.4vw,14px)] leading-[1.4] text-text-muted">
              {data.links.tagline}
            </p>
          </header>

          {referralCode && referralDiscountPercent !== null && (
            <div
              role="status"
              className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-text-base"
            >
              <Tag className="h-3 w-3 shrink-0 text-accent" aria-hidden="true" />
              <span>{copy.referralApplied(referralDiscountPercent)}</span>
              <span className="text-text-muted" aria-hidden="true">
                ·
              </span>
              <span
                dir="ltr"
                className="font-mono text-[11px] font-semibold tracking-wide text-accent"
              >
                {referralCode}
              </span>
            </div>
          )}

          {/* Primary CTA with oversized YA emblem watermark on far right */}
          <Link
            to={localizePath("/", language)}
            onClick={() => selectPersona("client")}
            className="group relative flex h-[52px] items-center justify-center overflow-hidden rounded-[14px] bg-accent text-[16px] font-semibold text-accent-contrast transition duration-150 hover:bg-accent-hover hover:shadow-[0_10px_28px_rgba(217,184,255,0.24)] active:scale-[0.985] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span className="relative z-[1] inline-flex items-center gap-2">
              {copy.seeMyWork}
              <ArrowRight
                className="h-[18px] w-[18px] transition-transform duration-150 group-hover:translate-x-[3px] rtl:rotate-180 rtl:group-hover:-translate-x-[3px]"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </span>

            <PersonalLogo
              tight
              aria-hidden="true"
              className="pointer-events-none absolute -end-[10px] rtl:end-[2px] top-1/2 z-0 h-[68px] w-auto -translate-y-1/2 text-accent-contrast opacity-[0.13] transition duration-200 group-hover:scale-[1.04] group-hover:opacity-[0.18]"
            />
          </Link>

          {/* Direct Contact row — pure ghost buttons with tight w-fit sizing */}
          <nav
            aria-label={copy.directContactAriaLabel}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-fit items-center justify-center gap-1.5 rounded-xl bg-transparent px-3 text-[13px] font-medium text-text-base transition duration-150 hover:bg-white/[0.08] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <WhatsAppIcon className="h-4 w-4 text-accent" />
              {copy.whatsapp}
            </a>

            <a
              href={`mailto:${identity.email}`}
              className="inline-flex h-11 w-fit items-center justify-center gap-1.5 rounded-xl bg-transparent px-3 text-[13px] font-medium text-text-base transition duration-150 hover:bg-white/[0.08] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Mail className="h-4 w-4 text-accent" strokeWidth={1.8} aria-hidden="true" />
              {copy.email}
            </a>

            <a
              href={telUrl}
              className="inline-flex h-11 w-fit items-center justify-center gap-1.5 rounded-xl bg-transparent px-3 text-[13px] font-medium text-text-base transition duration-150 hover:bg-white/[0.08] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Phone className="h-4 w-4 text-accent" strokeWidth={1.8} aria-hidden="true" />
              {copy.call}
            </a>
          </nav>

          {/* Social profiles row */}
          <nav aria-label={copy.socialProfilesAriaLabel} className="flex justify-center gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-xl text-text-muted transition duration-150 hover:bg-white/[0.05] hover:text-accent active:scale-[0.94] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </nav>
        </div>
      </main>

      {/* Fullscreen Reel Modal */}
      <AnimatePresence>
        {isReelOpen && (
          <motion.div
            key="reel-modal"
            role="dialog"
            aria-modal="true"
            aria-label={copy.reelDialogAriaLabel}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setIsReelOpen(false);
              }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-5 backdrop-blur-lg"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="relative aspect-[9/16] h-[min(88dvh,780px)] max-w-full overflow-hidden rounded-[20px] border border-border/80 bg-canvas shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                onClick={() => setIsReelOpen(false)}
                aria-label={copy.closeReelAriaLabel}
                className="absolute end-3.5 top-3.5 z-[2] flex h-9 w-9 items-center justify-center rounded-full border border-border/80 bg-canvas/75 text-text-base transition hover:bg-surface-elevated active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
              >
                <X className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>

              <video
                ref={modalVideoRef}
                src="/links/reel.mp4"
                poster="/links/reel-poster.webp"
                controls
                loop
                playsInline
                preload="metadata"
                className="block h-full w-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default LinksPage;
