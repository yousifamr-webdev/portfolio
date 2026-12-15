import { ArrowDownRight, Tag, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { usePersona } from "../../context/PersonaContext";
import { useReferral } from "../../context/ReferralContext";
import { scrollToElement } from "../../utils/scroll";

const MARQUEE_REPEAT_COUNT = 4;

function MarqueeItem({
  referralCode,
  discountPercent,
  isHidden,
}: {
  referralCode: string;
  discountPercent: number;
  isHidden?: boolean;
}) {
  return (
    <span
      aria-hidden={isHidden || undefined}
      className="inline-flex shrink-0 items-center gap-2 pr-8 text-[11px] sm:pr-10 sm:text-xs"
    >
      <Tag size={12} className="shrink-0 text-accent" aria-hidden="true" />
      <span className="font-medium text-text-base">Referral applied</span>
      <span className="rounded border border-border bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-accent sm:text-[11px]">
        {referralCode}
      </span>
      <span className="text-text-muted" aria-hidden="true">
        ·
      </span>
      <span className="text-text-muted">
        <strong className="font-semibold text-text-base">
          {discountPercent}% off
        </strong>{" "}
        your first project
      </span>
      <span className="pl-4 text-text-muted opacity-40" aria-hidden="true">
        •
      </span>
    </span>
  );
}

export default function ReferralBanner() {
  const {
    referralCode,
    referralDiscountPercent,
    isBannerDismissed,
    dismissBanner,
  } = useReferral();
  const { view } = usePersona();
  const location = useLocation();
  const navigate = useNavigate();

  if (
    !referralCode ||
    referralDiscountPercent === null ||
    isBannerDismissed ||
    view !== "VIEW_SHOWCASE"
  ) {
    return null;
  }

  const handleClaim = () => {
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: "#contact" } });
      return;
    }

    const contactSection = document.querySelector<HTMLElement>("#contact");
    if (contactSection) {
      scrollToElement(contactSection, 36);
    }
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="relative z-10 w-full border-b border-border bg-surface text-text-base [contain:layout_paint]"
    >
      <div className="flex h-9 w-full items-center">
        {/* Continuous GPU-composited marquee strip (tappable to jump to #contact) */}
        <button
          type="button"
          onClick={handleClaim}
          aria-label={`Referral applied (${referralCode}): ${referralDiscountPercent}% off your first project. Jump to contact section to claim.`}
          className="relative flex h-full min-w-0 flex-1 items-center overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent cursor-pointer"
        >
          <span className="referral-marquee-track items-center whitespace-nowrap">
            {/* First half */}
            <span className="flex shrink-0 items-center">
              {Array.from({ length: MARQUEE_REPEAT_COUNT }).map((_, index) => (
                <MarqueeItem
                  key={`a-${index}`}
                  referralCode={referralCode}
                  discountPercent={referralDiscountPercent}
                  isHidden={index > 0}
                />
              ))}
            </span>
            {/* Seamless duplicate second half */}
            <span aria-hidden="true" className="flex shrink-0 items-center">
              {Array.from({ length: MARQUEE_REPEAT_COUNT }).map((_, index) => (
                <MarqueeItem
                  key={`b-${index}`}
                  referralCode={referralCode}
                  discountPercent={referralDiscountPercent}
                  isHidden
                />
              ))}
            </span>
          </span>

          {/* Subtle right edge fade into pinned controls */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-surface to-transparent sm:w-8"
          />
        </button>

        {/* Right pinned controls: Claim + Dismiss on desktop, Dismiss only on mobile */}
        <div className="flex shrink-0 items-center gap-2 bg-surface pl-1.5 pr-3 sm:pl-2 sm:pr-6 md:pr-10">
          <button
            type="button"
            onClick={handleClaim}
            className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-accent bg-surface-elevated px-2.5 py-1 text-[11px] font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-contrast focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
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
