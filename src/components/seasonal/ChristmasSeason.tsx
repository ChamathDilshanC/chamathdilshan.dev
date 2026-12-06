/**
 * @file ChristmasSeason.tsx
 * @description Mounts the Christmas decorations on public pages during the
 *              season (1–31 December) and nothing the rest of the year.
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-07
 */

"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";
import { isChristmasSeason } from "@/lib/christmas";

/**
 * The decorations live in their own chunk: outside December no visitor
 * downloads the player, its wasm, the music or the snow script.
 */
const ChristmasDecor = dynamic(() => import("./ChristmasDecor"), { ssr: false });

/** Re-checks the date every minute, so an open tab drops the decorations at New Year. */
const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
};

/**
 * Client-only gate for the seasonal decorations.
 *
 * The date is checked in the browser, against the visitor's own calendar:
 * public pages are prerendered and served from the CDN, so a server-side
 * check would be frozen at build time. Once in season, the decorations wait
 * for the browser to be idle, so they never compete with the page's own
 * first paint. Takes no props.
 *
 * @returns The decorations in December, otherwise `null`.
 */
export function ChristmasSeason(): React.JSX.Element | null {
  const inSeason = useSyncExternalStore(subscribe, () => isChristmasSeason(), () => false);
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    if (!inSeason) return;
    // Safari has no requestIdleCallback; a short timeout serves the same purpose.
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(() => setIdle(true), { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = globalThis.setTimeout(() => setIdle(true), 1500);
    return () => globalThis.clearTimeout(id);
  }, [inSeason]);

  return inSeason && idle ? <ChristmasDecor /> : null;
}
