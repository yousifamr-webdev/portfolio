const REFERRAL_CODE_PATTERN = /^[A-Z0-9_-]{2,20}$/;

const JSON_HEADERS: Record<string, string> = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
};

type ValidationResult =
  | { valid: true; code: string; discount: number }
  | { valid: false };

function parseReferralCodesEnv(raw: string | undefined): Map<string, number> {
  const map = new Map<string, number>();
  if (!raw) return map;

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return map;
    }

    for (const [key, value] of Object.entries(parsed)) {
      const normalized = key.trim().toUpperCase();
      if (
        REFERRAL_CODE_PATTERN.test(normalized) &&
        typeof value === "number" &&
        Number.isFinite(value) &&
        value > 0 &&
        value <= 100
      ) {
        map.set(normalized, value);
      }
    }
  } catch {
    return new Map<string, number>();
  }

  return map;
}

function validateReferralCode(rawCode: unknown): ValidationResult {
  if (typeof rawCode !== "string") return { valid: false };

  const normalized = rawCode.trim().toUpperCase();
  if (!REFERRAL_CODE_PATTERN.test(normalized)) return { valid: false };

  const codes = parseReferralCodesEnv(process.env.REFERRAL_CODES_JSON);
  const discount = codes.get(normalized);
  if (discount === undefined) return { valid: false };

  return { valid: true, code: normalized, discount };
}

function jsonResponse(body: ValidationResult, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: JSON_HEADERS,
  });
}

export function GET(request: Request): Response {
  const url = new URL(request.url);
  return jsonResponse(validateReferralCode(url.searchParams.get("code")));
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json()) as { code?: unknown } | null;
    return jsonResponse(validateReferralCode(body?.code));
  } catch {
    return jsonResponse({ valid: false });
  }
}
