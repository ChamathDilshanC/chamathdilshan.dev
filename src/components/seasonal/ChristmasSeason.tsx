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
 * for the page's `load` event and then for the browser to be idle, so they
 * never compete with the page's own loading. Takes no props.
 *
 * @returns The decorations in December, otherwise `null`.
 */
export function ChristmasSeason(): React.JSX.Element | null {
  const inSeason = useSyncExternalStore(subscribe, () => isChristmasSeason(), () => false);
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    if (!inSeason) return;
    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;
    // Start only once the page itself has finished loading, then wait for
    // the browser to be idle: the decorations' files (player, wasm and the
    // animations, about 1.3 MB) must never compete with the page's own
    // scripts, images and first paint.
    const whenIdle = () => {
      // Safari has no requestIdleCallback; a short timeout serves the same purpose.
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(() => setIdle(true), { timeout: 4000 });
      } else {
        timerId = setTimeout(() => setIdle(true), 1500);
      }
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    return () => {
      window.removeEventListener("load", whenIdle);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      clearTimeout(timerId);
    };
  }, [inSeason]);

  return inSeason && idle ? <ChristmasDecor /> : null;
}
