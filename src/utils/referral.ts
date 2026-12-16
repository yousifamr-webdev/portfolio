import type { Language } from "../context/LanguageContext";
import { REFERRAL_DISCOUNTS } from "../data/referrals";

export const REFERRAL_STORAGE_KEY = "portfolio-referral";
export const REFERRAL_DISMISSED_KEY = "portfolio-referral-banner-dismissed";
export const REFERRAL_TTL_MS = 30 * 24 * 60 * 60 * 1000;

const REFERRAL_CODE_PATTERN = /^[A-Z0-9_-]{2,20}$/;

const VALID_REFERRAL_DISCOUNT_MAP = new Map<string, number>(
  Object.entries(REFERRAL_DISCOUNTS)
    .map(([code, discount]) => [code.trim().toUpperCase(), discount] as const)
    .filter(
      ([code, discount]) =>
        REFERRAL_CODE_PATTERN.test(code) &&
        Number.isFinite(discount) &&
        discount > 0 &&
        discount <= 100,
    ),
);

interface StoredReferral {
  code: string;
  savedAt: number;
}

export function sanitizeReferralCode(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const normalized = raw.trim().toUpperCase();
  if (!REFERRAL_CODE_PATTERN.test(normalized)) return null;
  return VALID_REFERRAL_DISCOUNT_MAP.has(normalized) ? normalized : null;
}

export function getReferralDiscountPercent(
  code: string | null | undefined,
): number | null {
  const sanitized = sanitizeReferralCode(code);
  if (!sanitized) return null;
  return VALID_REFERRAL_DISCOUNT_MAP.get(sanitized) ?? null;
}

export function readStoredReferral(now: number = Date.now()): string | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(REFERRAL_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<StoredReferral> | null;
    if (
      !parsed ||
      typeof parsed.code !== "string" ||
      typeof parsed.savedAt !== "number" ||
      !Number.isFinite(parsed.savedAt)
    ) {
      window.localStorage.removeItem(REFERRAL_STORAGE_KEY);
      return null;
    }

    if (now - parsed.savedAt > REFERRAL_TTL_MS) {
      window.localStorage.removeItem(REFERRAL_STORAGE_KEY);
      return null;
    }

    const sanitized = sanitizeReferralCode(parsed.code);
    if (!sanitized) {
      window.localStorage.removeItem(REFERRAL_STORAGE_KEY);
      return null;
    }

    return sanitized;
  } catch {
    return null;
  }
}

export function writeStoredReferral(
  code: string,
  now: number = Date.now(),
): string | null {
  const sanitized = sanitizeReferralCode(code);
  if (!sanitized) return null;

  if (typeof window !== "undefined") {
    try {
      const payload: StoredReferral = { code: sanitized, savedAt: now };
      window.localStorage.setItem(REFERRAL_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  return sanitized;
}

export function clearStoredReferral(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(REFERRAL_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function readBannerDismissed(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(REFERRAL_DISMISSED_KEY) === "true";
  } catch {
    return false;
  }
}

export function writeBannerDismissed(dismissed: boolean): void {
  if (typeof window === "undefined") return;
  try {
    if (dismissed) {
      window.sessionStorage.setItem(REFERRAL_DISMISSED_KEY, "true");
    } else {
      window.sessionStorage.removeItem(REFERRAL_DISMISSED_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function appendReferralToWhatsApp(
  baseGreeting: string,
  code: string | null,
  language: Language = "en",
): string {
  const sanitized = sanitizeReferralCode(code);
  if (!sanitized) return baseGreeting;
  return language === "ar"
    ? `${baseGreeting} (كود الخصم: ${sanitized})`
    : `${baseGreeting} Referral code: ${sanitized}`;
}
