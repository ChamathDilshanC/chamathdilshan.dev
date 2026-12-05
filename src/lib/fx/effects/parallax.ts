/**
 * @file parallax.ts
 * @description Scroll-speed parallax. `speed` is a percentage of the page
 *              scroll speed: 100 = normal, < 100 = lags behind, > 100 = runs
 *              ahead. Formula: `y = -scrollY × (speed / 100 − 1)`.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { FxNode } from "../fx-node";
import { documentTop, onScrollFrame } from "../observe";
import type { Cleanup, ParallaxFx } from "../types";

/**
 * Computes the parallax offset for a scroll position.
 *
 * @param {number} scrollY - Current page scroll.
 * @param {number} top - Element document top (used when `adjustPosition`).
 * @param {ParallaxFx} fx - Parallax configuration.
 * @returns {number} Vertical offset in px.
 * @example
 * parallaxOffset(100, 0, { speed: 80, offset: 0, adjustPosition: false }); // 20
 */
export function parallaxOffset(scrollY: number, top: number, fx: ParallaxFx): number {
  const factor = fx.speed / 100 - 1;
  return (fx.adjustPosition ? (top - fx.offset) * factor : 0) - scrollY * factor;
}

/**
 * Attaches scroll parallax to an element.
 *
 * @param {HTMLElement} el - Target element.
 * @param {ParallaxFx} fx - Parallax configuration.
 * @returns {Cleanup} Detaches the scroll listener.
 */
export function initParallax(el: HTMLElement, fx: ParallaxFx): Cleanup {
  const node = FxNode.for(el);
  const layer = node.layer("parallax");
  const top = fx.adjustPosition ? documentTop(el) : 0;
  return onScrollFrame((y) => layer.y.set(parallaxOffset(y, top, fx)));
}
