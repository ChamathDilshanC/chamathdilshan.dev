/**
 * @file posts.ts
 * @description Date formatting for article lists in the admin.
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
