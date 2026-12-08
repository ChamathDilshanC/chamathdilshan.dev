/**
 * @file analytics.ts
 * @description Browser side of the first-party, cookieless statistics. Events
 * go to the portfolio's own API; no third party is involved. Nothing is sent
 * for visitors who ask not to be tracked, for automated browsers, or for the
 * owner's own browser (marked by the admin panel), and nothing at all until
 * the visitor accepts statistics in the cookie toast.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-08
 */

import { type ConsentChoice, readConsent } from "@/lib/consent";

/** Set by the admin panel so the owner's own visits are not counted. */
export const OWNER_FLAG = "pf_owner";
const SESSION_KEY = "pf_visit";

export type AnalyticsEvent =
  | { type: "pageview"; path: string; referrer?: string; source?: string }
  | { type: "engagement"; path: string; durationMs: number }
  | { type: "outbound" | "contact"; path: string; target: string };

interface Privacy {
  doNotTrack?: string | null;
  globalPrivacyControl?: boolean;
  webdriver?: boolean;
}

/**
 * @param nav - The browser's navigator.
 * @param owner - Value of the owner flag in local storage.
 * @param consent - The visitor's cookie-toast choice; only "accepted" allows counting.
 * @returns Whether this visit may be counted.
 * @example mayTrack({ doNotTrack: "1" }, null, "accepted") // false
 */
export function mayTrack(nav: Privacy, owner: string | null, consent: ConsentChoice | null): boolean {
  return (
    consent === "accepted" &&
    nav.doNotTrack !== "1" &&
    nav.globalPrivacyControl !== true &&
    nav.webdriver !== true &&
    owner !== "1"
  );
}

/**
 * Describes a clicked link, or null for navigation within the site.
 *
 * Addresses and query strings are dropped before anything leaves the browser.
 *
 * @param href - The anchor's resolved URL.
 * @param host - The current page's host.
 * @param path - The current route.
 * @returns A contact or outbound event.
 * @example linkEvent("mailto:a@b.c", "chamathdilshan.com", "/") // { type: "contact", path: "/", target: "mailto:" }
 */
export function linkEvent(href: string, host: string, path: string): AnalyticsEvent | null {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  if (url.protocol === "mailto:") return { type: "contact", path, target: "mailto:" };
  if ((url.protocol !== "https:" && url.protocol !== "http:") || url.host === host) return null;
  return { type: "outbound", path, target: `${url.origin}${url.pathname}` };
}

/** A random id kept only for the life of the tab; the API stores a hash of it. */
function sessionId(): string {
  const stored = window.sessionStorage.getItem(SESSION_KEY);
  if (stored) return stored;
  const fresh = crypto.randomUUID();
  window.sessionStorage.setItem(SESSION_KEY, fresh);
  return fresh;
}

/**
 * Sends one event, quietly. Statistics must never disturb the page, so every
 * failure (blocked storage, offline, ad blockers) is ignored.
 *
 * @param endpoint - The API's collect URL.
 * @param event - What happened.
 */
export function track(endpoint: string, event: AnalyticsEvent): void {
  try {
    if (!mayTrack(navigator as Navigator & Privacy, window.localStorage.getItem(OWNER_FLAG), readConsent())) return;
    void fetch(endpoint, {
      method: "POST",
      mode: "cors",
      credentials: "omit",
      keepalive: true,
      // text/plain keeps this a "simple" request: no CORS preflight per event.
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ ...event, session: sessionId() }),
    }).catch(() => {});
  } catch {
    /* storage or fetch unavailable */
  }
}
