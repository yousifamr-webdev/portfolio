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
  readBannerDismissed,
  readStoredReferral,
  sanitizeReferralCode,
  writeBannerDismissed,
  writeStoredReferral,
} from "../utils/referral";

interface ReferralContextValue {
  referralCode: string | null;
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

  // Capture ?ref= query parameter on any route, persist, clean URL, and bypass intro on /
  useIsomorphicLayoutEffect(() => {
    if (!location.search) return;

    const params = new URLSearchParams(location.search);
    if (!params.has("ref")) return;

    const rawRef = params.get("ref");
    const sanitized = sanitizeReferralCode(rawRef);

    if (sanitized) {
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
    }
  }, [
    location.hash,
    location.pathname,
    location.search,
    location.state,
    navigate,
    persona,
    selectPersona,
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

  const value = useMemo(
    () => ({
      referralCode,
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
