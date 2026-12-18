import type { Language } from "../context/LanguageContext";

export const REFERRAL_STORAGE_KEY = "portfolio-referral";
export const REFERRAL_DISMISSED_KEY = "portfolio-referral-banner-dismissed";
export const REFERRAL_TTL_MS = 30 * 24 * 60 * 60 * 1000;

const REFERRAL_CODE_PATTERN = /^[A-Z0-9_-]{2,20}$/;

export interface StoredReferral {
  code: string;
  discount: number;
  savedAt: number;
}

export type ReferralValidationOutcome =
  | { status: "valid"; code: string; discount: number }
  | { status: "invalid" }
  | { status: "error" };

function isValidDiscount(discount: unknown): discount is number {
  return (
    typeof discount === "number" &&
    Number.isFinite(discount) &&
    discount > 0 &&
    discount <= 100
  );
}

export function sanitizeReferralCodeFormat(
  raw: string | null | undefined,
): string | null {
  if (!raw) return null;
  const normalized = raw.trim().toUpperCase();
  return REFERRAL_CODE_PATTERN.test(normalized) ? normalized : null;
}

export async function validateReferralCodeRemote(
  rawCode: string,
  signal?: AbortSignal,
): Promise<ReferralValidationOutcome> {
  const formatted = sanitizeReferralCodeFormat(rawCode);
  if (!formatted) return { status: "invalid" };

  try {
    const response = await fetch(
      `/api/validate-referral?code=${encodeURIComponent(formatted)}`,
      {
        method: "GET",
        headers: { Accept: "application/json" },
        cache: "no-store",
        signal,
      },
    );

    if (!response.ok) {
      return { status: "error" };
    }

    const data = (await response.json()) as {
      valid?: unknown;
      code?: unknown;
      discount?: unknown;
    } | null;

    if (
      data?.valid === true &&
      typeof data.code === "string" &&
      isValidDiscount(data.discount)
    ) {
      const sanitizedCode = sanitizeReferralCodeFormat(data.code);
      if (sanitizedCode) {
        return { status: "valid", code: sanitizedCode, discount: data.discount };
      }
    }

    if (data?.valid === false) {
      return { status: "invalid" };
    }

    return { status: "error" };
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return { status: "error" };
    }
    return { status: "error" };
  }
}

export function readStoredReferral(
  now: number = Date.now(),
): { code: string; discount: number } | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(REFERRAL_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<StoredReferral> | null;
    if (
      !parsed ||
      typeof parsed.code !== "string" ||
      !isValidDiscount(parsed.discount) ||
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

    const sanitized = sanitizeReferralCodeFormat(parsed.code);
    if (!sanitized) {
      window.localStorage.removeItem(REFERRAL_STORAGE_KEY);
      return null;
    }

    return { code: sanitized, discount: parsed.discount };
  } catch {
    return null;
  }
}

export function writeStoredReferral(
  code: string,
  discount: number,
  now: number = Date.now(),
): { code: string; discount: number } | null {
  const sanitized = sanitizeReferralCodeFormat(code);
  if (!sanitized || !isValidDiscount(discount)) return null;

  if (typeof window !== "undefined") {
    try {
      const payload: StoredReferral = {
        code: sanitized,
        discount,
        savedAt: now,
      };
      window.localStorage.setItem(REFERRAL_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  return { code: sanitized, discount };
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
  const sanitized = sanitizeReferralCodeFormat(code);
  if (!sanitized) return baseGreeting;
  return language === "ar"
    ? `${baseGreeting} (كود الخصم: ${sanitized})`
    : `${baseGreeting} Referral code: ${sanitized}`;
}
