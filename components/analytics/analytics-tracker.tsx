/**
 * @file analytics-tracker.tsx
 * @description Records page views, time on page, outbound clicks and contact
 * actions on public pages. Client-only; renders nothing.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { linkEvent, track } from "@/lib/analytics";

/** Shorter visits than this say nothing about engagement. */
const MIN_ENGAGEMENT_MS = 1000;

/**
 * @param endpoint - The API's collect URL.
 */
export function AnalyticsTracker({ endpoint }: { endpoint: string }) {
  const pathname = usePathname();
  // The external referrer and campaign describe the entry, so only the first view carries them.
  const entered = useRef(false);

  useEffect(() => {
    const first = !entered.current;
    entered.current = true;
    track(endpoint, {
      type: "pageview",
      path: pathname,
      referrer: first ? document.referrer : "",
      source: first ? (new URLSearchParams(window.location.search).get("utm_source") ?? "").replace(/[^A-Za-z0-9 ._-]/g, "").slice(0, 60) : "",
    });

    // Only time with the tab visible counts.
    let since: number | null = document.visibilityState === "visible" ? performance.now() : null;
    const flush = () => {
      if (since === null) return;
      const durationMs = Math.round(Math.min(performance.now() - since, 3_600_000));
      since = null;
      if (durationMs >= MIN_ENGAGEMENT_MS) track(endpoint, { type: "engagement", path: pathname, durationMs });
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") flush();
      else since = performance.now();
    };
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const described = linkEvent(anchor.href, window.location.host, pathname);
      if (described) track(endpoint, described);
    };
    // The contact form hands off to mailto without a link; it announces itself.
    const onContact = () => track(endpoint, { type: "contact", path: pathname, target: "mailto:" });

    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("click", onClick, true);
    window.addEventListener("portfolio:contact", onContact);
    window.addEventListener("pagehide", flush);
    return () => {
      flush();
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("portfolio:contact", onContact);
      window.removeEventListener("pagehide", flush);
    };
  }, [endpoint, pathname]);

  return null;
}
