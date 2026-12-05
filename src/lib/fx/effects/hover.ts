/**
 * @file hover.ts
 * @description `whileHover` style effects (subtle lift / scale on icons and
 *              links) driven through the shared FxNode "hover" layer.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { FxNode } from "../fx-node";
import type { Cleanup, FxTarget } from "../types";

/**
 * Animates an element to `target` while hovered and back on leave.
 *
 * @param {HTMLElement} el - Target element.
 * @param {FxTarget} target - Hover state (with optional transition).
 * @returns {Cleanup} Removes listeners.
 * @example
 * initHover(el, { scale: 1.05, transition: { type: "spring", duration: 0.4, bounce: 0.2 } });
 */
export function initHover(el: HTMLElement, target: FxTarget): Cleanup {
  const node = FxNode.for(el);
  const enter = () => void node.to("hover", target, target.transition);
  const leave = () => void node.to("hover", undefined, target.transition);
  el.addEventListener("pointerenter", enter);
  el.addEventListener("pointerleave", leave);
  return () => {
    el.removeEventListener("pointerenter", enter);
    el.removeEventListener("pointerleave", leave);
  };
}
