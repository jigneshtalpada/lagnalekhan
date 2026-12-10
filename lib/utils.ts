const GUJARATI_DIGITS = ["૦", "૧", "૨", "૩", "૪", "૫", "૬", "૭", "૮", "૯"] as const;

/**
 * Convert Western numerals (0-9) to Gujarati script numerals (૦-૯).
 */
export function toGujaratiDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => GUJARATI_DIGITS[Number(digit)] ?? digit);
}

/**
 * Pad a number to 2 digits and convert to Gujarati numerals.
 */
export function padGujarati(value: number): string {
  const padded = String(Math.max(0, Math.floor(value))).padStart(2, "0");
  return toGujaratiDigits(padded);
}

/**
 * Simple className concatenation helper.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
