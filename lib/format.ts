/**
 * @file format.ts
 * @description Small, locale-stable formatters for dates and index labels.
 * Dates are formatted in UTC so server and client output always match
 * (avoiding hydration mismatches across time zones).
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

function parts(iso: string): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})(?:-(\d{2}))?/.exec(iso);
  if (!match) return null;
  const month = Number(match[2]);
  if (month < 1 || month > 12) return null;
  return { year: Number(match[1]), month, day: Number(match[3] ?? 1) };
}

/**
 * "2026-11-09" → "Nov 09, 2026". Returns the input unchanged when it is not
 * an ISO date, so bad data stays visible instead of rendering "Invalid Date".
 */
export function formatDate(iso: string): string {
  const value = parts(iso);
  if (!value) return iso;
  return `${MONTHS[value.month - 1]} ${String(value.day).padStart(2, "0")}, ${value.year}`;
}

/** "2026-11" or "2026-11-09" → "Nov 2026"; null (an ongoing role) → "Present". */
export function formatMonthYear(iso: string | null): string {
  if (iso === null) return "Present";
  const value = parts(iso);
  return value ? `${MONTHS[value.month - 1]} ${value.year}` : iso;
}

/** Zero-padded index label: 3 → "003". */
export function indexLabel(value: number, width = 3): string {
  return String(value).padStart(width, "0");
}

const ROMAN: ReadonlyArray<[number, string]> = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

/** Positive integer → Roman numeral (1 → "I", 14 → "XIV"). */
export function toRoman(value: number): string {
  if (!Number.isInteger(value) || value < 1) throw new RangeError(`toRoman expects a positive integer, got ${value}`);
  let rest = value;
  let out = "";
  for (const [amount, symbol] of ROMAN) {
    while (rest >= amount) {
      out += symbol;
      rest -= amount;
    }
  }
  return out;
}

/** Hostname of a URL without "www.", for compact link labels. */
export function hostLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
