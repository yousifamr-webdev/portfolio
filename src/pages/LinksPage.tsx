import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Mail, Phone, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "../components/ui/SocialIcons";
import { usePersona } from "../context/PersonaContext";
import { portfolioData } from "../data/portfolioData";
import { getLinksSeo, updatePageSeo } from "../utils/seo";

function LinksPage() {
  const { selectPersona } = usePersona();
  const [isReelOpen, setIsReelOpen] = useState(false);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const { identity } = portfolioData;

  const phoneDigits = identity.phone.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${phoneDigits}`;
  const telUrl = `tel:+${phoneDigits}`;

  useEffect(() => {
    updatePageSeo(getLinksSeo());
  }, []);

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
    { label: "LinkedIn", href: identity.linkedin, Icon: LinkedInIcon },
    { label: "GitHub", href: identity.github, Icon: GitHubIcon },
    { label: "Instagram", href: identity.instagram, Icon: InstagramIcon },
    { label: "Facebook", href: identity.facebook, Icon: FacebookIcon },
  ];

  return (
    <div
      className="flex min-h-[100dvh] w-full items-center justify-center bg-[#070709] text-[#F2F2F2] sm:px-4 sm:py-6"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 60% 45% at 50% 15%, rgba(217, 184, 255, 0.08), transparent 70%)",
      }}
    >
      <main className="relative flex min-h-[100dvh] w-full flex-col justify-end overflow-hidden bg-[#0D0D0D] sm:h-[min(844px,94dvh)] sm:min-h-0 sm:w-[400px] sm:rounded-[28px] sm:border sm:border-white/10 sm:shadow-[0_32px_90px_rgba(0,0,0,0.78)]">
        {/* Background looping promotional reel */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 overflow-hidden bg-[#121216]"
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

        {/* Minimal fullscreen reel trigger */}
        <button
          type="button"
          onClick={() => setIsReelOpen(true)}
          aria-label="Watch full promotional reel"
          className="absolute right-[18px] top-[max(18px,env(safe-area-inset-top))] z-[4] inline-flex items-center gap-[7px] rounded-full border border-white/15 bg-[#0D0D0D]/55 px-[13px] py-2 text-xs font-medium tracking-[0.01em] text-[#F2F2F2] backdrop-blur-md transition duration-150 hover:border-[#D9B8FF]/50 hover:bg-[#18181E]/80 active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B8FF]"
        >
          <Play className="h-3 w-3 fill-current" aria-hidden="true" />
          Watch reel
        </button>

        {/* Foreground content stack */}
        <div className="relative z-[3] flex w-full flex-col gap-[14px] px-6 pb-[calc(22px+env(safe-area-inset-bottom))] pt-6">
          <header className="flex flex-col items-center gap-2 text-center">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-[#D9B8FF] bg-[#26262B] shadow-[0_12px_30px_rgba(0,0,0,0.55)]">
              <img
                src="/portrait-small.webp"
                alt={identity.name}
                width={96}
                height={96}
                className="block h-full w-full object-cover object-[center_22%]"
              />
            </div>

            <h1 className="text-[30px] font-bold leading-[1.12] tracking-[-0.02em] text-[#F2F2F2]">
              {identity.name}
            </h1>

            <p className="whitespace-nowrap text-[clamp(12.5px,3.4vw,14px)] leading-[1.4] text-[#BDBDC6]">
              Your digital partner — from idea to launch.
            </p>
          </header>

          {/* Primary CTA with oversized YA emblem watermark on far right */}
          <Link
            to="/"
            onClick={() => selectPersona("client")}
            className="group relative flex h-[52px] items-center justify-center overflow-hidden rounded-[14px] bg-[#D9B8FF] text-[16px] font-semibold text-[#0D0D0D] transition duration-150 hover:bg-[#E4CCFF] hover:shadow-[0_10px_28px_rgba(217,184,255,0.24)] active:scale-[0.985] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B8FF]"
          >
            <span className="relative z-[1] inline-flex items-center gap-2">
              See my work
              <ArrowRight
                className="h-[18px] w-[18px] transition-transform duration-150 group-hover:translate-x-[3px]"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </span>

            <svg
              viewBox="442 420 248 202"
              fill="#0D0D0D"
              aria-hidden="true"
              className="pointer-events-none absolute -right-[10px] top-1/2 z-0 h-[68px] w-auto -translate-y-1/2 opacity-[0.13] transition duration-200 group-hover:scale-[1.04] group-hover:opacity-[0.18]"
            >
              <path d="m 626.41563,562.81904 -12.39764,-29.82412 h -52.33562 l -17.21714,29.82412 z" />
              <path d="m 446.52138,424.49293 58.94428,115.87296 -18.93049,35.88955 -22.78661,42.01676 h 37.90041 l 81.7372,-153.68505 26.06392,62.69789 11.48952,27.63949 11.38226,27.6395 14.42301,35.70817 h 38.92871 L 616.78067,453.37364 h -0.005 L 604.7105,424.49293 h -20.18906 -20.19063 l -39.44917,77.69024 -39.11008,-77.69024 z" />
            </svg>
          </Link>

          {/* Direct Contact row */}
          <nav aria-label="Direct contact" className="flex gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#2A2A2E] bg-white/[0.045] text-[13px] font-medium text-[#F2F2F2] transition duration-150 hover:border-[#D9B8FF]/50 hover:bg-white/[0.09] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B8FF]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#D9B8FF]" />
              WhatsApp
            </a>

            <a
              href={`mailto:${identity.email}`}
              className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#2A2A2E] bg-white/[0.045] text-[13px] font-medium text-[#F2F2F2] transition duration-150 hover:border-[#D9B8FF]/50 hover:bg-white/[0.09] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B8FF]"
            >
              <Mail className="h-4 w-4 text-[#D9B8FF]" strokeWidth={1.8} aria-hidden="true" />
              Email
            </a>

            <a
              href={telUrl}
              className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#2A2A2E] bg-white/[0.045] text-[13px] font-medium text-[#F2F2F2] transition duration-150 hover:border-[#D9B8FF]/50 hover:bg-white/[0.09] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B8FF]"
            >
              <Phone className="h-4 w-4 text-[#D9B8FF]" strokeWidth={1.8} aria-hidden="true" />
              Call
            </a>
          </nav>

          {/* Social profiles row */}
          <nav aria-label="Social profiles" className="flex justify-center gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-xl text-[#BDBDC6] transition duration-150 hover:bg-white/[0.05] hover:text-[#D9B8FF] active:scale-[0.94] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B8FF]"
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
            aria-label="Promotional reel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setIsReelOpen(false);
              }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050507]/90 p-5 backdrop-blur-lg"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="relative aspect-[9/16] h-[min(88dvh,780px)] max-w-full overflow-hidden rounded-[20px] border border-white/15 bg-[#09090B] shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                onClick={() => setIsReelOpen(false)}
                aria-label="Close reel"
                className="absolute right-3.5 top-3.5 z-[2] flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#0D0D0D]/75 text-[#F2F2F2] transition hover:bg-[#1E1E24] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D9B8FF]"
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
