import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { usePersona } from "./PersonaContext";
import {
  clearStoredReferral,
  readBannerDismissed,
  readStoredReferral,
  sanitizeReferralCodeFormat,
  validateReferralCodeRemote,
  writeBannerDismissed,
  writeStoredReferral,
} from "../utils/referral";
import { isHomeRoute } from "../utils/routes";

export type ApplyReferralResult =
  | { ok: true; code: string }
  | { ok: false; reason: "invalid" | "network" };

interface ReferralContextValue {
  referralCode: string | null;
  referralDiscountPercent: number | null;
  isBannerDismissed: boolean;
  applyReferralCode: (rawCode: string) => Promise<ApplyReferralResult>;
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
  const [referralDiscountPercent, setReferralDiscountPercent] = useState<
    number | null
  >(null);
  const [isBannerDismissed, setIsBannerDismissed] = useState<boolean>(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { persona, selectPersona } = usePersona();
  const pendingUrlValidationRef = useRef<string | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  // Hydrate persisted referral state on mount (after SSR hydration pass)
  useIsomorphicLayoutEffect(() => {
    const stored = readStoredReferral();
    if (stored) {
      setReferralCode(stored.code);
      setReferralDiscountPercent(stored.discount);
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

    const formatted = sanitizeReferralCodeFormat(params.get("ref"));
    if (!formatted) return;

    pendingUrlValidationRef.current = formatted;

    // Landing on / or /ar with a format-valid referral link skips IntroOverlay into Client view
    if (isHomeRoute(location.pathname) && persona === null) {
      selectPersona("client");
    }
  }, [location.pathname, location.search, persona, selectPersona]);

  // Strip ?ref= in useEffect (after BrowserRouter's useLayoutEffect attaches history.listen)
  // and validate the captured code asynchronously against /api/validate-referral.
  useEffect(() => {
    if (!location.search) return;

    const params = new URLSearchParams(location.search);
    if (!params.has("ref")) return;

    const formatted = sanitizeReferralCodeFormat(params.get("ref"));
    if (formatted) {
      pendingUrlValidationRef.current = formatted;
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
  }, [
    location.hash,
    location.pathname,
    location.search,
    location.state,
    navigate,
  ]);

  useEffect(() => {
    const candidate = pendingUrlValidationRef.current;
    if (!candidate) return;
    pendingUrlValidationRef.current = null;

    // Do not tie an AbortController to location.search — stripping ?ref= via navigate({ replace: true })
    // immediately changes location.search and would abort the in-flight validation request.
    void validateReferralCodeRemote(candidate).then((outcome) => {
      if (!isMountedRef.current) return;
      if (outcome.status === "valid") {
        const saved = writeStoredReferral(outcome.code, outcome.discount);
        if (saved) {
          setReferralCode(saved.code);
          setReferralDiscountPercent(saved.discount);
          writeBannerDismissed(false);
          setIsBannerDismissed(false);
        }
      }
    });
  }, [location.pathname, location.search]);

  const applyReferralCode = useCallback(
    async (rawCode: string): Promise<ApplyReferralResult> => {
      const outcome = await validateReferralCodeRemote(rawCode);
      if (outcome.status === "valid") {
        const saved = writeStoredReferral(outcome.code, outcome.discount);
        if (!saved) {
          return { ok: false, reason: "invalid" };
        }
        setReferralCode(saved.code);
        setReferralDiscountPercent(saved.discount);
        writeBannerDismissed(false);
        setIsBannerDismissed(false);
        return { ok: true, code: saved.code };
      }

      if (outcome.status === "invalid") {
        return { ok: false, reason: "invalid" };
      }

      return { ok: false, reason: "network" };
    },
    [],
  );

  const clearReferralCode = useCallback(() => {
    clearStoredReferral();
    setReferralCode(null);
    setReferralDiscountPercent(null);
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
