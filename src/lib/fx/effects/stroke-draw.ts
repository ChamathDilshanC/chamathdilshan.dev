/**
 * @file stroke-draw.ts
 * @description "Stroke effect" of Framer SVG icons: on mount the path is
 *              drawn in by animating `stroke-dashoffset` from the path's
 *              total length down to 0 (Framer's `pathLengthTransition`).
 *              The server markup ships the icon in its undrawn state.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { animate } from "motion";
import type { Cleanup } from "../types";

/** Tween used to draw one icon. */
export interface StrokeTransition {
  /** Seconds before drawing starts. */
  delay: number;
  /** Seconds to draw the whole path. */
  duration: number;
  /** Cubic-bezier easing. */
  ease: [number, number, number, number];
}

/** Icon component class → draw transition (from the original icon modules). */
const ICON_TRANSITIONS: Record<string, StrokeTransition> = {
  /** Footer "back to top" arrow. */
  "framer-P6wnT": { delay: 0.1, duration: 3, ease: [0.44, 0, 0.56, 1] },
  /** Work Types "Arrow Right" (injected by variant-content). */
  "framer-S1bqu": { delay: 0, duration: 1.5, ease: [0.44, 0, 0.56, 1] },
};

/**
 * Draws a dashed path in.
 *
 * @param {SVGPathElement} path - Path with `stroke-dasharray` set to its length.
 * @param {number} length - Total path length.
 * @param {StrokeTransition} transition - Draw tween.
 * @returns {() => void} Stops the animation.
 * @example
 * drawStroke(path, 27.93, { delay: 0, duration: 1.5, ease: [0.44, 0, 0.56, 1] });
 */
export function drawStroke(path: SVGPathElement, length: number, transition: StrokeTransition): () => void {
  path.setAttribute("stroke-dashoffset", String(length));
  const controls = animate(length, 0, {
    ...transition,
    onUpdate: (v) => path.setAttribute("stroke-dashoffset", String(v)),
  });
  return () => controls.stop();
}

/**
 * Returns the draw transition registered for an icon `<svg>`.
 *
 * @param {Element} svg - Icon root.
 * @returns {StrokeTransition | undefined} Transition, if the icon is known.
 */
export function iconTransition(svg: Element): StrokeTransition | undefined {
  for (const cls of Array.from(svg.classList)) if (ICON_TRANSITIONS[cls]) return ICON_TRANSITIONS[cls];
  return undefined;
}

/**
 * Draws in every registered icon found in `root` (server-rendered undrawn).
 *
 * @param {ParentNode} root - Subtree to scan.
 * @param {boolean} reduced - Reduced motion: show the icons fully drawn.
 * @returns {Cleanup} Stops running animations.
 */
export function initStrokeDraw(root: ParentNode, reduced: boolean): Cleanup {
  const stops: Array<() => void> = [];
  root.querySelectorAll<SVGPathElement>("svg path[stroke-dasharray]").forEach((path) => {
    const svg = path.ownerSVGElement;
    const transition = svg && iconTransition(svg);
    if (!transition) return;
    const length = parseFloat(path.getAttribute("stroke-dasharray") ?? "");
    if (!length) return;
    if (reduced) path.setAttribute("stroke-dashoffset", "0");
    else stops.push(drawStroke(path, length, transition));
  });
  return () => stops.forEach((s) => s());
}
