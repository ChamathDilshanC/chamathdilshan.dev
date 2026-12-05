/**
 * @file appear.ts
 * @description Load-time ("appear") animations: elements carrying
 *              `data-framer-appear-id` animate from their initial state to
 *              rest as soon as the page mounts (hero type slides, nav drop).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { getAppear } from "../config";
import { FxNode } from "../fx-node";
import type { Breakpoint, Cleanup } from "../types";

/**
 * Starts every appear animation within `root`.
 *
 * @param {ParentNode} root - Subtree to scan.
 * @param {Breakpoint} bp - Active breakpoint.
 * @param {boolean} reduced - When true, elements jump straight to rest.
 * @returns {Cleanup} Stops all started animations.
 * @example
 * const stop = initAppear(document, "desktop", false);
 */
export function initAppear(root: ParentNode, bp: Breakpoint, reduced: boolean): Cleanup {
  const nodes: FxNode[] = [];
  root.querySelectorAll<HTMLElement>("[data-framer-appear-id]").forEach((el) => {
    const def = getAppear(el.dataset.framerAppearId ?? "", bp);
    if (!def) return;
    const node = FxNode.for(el);
    nodes.push(node);
    // Appear animations play once per element, like the original: elements
    // that survive a client-side navigation (navigation bar, footer) or a
    // breakpoint change are snapped to their resting state instead.
    if (reduced || el.dataset.fxAppeared === "1") {
      node.set("appear", def.animate);
      return;
    }
    el.dataset.fxAppeared = "1";
    node.set("appear", def.initial);
    void node.to("appear", def.animate, def.animate.transition);
  });
  return () => nodes.forEach((n) => n.stop());
}
