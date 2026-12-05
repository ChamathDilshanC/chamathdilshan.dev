/**
 * @file posts.ts
 * @description Date and reading-time formatting for articles (admin lists and the article template).
 * @author ChamathDilshanC
 * @created 2026-11-05
 * @lastModified 2026-12-05
 */

/**
 * Formats an ISO date as "Nov 9, 2026", in UTC so the day never shifts.
 *
 * @param iso - An ISO date or date-time.
 * @returns The short US-English date.
 * @example formatPostDate("2026-11-09") // "Nov 9, 2026"
 */
export function formatPostDate(iso: string): string {
  return new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Formats an article date the way the article template shows it.
 *
 * @param iso - ISO date or date-time.
 * @param style - "long" for "October 1, 2025", "month" for "October 2025".
 * @returns The formatted date (UTC, so server and browser agree).
 * @example
 * formatArticleDate("2025-10-01", "month"); // "October 2025"
 */
export function formatArticleDate(iso: string, style: "long" | "month"): string {
  if (!iso) return "";
  return new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    ...(style === "long" ? { day: "numeric" } : {}),
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Reading time label of an article.
 *
 * @param minutes - Estimated minutes.
 * @returns e.g. "3 minutes" or "1 minute".
 */
export function readingLabel(minutes: number): string {
  const n = Math.max(1, Math.round(minutes));
  return `${n} minute${n === 1 ? "" : "s"}`;
}
