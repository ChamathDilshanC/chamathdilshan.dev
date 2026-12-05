/**
 * @file fit-text.ts
 * @description Keeps "fit text" headings (an `<svg viewBox>` holding a
 *              `foreignObject.framer-fit-text`) exactly as wide as their box
 *              when the text comes from the CMS. The original pages sized each
 *              viewBox to one fixed string; here the text's natural width is
 *              measured once the web fonts are ready and the viewBox width is
 *              set to it, so any string scales to fill the same box.
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */

import type { Cleanup } from "../types";

/**
 * Sets one fit-text SVG's viewBox width to its text's natural width.
 *
 * @param svg - The `<svg>` element that holds the fit-text foreignObject.
 */
function fit(svg: SVGSVGElement): void {
  const text = svg.querySelector<HTMLElement>("foreignObject.framer-fit-text > *");
  const box = svg.viewBox.baseVal;
  if (!text || !box || box.height === 0) return;
  // Measure without wrapping: max-content gives the width the text wants, in
  // the foreignObject's own units (the viewBox's), unaffected by SVG scaling.
  const previous = text.style.width;
  text.style.width = "max-content";
  const width = text.offsetWidth;
  text.style.width = previous;
  if (width > 0 && Math.abs(width - box.width) > 0.5) svg.setAttribute("viewBox", `0 0 ${width} ${box.height}`);
}

/**
 * Fits every fit-text heading under `root`, after the fonts have loaded.
 *
 * @param root - Element (or document) to search.
 * @returns Cleanup that stops a pending fit.
 * @example
 * const stop = initFitText(document);
 */
export function initFitText(root: ParentNode): Cleanup {
  let cancelled = false;
  const run = () => {
    if (cancelled) return;
    root.querySelectorAll<SVGSVGElement>("svg:has(> foreignObject.framer-fit-text)").forEach(fit);
  };
  if (typeof document !== "undefined" && document.fonts?.ready) void document.fonts.ready.then(run);
  else run();
  return () => {
    cancelled = true;
  };
}
