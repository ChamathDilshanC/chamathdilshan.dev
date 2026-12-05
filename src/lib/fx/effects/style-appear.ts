/**
 * @file style-appear.ts
 * @description In-view reveals ("animate when the layer enters the
 *              viewport") and scroll-direction reveals (e.g. show while
 *              scrolling down, hide while scrolling up).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { FxNode } from "../fx-node";
import { observeInView, onScrollFrame } from "../observe";
import type { Cleanup, StyleAppearFx } from "../types";

/** Minimum scroll delta (px) before a direction change is acted upon. */
const DIRECTION_TOLERANCE = 4;

/**
 * Attaches an in-view / scroll-direction reveal to an element.
 *
 * Behaviour:
 * - The element starts at `enter` (identity when absent).
 * - Entering the viewport by `threshold` animates to rest using `transition`.
 * - Leaving animates to `exit` unless `animateOnce` is set.
 * - With `scrollDirection`, scrolling in that direction animates to its
 *   `target`; scrolling the other way returns to rest.
 *
 * @param {HTMLElement} el - Target element.
 * @param {StyleAppearFx} fx - Effect configuration.
 * @param {boolean} reduced - Reduced-motion mode: jump to rest.
 * @returns {Cleanup} Detaches observers.
 * @example
 * initStyleAppear(el, { enter: { opacity: 0, y: 40 }, animateOnce: true, threshold: 0.5 }, false);
 */
export function initStyleAppear(el: HTMLElement, fx: StyleAppearFx, reduced: boolean): Cleanup {
  const node = FxNode.for(el);
  if (reduced) {
    node.set("styleAppear", undefined);
    return () => node.stop();
  }

  if (fx.scrollDirection) {
    node.set("styleAppear", fx.enter);
    const { direction, target } = fx.scrollDirection;
    let last = window.scrollY;
    let anchor = last;
    let lastDir: "up" | "down" | undefined;
    let current: "target" | "rest" | undefined;
    let done = false;
    const stop = onScrollFrame((y) => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (done || y < 0 || y > max) return;
      const dir = y < last ? "up" : "down";
      last = y;
      if (dir !== lastDir) {
        lastDir = dir;
        anchor = y;
        return;
      }
      if (Math.abs(y - anchor) < DIRECTION_TOLERANCE) return;
      const next = dir === direction ? "target" : "rest";
      if (next === current) return;
      current = next;
      void node.to("styleAppear", next === "target" ? target : undefined, fx.transition);
      if (fx.animateOnce && next === "target") done = true;
    });
    return () => {
      stop();
      node.stop();
    };
  }

  node.set("styleAppear", fx.enter);
  let played = false;
  const stop = observeInView(el, fx.threshold ?? 0, (inView) => {
    if (inView) {
      if (fx.animateOnce && played) return;
      played = true;
      void node.to("styleAppear", undefined, fx.transition);
    } else if (!fx.animateOnce) {
      void node.to("styleAppear", fx.exit, fx.exit?.transition ?? fx.transition);
    }
  });
  return () => {
    stop();
    node.stop();
  };
}
