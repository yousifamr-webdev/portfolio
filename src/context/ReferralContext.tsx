import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { usePersona } from "./PersonaContext";
import {
  clearStoredReferral,
  getReferralDiscountPercent,
  readBannerDismissed,
  readStoredReferral,
  sanitizeReferralCode,
  writeBannerDismissed,
  writeStoredReferral,
} from "../utils/referral";

interface ReferralContextValue {
  referralCode: string | null;
  referralDiscountPercent: number | null;
  isBannerDismissed: boolean;
  applyReferralCode: (rawCode: string) => string | null;
  clearReferralCode: () => void;
  dismissBanner: () => void;
}

const ReferralContext = createContext<ReferralContextValue | undefined>(
  undefined,
);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function ReferralProvider({ children }: { children: ReactNode }) {
  const [referralCode, setReferralCode] = useState<string | null>(null);
  const [isBannerDismissed, setIsBannerDismissed] = useState<boolean>(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { persona, selectPersona } = usePersona();

  // Hydrate persisted referral state on mount (after SSR hydration pass)
  useIsomorphicLayoutEffect(() => {
    const storedCode = readStoredReferral();
    if (storedCode) {
      setReferralCode(storedCode);
    }
    if (readBannerDismissed()) {
      setIsBannerDismissed(true);
    }
  }, []);

  // Capture ?ref= synchronously before paint so IntroOverlay never flashes on /?ref=
  useIsomorphicLayoutEffect(() => {
    if (!location.search) return;

    const params = new URLSearchParams(location.search);
    if (!params.has("ref")) return;

    const sanitized = sanitizeReferralCode(params.get("ref"));
    if (!sanitized) return;

    writeStoredReferral(sanitized);
    setReferralCode(sanitized);
    writeBannerDismissed(false);
    setIsBannerDismissed(false);

    // Landing on / with a valid referral link skips IntroOverlay into Client view
    const isHomeRoute =
      location.pathname === "/" ||
      (!location.pathname.startsWith("/case-study/") &&
        location.pathname !== "/links" &&
        location.pathname !== "/links/");

    if (isHomeRoute && persona === null) {
      selectPersona("client");
    }
  }, [location.pathname, location.search, persona, selectPersona]);

  // Strip ?ref= in useEffect (after BrowserRouter's useLayoutEffect attaches history.listen)
  // and exclude persona from deps so persona selection on /links never cancels Link navigation.
  useEffect(() => {
    if (!location.search) return;

    const params = new URLSearchParams(location.search);
    if (!params.has("ref")) return;

    const sanitized = sanitizeReferralCode(params.get("ref"));
    if (!sanitized) return;

    params.delete("ref");
    const nextSearch = params.toString();
    navigate(
      {
        pathname: location.pathname,
        search: nextSearch ? `?${nextSearch}` : "",
        hash: location.hash,
      },
      { replace: true, state: location.state },
    );
  }, [
    location.hash,
    location.pathname,
    location.search,
    location.state,
    navigate,
  ]);

  const applyReferralCode = useCallback((rawCode: string): string | null => {
    const saved = writeStoredReferral(rawCode);
    if (!saved) return null;

    setReferralCode(saved);
    writeBannerDismissed(false);
    setIsBannerDismissed(false);
    return saved;
  }, []);

  const clearReferralCode = useCallback(() => {
    clearStoredReferral();
    setReferralCode(null);
    writeBannerDismissed(false);
    setIsBannerDismissed(false);
  }, []);

  const dismissBanner = useCallback(() => {
    writeBannerDismissed(true);
    setIsBannerDismissed(true);
  }, []);

  const referralDiscountPercent = useMemo(
    () => getReferralDiscountPercent(referralCode),
    [referralCode],
  );

  const value = useMemo(
    () => ({
      referralCode,
      referralDiscountPercent,
      isBannerDismissed,
      applyReferralCode,
      clearReferralCode,
      dismissBanner,
    }),
    [
      applyReferralCode,
      clearReferralCode,
      dismissBanner,
      isBannerDismissed,
      referralCode,
      referralDiscountPercent,
    ],
  );

  return (
    <ReferralContext.Provider value={value}>
      {children}
    </ReferralContext.Provider>
  );
}

export function useReferral() {
  const context = useContext(ReferralContext);
  if (!context) {
    throw new Error("useReferral must be used within a ReferralProvider");
  }
  return context;
}
