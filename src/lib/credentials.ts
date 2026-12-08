/**
 * @file credentials.ts
 * @description Helpers of the /credentials page: month formatting, expiry,
 *              counts per kind and the fixed labels of the page layout.
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */

import type { Credential } from "@/content/contracts";

/** Fixed words of the credentials layout (the page copy itself comes from the CMS). */
export const CREDENTIAL_LABELS = {
  all: "All",
  badge: "Badges",
  certificate: "Certificates",
  kind: { badge: "Badge", certificate: "Certificate" },
  issued: "Issued",
  expires: "Expires",
  expired: "Expired",
  noExpiry: "No expiry",
  id: "ID",
  verify: "Verify",
  view: "View",
  close: "Close",
  previous: "Previous",
  next: "Next",
  certificates: "Certificates",
  allCertificates: "All certificates",
  completed: "Completed",
  includes: (count: number) => `${count} ${count === 1 ? "certificate" : "certificates"} included`,
  filter: "Show",
  empty: "Certificates and badges will appear here soon.",
} as const;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

/**
 * Formats a "YYYY-MM" month for display. Fixed English names, so the server
 * and the browser always render the same text.
 *
 * @param month - "YYYY-MM".
 * @returns e.g. "Mar 2026"; the input unchanged when it is not a month.
 * @example
 * formatMonth("2026-03"); // "Mar 2026"
 */
export function formatMonth(month: string): string {
  const match = /^(\d{4})-(\d{2})$/.exec(month);
  const name = match ? MONTHS[Number(match[2]) - 1] : undefined;
  return match && name ? `${name} ${match[1]}` : month;
}

/**
 * The current month as "YYYY-MM", in the visitor's local calendar.
 *
 * @param now - The moment to read; defaults to now.
 * @returns e.g. "2026-12".
 * @example
 * currentMonth(new Date(2026, 11, 8)); // "2026-12"
 */
export function currentMonth(now: Date = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

/**
 * Whether a credential has expired. A credential stays valid through its
 * expiry month, so "2026-12" is still valid in December 2026.
 *
 * @param expiresOn - "YYYY-MM", or null for one that never expires.
 * @param month - The current month, "YYYY-MM".
 * @returns `true` once the expiry month has passed.
 * @example
 * isExpired("2026-11", "2026-12"); // true
 * isExpired("2026-12", "2026-12"); // false
 */
export function isExpired(expiresOn: string | null, month: string): boolean {
  return expiresOn !== null && expiresOn < month;
}

/**
 * Counts credentials per kind, for the filter buttons.
 *
 * @param credentials - The credentials shown.
 * @returns `{ all, badge, certificate }`.
 * @example
 * countKinds([]); // { all: 0, badge: 0, certificate: 0 }
 */
export function countKinds(credentials: readonly Credential[]): Record<"all" | Credential["kind"], number> {
  const badge = credentials.filter((c) => c.kind === "badge").length;
  return { all: credentials.length, badge, certificate: credentials.length - badge };
}
