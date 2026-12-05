/**
 * @file variants.ts
 * @description Smart-component variant switching. Components (marker lines,
 *              buttons, nav links…) express their states as CSS variant
 *              classes (`framer-v-xxxx`) plus a `hover` class. Switching a
 *              class changes layout instantly, so we animate the change with
 *              a FLIP (First-Last-Invert-Play) pass over the component's
 *              descendants using the component's own transition.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { animate } from "motion";
import { getComponentVariants } from "../config";
import { observeInView } from "../observe";
import { toMotionTransition } from "../transition";
import type { Cleanup, FxTransition, VariantAppearConfig } from "../types";
import { applyVariantContent } from "./variant-content";

interface Snapshot {
  el: HTMLElement;
  rect: DOMRect;
  opacity: number;
}

/**
 * Captures geometry + opacity for a component and its descendants.
 *
 * @param {HTMLElement} root - Component root.
 * @returns {Snapshot[]} Measurements in DOM order.
 */
function snapshot(root: HTMLElement): Snapshot[] {
  const els = [root, ...Array.from(root.querySelectorAll<HTMLElement>("*"))].filter((e) => e instanceof HTMLElement);
  return els.map((el) => ({ el, rect: el.getBoundingClientRect(), opacity: Number(getComputedStyle(el).opacity) }));
}

/**
 * Applies a DOM mutation (class change) to a component and animates every
 * descendant from its old box to its new box.
 *
 * Only elements whose own box moved/resized are animated; parent transforms
 * are compensated so nested elements do not double-move.
 *
 * @param {HTMLElement} root - Component root element.
 * @param {() => void} mutate - Function performing the class change.
 * @param {FxTransition | null | undefined} transition - Transition to use.
 * @returns {void}
 */
export function flip(root: HTMLElement, mutate: () => void, transition: FxTransition | null | undefined): void {
  const before = snapshot(root);
  mutate();
  const options = toMotionTransition(transition ?? { type: "spring", duration: 0.4, bounce: 0.2 });
  const moved = new Map<HTMLElement, { dx: number; dy: number; sx: number; sy: number }>();
  for (const { el, rect, opacity } of before) {
    if (!el.isConnected) continue;
    const next = el.getBoundingClientRect();
    if (next.width === 0 && next.height === 0 && rect.width === 0 && rect.height === 0) continue;
    // compensate for the parent's own inversion
    const parent = el.parentElement ? moved.get(el.parentElement) : undefined;
    const dx = rect.left - next.left - (parent?.dx ?? 0);
    const dy = rect.top - next.top - (parent?.dy ?? 0);
    const sx = next.width > 0 ? rect.width / next.width : 1;
    const sy = next.height > 0 ? rect.height / next.height : 1;
    const nextOpacity = Number(getComputedStyle(el).opacity);
    const changed = Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5 || Math.abs(sx - 1) > 0.01 || Math.abs(sy - 1) > 0.01;
    if (changed) {
      moved.set(el, { dx: rect.left - next.left, dy: rect.top - next.top, sx, sy });
      el.style.transformOrigin = "0 0";
      animate(el, { x: [dx, 0], y: [dy, 0], scaleX: [sx, 1], scaleY: [sy, 1] }, options);
    }
    if (Math.abs(opacity - nextOpacity) > 0.01) animate(el, { opacity: [opacity, nextOpacity] }, options);
  }
}

/**
 * Switches a component element to another variant class with animation.
 *
 * @param {HTMLElement} root - Component root.
 * @param {string} component - Component id, e.g. `framer-rUASS`.
 * @param {string} from - Current variant class.
 * @param {string} to - Next variant class.
 * @returns {void}
 */
export function switchVariant(root: HTMLElement, component: string, from: string, to: string): void {
  if (from === to || !root.classList.contains(from)) return;
  const reg = getComponentVariants(component);
  flip(
    root,
    () => {
      root.classList.replace(from, to);
      applyVariantContent(root, component, to);
    },
    reg?.transition,
  );
}

/**
 * Initialises "variant appear" components: the obscured variant is shown
 * until the component scrolls into view, then it animates to the visible one.
 *
 * @param {HTMLElement} el - Component root with `data-fx-variant`.
 * @param {VariantAppearConfig} cfg - Parsed configuration.
 * @param {boolean} reduced - Reduced-motion mode: switch instantly.
 * @returns {Cleanup} Disconnects the observer.
 */
export function initVariantAppear(el: HTMLElement, cfg: VariantAppearConfig, reduced: boolean): Cleanup {
  if (!cfg.visible || !cfg.obscured) return () => undefined;
  // Ensure we start from the obscured state regardless of the server variant.
  const current = Array.from(el.classList).find((c) => c.startsWith("framer-v-"));
  if (current && current !== cfg.obscured) el.classList.replace(current, cfg.obscured);
  let shown = false;
  return observeInView(el, cfg.threshold, (inView) => {
    if (inView && !shown) {
      shown = true;
      if (reduced) {
        el.classList.replace(cfg.obscured, cfg.visible);
        applyVariantContent(el, cfg.component, cfg.visible);
      } else switchVariant(el, cfg.component, cfg.obscured, cfg.visible);
    } else if (!inView && shown && !cfg.once) {
      shown = false;
      switchVariant(el, cfg.component, cfg.visible, cfg.obscured);
    }
  });
}

/**
 * Adds a `hover` gesture class to components whose stylesheet defines hover
 * states (nav links, buttons), animating the change with FLIP.
 *
 * @param {HTMLElement} el - Component root with `data-fx-hover-variant`.
 * @param {string} component - Component id.
 * @returns {Cleanup} Removes listeners.
 */
export function initHoverVariant(el: HTMLElement, component: string): Cleanup {
  const transition = getComponentVariants(component)?.transition;
  const enter = () => flip(el, () => el.classList.add("hover"), transition);
  const leave = () => flip(el, () => el.classList.remove("hover"), transition);
  el.addEventListener("pointerenter", enter);
  el.addEventListener("pointerleave", leave);
  return () => {
    el.removeEventListener("pointerenter", enter);
    el.removeEventListener("pointerleave", leave);
  };
}
