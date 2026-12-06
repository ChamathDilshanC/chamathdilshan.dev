/**
 * @file operations.ts
 * @description Wire types and pure helpers for analytics, system status and
 * media operations in the admin.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-07
 */

export type Totals = {
  visitors: number;
  views: number;
  sessions: number;
  avgEngagementSeconds: number;
  projectViews: number;
  articleViews: number;
  contactActions: number;
  outboundClicks: number;
};

export type Ranked = { label: string; count: number };

export type AnalyticsReport = {
  start: string;
  end: string;
  totals: Totals;
  previous: Totals | null;
  series: Array<{ day: string; views: number; visitors: number; sessions: number }>;
  /** The days just before the range; absent without comparison or from an older API. */
  previousSeries?: AnalyticsReport["series"] | null;
  topPages: Ranked[];
  projects: Ranked[];
  articles: Ranked[];
  sources: Ranked[];
  referrers: Ranked[];
  devices: Ranked[];
  browsers: Ranked[];
  countries: Ranked[];
  outbound: Ranked[];
  collectingSince: string | null;
  retentionDays: number;
};

export type Check = { id: string; label: string; status: "ok" | "error" | "unverified" | "not_configured"; detail: string };
export type SystemReport = { checkedAt: string; checks: Check[] };

/** Outcome of `POST /api/admin/system/cache/refresh`, per cache layer. */
export type CacheRefresh = {
  refreshedAt: string;
  tags: string[];
  redis: "ok" | "error" | "skipped";
  site: "ok" | "error" | "skipped";
};

/**
 * Words for the result of "Refresh caches": success only when no layer
 * failed, and the failed layer named otherwise.
 *
 * @param result - The API's answer.
 * @returns `ok` and a title and description for the toast.
 * @example refreshSummary({ refreshedAt: "", tags: [], redis: "ok", site: "error" }).ok // false
 */
export function refreshSummary(result: CacheRefresh): { ok: boolean; title: string; description: string } {
  const failed = [result.redis === "error" && "API cache (Redis)", result.site === "error" && "website cache"].filter(
    (layer): layer is string => Boolean(layer),
  );
  if (failed.length > 0) {
    return {
      ok: false,
      title: "Some caches were not refreshed",
      description: `${failed.join(" and ")} failed; check "Page revalidation" and "Cache" below. Entries still expire within an hour.`,
    };
  }
  const skipped = [result.redis === "skipped" && "API cache", result.site === "skipped" && "website"].filter(Boolean);
  return {
    ok: true,
    title: "Caches refreshed",
    description: skipped.length
      ? `Done. Not configured here: ${skipped.join(" and ")}.`
      : "The API and the website now serve the latest content; main pages are rebuilding.",
  };
}

export type RangeKey = "today" | "7" | "30" | "90" | "custom";

/** The calendar date in Sri Lanka, where the API counts days. */
export function colomboDate(at: Date): string {
  return new Date(at.getTime() + 330 * 60_000).toISOString().slice(0, 10);
}

/**
 * @param range - A preset.
 * @param now - Current time.
 * @returns Inclusive start and end dates (YYYY-MM-DD) for the preset.
 * @example rangeDates("7", new Date("2026-12-04T10:00:00Z")) // { start: "2026-11-28", end: "2026-12-04" }
 */
export function rangeDates(range: Exclude<RangeKey, "custom">, now: Date): { start: string; end: string } {
  const days = range === "today" ? 1 : Number(range);
  return { start: colomboDate(new Date(now.getTime() - (days - 1) * 86_400_000)), end: colomboDate(now) };
}

/**
 * @param current - Value in the chosen range.
 * @param previous - Value in the range before it.
 * @returns Percentage change, or null when there is nothing to compare with.
 */
export function change(current: number, previous: number | undefined): number | null {
  if (previous === undefined || previous === 0) return null;
  return Math.round(((current - previous) / previous) * 100);
}

/** "95" → "1m 35s". */
export function duration(seconds: number): string {
  const whole = Math.round(seconds);
  return whole < 60 ? `${whole}s` : `${Math.floor(whole / 60)}m ${whole % 60}s`;
}
