/**
 * @file index.ts
 * @description Entry point of the effects runtime. Scans the DOM for
 *              `data-fx*` hooks emitted by the section markup and attaches
 *              the matching effect modules for the active breakpoint.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { getElementFx } from "./config";
import { initAppear } from "./effects/appear";
import { initContactForms } from "./effects/contact-form";
import { initFitText } from "./effects/fit-text";
import { initHover } from "./effects/hover";
import { initImageFadeIn } from "./effects/image-fade";
import { initLoop } from "./effects/loop";
import { initParallax } from "./effects/parallax";
import { initPhoneMenu, isPhoneMenuItem } from "./effects/phone-menu";
import { initScrollTransform } from "./effects/scroll-transform";
import { initScrollTextReveal } from "./effects/scroll-text-reveal";
import { initScrollToTop } from "./effects/scroll-to-top";
import { initShareButtons } from "./effects/share-buttons";
import { initStrokeDraw } from "./effects/stroke-draw";
import { initStyleAppear } from "./effects/style-appear";
import { initTextReveal } from "./effects/text-reveal";
import { initTickers } from "./effects/ticker";
import { initHoverVariant, initVariantAppear } from "./effects/variants";
import { isRendered } from "./observe";
import type { Breakpoint, Cleanup, VariantAppearConfig } from "./types";

export { getBreakpoint, onBreakpointChange, prefersReducedMotion } from "./breakpoints";
export { setPageFxData } from "./config";
export type { Breakpoint, FxData } from "./types";

/**
 * Attaches every effect found inside `root`.
 *
 * Elements that are not rendered at the current breakpoint (inside a hidden
 * layout variant) are skipped so no work is spent on invisible markup.
 *
 * @param {ParentNode} root - Subtree to scan (usually `document`).
 * @param {Breakpoint} bp - Active breakpoint.
 * @param {boolean} reduced - Honour `prefers-reduced-motion`.
 * @returns {Cleanup} Detaches every effect.
 * @example
 * const cleanup = initEffects(document, getBreakpoint(), prefersReducedMotion());
 * // later…
 * cleanup();
 */
export function initEffects(root: ParentNode, bp: Breakpoint, reduced: boolean): Cleanup {
  const cleanups: Cleanup[] = [initFitText(root), initAppear(root, bp, reduced), initImageFadeIn(root), initStrokeDraw(root, reduced), initScrollToTop(root), initScrollTextReveal(root, reduced)];

  cleanups.push(initPhoneMenu(root, reduced), initContactForms(root, bp), initShareButtons(root, reduced), initTickers(root, reduced));

  root.querySelectorAll<HTMLElement>("[data-fx]").forEach((el) => {
    // Phone menu links are animated by the menu itself when it opens.
    if (!isRendered(el) || isPhoneMenuItem(el)) return;
    const fx = getElementFx(el.dataset.fx ?? "", bp);
    if (!fx) return;
    if (fx.text) cleanups.push(initTextReveal(el, fx.text, reduced));
    if (fx.styleAppear) cleanups.push(initStyleAppear(el, fx.styleAppear, reduced));
    if (reduced) return;
    if (fx.parallax) cleanups.push(initParallax(el, fx.parallax));
    if (fx.scrollTransform) cleanups.push(initScrollTransform(el, fx.scrollTransform, root));
    if (fx.loop) cleanups.push(initLoop(el, fx.loop));
    if (fx.hover) cleanups.push(initHover(el, fx.hover));
  });

  root.querySelectorAll<HTMLElement>("[data-fx-variant]").forEach((el) => {
    if (!isRendered(el)) return;
    try {
      const cfg = JSON.parse(el.dataset.fxVariant ?? "") as VariantAppearConfig;
      cleanups.push(initVariantAppear(el, cfg, reduced));
    } catch {
      /* malformed config – leave the component static */
    }
  });

  root.querySelectorAll<HTMLElement>("[data-fx-hover-variant]").forEach((el) => {
    // Form submit buttons manage their own hover state (contact-form.ts).
    if (!isRendered(el) || reduced || el.closest("form[data-framer-form]")) return;
    cleanups.push(initHoverVariant(el, el.dataset.fxHoverVariant ?? ""));
  });

  return () => cleanups.forEach((c) => c());
}
