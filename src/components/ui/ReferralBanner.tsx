import { ArrowDownRight, Tag, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { usePersona } from "../../context/PersonaContext";
import { useReferral } from "../../context/ReferralContext";
import { getHomepageUiCopy } from "../../data/uiCopy";
import { isHomeRoute, localizePath } from "../../utils/routes";
import { scrollToElement } from "../../utils/scroll";

export default function ReferralBanner() {
  const { language } = useLanguage();
  const copy = getHomepageUiCopy(language).referralBanner;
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
    if (!isHomeRoute(location.pathname)) {
      navigate(localizePath("/", language), { state: { scrollTo: "#contact" } });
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
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 md:px-10">
        {/* Centered calm static referral bar (tappable to jump to #contact) */}
        <button
          type="button"
          onClick={handleClaim}
          aria-label={copy.bannerAriaLabel(referralCode, referralDiscountPercent)}
          className="flex h-full min-w-0 flex-1 items-center justify-center gap-1.5 overflow-hidden text-start text-[11px] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:gap-2 sm:text-xs cursor-pointer"
        >
          <Tag size={12} className="shrink-0 text-accent" aria-hidden="true" />
          <span className="hidden shrink-0 font-medium text-text-base sm:inline">
            {copy.appliedLabel}
          </span>
          <span
            dir="ltr"
            className="shrink-0 rounded border border-border bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-accent sm:text-[11px]"
          >
            {referralCode}
          </span>
          <span className="shrink-0 text-text-muted" aria-hidden="true">
            ·
          </span>
          <span className="truncate text-text-muted">
            <strong className="font-semibold text-text-base">
              {language === "ar"
                ? `خصم ${referralDiscountPercent}%`
                : `${referralDiscountPercent}% off`}
            </strong>{" "}
            {copy.offSuffix}
          </span>
        </button>

        {/* Pinned end-edge controls: Claim + Dismiss on sm+, Dismiss only on mobile */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleClaim}
            className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-accent bg-surface-elevated px-2.5 py-1 text-[11px] font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-contrast focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
          >
            <span>{copy.claimLabel}</span>
            <ArrowDownRight size={12} className="rtl:scale-x-[-1]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={dismissBanner}
            aria-label={copy.dismissAriaLabel}
            className="flex h-6 w-6 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-surface-elevated hover:text-text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
          >
            <X size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
