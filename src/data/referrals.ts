/**
 * Static map of active client referral codes to their discount percentage (P008).
 *
 * Add or remove codes here (case-insensitive; normalized to uppercase at runtime).
 * Example URLs:
 *   - https://yousifamr.com/?ref=VIP20
 *   - https://yousifamr.com/links?ref=VIP20
 */
export const REFERRAL_DISCOUNTS: Readonly<Record<string, number>> = {
  BESHOY10: 10,
  AHMAD10: 10,
  KENZY10: 10,
  YAHIA10: 10,
  ARSANY10: 10,
  HASSAN10: 10,
  VIP20: 20,
};
