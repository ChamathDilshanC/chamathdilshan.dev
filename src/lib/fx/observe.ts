/**
 * @file observe.ts
 * @description Viewport helpers: an IntersectionObserver wrapper that
 *              reports "in view" using the same visibility rule as the
 *              original runtime (visible height ÷ min(element, viewport)),
 *              plus a throttled scroll subscription.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { cancelFrame, frame } from "motion";
import type { Cleanup } from "./types";

const THRESHOLDS = Array.from({ length: 21 }, (_, i) => i / 20);

/**
 * Observes an element and reports enter / leave transitions.
 *
 * @param {Element} el - Element to observe.
 * @param {number} amount - Required visible fraction (0–1).
 * @param {(inView: boolean) => void} onChange - Called on every enter/leave.
 * @returns {Cleanup} Disconnects the observer.
 * @example
 * const stop = observeInView(el, 0.5, (v) => v && reveal());
 */
export function observeInView(el: Element, amount: number, onChange: (inView: boolean) => void): Cleanup {
  let inView = false;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const h = e.boundingClientRect.height;
        const visible = h === 0 ? e.isIntersecting : e.isIntersecting && e.intersectionRect.height / Math.min(h, window.innerHeight) >= amount;
        if (visible !== inView) {
          inView = visible;
          onChange(visible);
        }
      }
    },
    { threshold: THRESHOLDS },
  );
  io.observe(el);
  return () => io.disconnect();
}

/**
 * Calls `cb` once per animation frame while the page scrolls (and once
 * immediately), with the current scroll position.
 *
 * @param {(scrollY: number) => void} cb - Receives `window.scrollY`.
 * @returns {Cleanup} Removes listeners.
 */
export function onScrollFrame(cb: (scrollY: number) => void): Cleanup {
  const tick = () => cb(window.scrollY);
  const handler = () => frame.read(tick);
  window.addEventListener("scroll", handler, { passive: true });
  window.addEventListener("resize", handler);
  tick();
  return () => {
    window.removeEventListener("scroll", handler);
    window.removeEventListener("resize", handler);
    cancelFrame(tick);
  };
}

/**
 * Absolute document offset of an element (sum of `offsetTop`s), ignoring
 * transforms — identical to how the original runtime measures scroll targets.
 *
 * @param {HTMLElement} el - Element to measure.
 * @returns {number} Distance in px from the top of the document.
 */
export function documentTop(el: HTMLElement): number {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

/**
 * Whether the element participates in layout (not inside a hidden breakpoint).
 *
 * @param {Element} el - Element to test.
 * @returns {boolean} `true` when rendered.
 */
export function isRendered(el: Element): boolean {
  return (el as HTMLElement).getClientRects().length > 0;
}
