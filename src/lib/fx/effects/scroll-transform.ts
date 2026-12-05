/**
 * @file scroll-transform.ts
 * @description Scroll-linked transforms. Values are interpolated between
 *              targets based on scroll position and then smoothed with an
 *              optional spring:
 *              - `onScroll`        → whole-page scroll progress (0 → 1)
 *              - `onScrollTarget`  → while a reference element scrolls past
 *              - `onInView`        → while the element itself enters the viewport
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { attachSpring, interpolate, motionValue, type SpringOptions } from "motion";
import { FxNode } from "../fx-node";
import { documentTop, onScrollFrame } from "../observe";
import { FX_KEYS, valueOf } from "../transition";
import type { Cleanup, FxTransition, ScrollTransformFx } from "../types";

/** Offset subtracted from target positions by the original runtime. */
const TARGET_OFFSET = 1;

/**
 * Converts a stored spring into `attachSpring` options.
 *
 * @param {FxTransition | undefined} s - Stored spring.
 * @returns {SpringOptions | null} Options, or `null` for an un-smoothed value.
 */
function springOptions(s: FxTransition | undefined): SpringOptions | null {
  if (!s) return null;
  if (s.durationBasedSpring === false) return { stiffness: s.stiffness, damping: s.damping, mass: s.mass, restDelta: 0.001 };
  return { visualDuration: s.duration, bounce: s.bounce, restDelta: 0.001 };
}

/**
 * Attaches a scroll-linked transform to an element.
 *
 * @param {HTMLElement} el - Target element.
 * @param {ScrollTransformFx} fx - Configuration.
 * @param {ParentNode} root - Scope used to resolve reference elements.
 * @returns {Cleanup} Detaches listeners and springs.
 * @throws {never} Missing reference elements simply disable the effect.
 */
export function initScrollTransform(el: HTMLElement, fx: ScrollTransformFx, root: ParentNode): Cleanup {
  const node = FxNode.for(el);
  const layer = node.layer("scrollTransform");
  const spring = springOptions(fx.spring);
  const raw = Object.fromEntries(FX_KEYS.map((k) => [k, motionValue(valueOf(fx.targets[0]?.target, k))]));
  const detach: Cleanup[] = [];
  for (const k of FX_KEYS) {
    layer[k].jump(raw[k].get());
    if (spring) detach.push(attachSpring(layer[k], raw[k], spring));
    else detach.push(raw[k].on("change", (v) => layer[k].set(v)));
  }

  // Resolve the reference element for `onScrollTarget` from the same breakpoint subtree.
  const scope = (el.closest(".ssr-variant") ?? root) as ParentNode;
  const refEl = (cls: string | undefined) => (cls ? (scope.querySelector(`.${cls}`) as HTMLElement | null) ?? (root.querySelector(`.${cls}`) as HTMLElement | null) : null);

  const update = (scrollY: number) => {
    let progress: number;
    let input: number[];
    if (fx.trigger === "onScrollTarget") {
      const ranges: number[] = [];
      for (const t of fx.targets) {
        const ref = refEl(t.ref);
        if (!ref) continue;
        const start = documentTop(ref) - TARGET_OFFSET - fx.viewportThreshold * window.innerHeight;
        ranges.push(Math.max(start, 0), Math.max(start + ref.clientHeight, 0));
      }
      if (ranges.length < 2) return;
      input = ranges;
      progress = scrollY;
    } else if (fx.trigger === "onInView") {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // offset ["start end", "end end"]
      progress = (vh - rect.top) / Math.max(rect.height, 1);
      input = [0, 1];
    } else {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress = max > 0 ? scrollY / max : 0;
      input = [0, 1];
    }
    const targets = fx.trigger === "onScrollTarget" ? fx.targets.slice(-2) : fx.targets;
    for (const k of FX_KEYS) {
      const out = targets.map((t) => valueOf(t.target, k));
      if (out.length !== input.length) continue;
      raw[k].set(interpolate(input, out)(progress));
    }
  };
  detach.push(onScrollFrame(update));
  return () => detach.forEach((d) => d());
}
