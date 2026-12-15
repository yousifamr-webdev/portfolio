import { ArrowDownRight, Tag, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { usePersona } from "../../context/PersonaContext";
import { useReferral } from "../../context/ReferralContext";
import { scrollToElement } from "../../utils/scroll";

export default function ReferralBanner() {
  const { referralCode, isBannerDismissed, dismissBanner } = useReferral();
  const { view } = usePersona();
  const location = useLocation();
  const navigate = useNavigate();

  if (!referralCode || isBannerDismissed || view !== "VIEW_SHOWCASE") {
    return null;
  }

  const handleClaim = () => {
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: "#contact" } });
      return;
    }

    const contactSection = document.querySelector<HTMLElement>("#contact");
    if (contactSection) {
      scrollToElement(contactSection);
    }
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="relative z-40 w-full border-b border-border/80 bg-surface/95 text-text-base sm:backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6 md:px-10">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-medium text-text-base">
            <Tag
              size={13}
              className="shrink-0 text-accent"
              aria-hidden="true"
            />
            <span>Referral applied</span>
            <span className="rounded-md border border-border/80 bg-surface-elevated px-1.5 py-0.5 font-mono text-[11px] font-semibold tracking-wide text-accent">
              {referralCode}
            </span>
          </span>
          <span className="text-text-muted" aria-hidden="true">
            ·
          </span>
          <span className="text-text-muted">
            <strong className="font-semibold text-text-base">10% off</strong>{" "}
            your first project
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleClaim}
            className="inline-flex items-center gap-1 rounded-lg border border-accent/40 bg-accent/10 px-2.5 py-1 text-[11px] font-semibold text-accent transition-colors hover:border-accent hover:bg-accent hover:text-accent-contrast focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
          >
            <span>Claim</span>
            <ArrowDownRight size={12} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={dismissBanner}
            aria-label="Dismiss referral banner"
            className="flex h-6 w-6 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-surface-elevated hover:text-text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
          >
            <X size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
