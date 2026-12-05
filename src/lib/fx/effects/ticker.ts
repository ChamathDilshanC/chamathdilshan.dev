/**
 * @file ticker.ts
 * @description Ticker (marquee) effect for elements tagged with
 *              `data-fx-ticker` (e.g. the giant "404" numerals). The
 *              server-rendered list is shown, its items are cloned until the
 *              track can loop seamlessly, and the track scrolls at a
 *              constant velocity like the original ticker effect.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { frame, cancelFrame } from "motion";
import type { Cleanup } from "../types";

/** Ticker settings serialised into `data-fx-ticker`. */
export interface TickerConfig {
  /** Speed in px / s. */
  velocity: number;
  /** Gap between items in px. */
  gap: number;
  /** Scroll direction of the track. */
  direction: "left" | "right" | "top" | "bottom";
}

/**
 * Starts one ticker.
 *
 * @param {HTMLElement} host - Element carrying `data-fx-ticker`; its first `<ul>` is the track.
 * @param {TickerConfig} cfg - Ticker settings.
 * @param {boolean} reduced - Reduced motion: show the items without scrolling.
 * @returns {Cleanup} Stops the loop and removes the clones.
 */
function attach(host: HTMLElement, cfg: TickerConfig, reduced: boolean): Cleanup {
  const track = host.querySelector<HTMLElement>(":scope > ul");
  if (!track) return () => undefined;
  track.style.opacity = "1";
  track.style.transform = "none";
  if (reduced) return () => undefined;

  const vertical = cfg.direction === "top" || cfg.direction === "bottom";
  const sign = cfg.direction === "right" || cfg.direction === "bottom" ? 1 : -1;
  const originals = Array.from(track.children) as HTMLElement[];
  const clones: HTMLElement[] = [];
  const size = (el: HTMLElement) => (vertical ? el.offsetHeight : el.offsetWidth);
  // Length of one full set of items (including the gap after it).
  const setLength = () => originals.reduce((sum, li) => sum + size(li) + cfg.gap, 0);

  /** Clones the item set until the track covers the viewport plus one set. */
  const fill = () => {
    const needed = size(host) + setLength();
    let length = setLength();
    while (length < needed && length > 0) {
      for (const li of originals) {
        const c = li.cloneNode(true) as HTMLElement;
        c.setAttribute("aria-hidden", "true");
        c.dataset.fxInserted = "";
        track.appendChild(c);
        clones.push(c);
      }
      length += setLength();
    }
  };
  fill();

  let offset = 0;
  let last = performance.now();
  let visible = true;
  const tick = ({ timestamp }: { timestamp: number }) => {
    const dt = Math.min(timestamp - last, 100) / 1000;
    last = timestamp;
    if (!visible) return;
    const loop = setLength();
    if (loop <= 0) return;
    offset = (offset + cfg.velocity * dt) % loop;
    // Leftward / upward tracks move negative; the opposite directions start one set earlier.
    const pos = sign < 0 ? -offset : offset - loop;
    track.style.transform = vertical ? `translateY(${pos}px)` : `translateX(${pos}px)`;
  };
  frame.update(tick, true);

  // Pause off-screen so hidden tickers cost nothing.
  const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
  io.observe(host);
  const onResize = () => fill();
  window.addEventListener("resize", onResize);

  return () => {
    cancelFrame(tick);
    io.disconnect();
    window.removeEventListener("resize", onResize);
    clones.forEach((c) => c.remove());
  };
}

/**
 * Initialises every ticker inside `root`.
 *
 * @param {ParentNode} root - Subtree to scan.
 * @param {boolean} reduced - Reduced-motion mode.
 * @returns {Cleanup} Stops every ticker.
 * @example
 * const stop = initTickers(document, false);
 */
export function initTickers(root: ParentNode, reduced: boolean): Cleanup {
  const cleanups: Cleanup[] = [];
  root.querySelectorAll<HTMLElement>("[data-fx-ticker]").forEach((host) => {
    try {
      cleanups.push(attach(host, JSON.parse(host.dataset.fxTicker ?? "") as TickerConfig, reduced));
    } catch {
      /* malformed config – leave the list static */
    }
  });
  return () => cleanups.forEach((c) => c());
}
