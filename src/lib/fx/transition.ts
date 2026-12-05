/**
 * @file transition.ts
 * @description Converts stored transition descriptors into `motion`
 *              transition options and provides identity target values.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import type { Transition } from "motion";
import type { FxTarget, FxTransition } from "./types";

/** Every numeric property the runtime knows how to animate. */
export const FX_KEYS = ["opacity", "x", "y", "scale", "rotate", "rotateX", "rotateY", "skewX", "skewY"] as const;

/** A single animatable numeric key. */
export type FxKey = (typeof FX_KEYS)[number];

/** Identity ("at rest") values for every animatable key. */
export const IDENTITY: Record<FxKey, number> = {
  opacity: 1,
  x: 0,
  y: 0,
  scale: 1,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  skewX: 0,
  skewY: 0,
};

/**
 * Converts a stored transition to `motion` options.
 *
 * Duration-based springs map to `{ duration, bounce }`; physical springs
 * (`durationBasedSpring: false`) map to `{ stiffness, damping, mass }`.
 *
 * @param {FxTransition | undefined} t - Stored transition (may be undefined).
 * @param {number} [extraDelay=0] - Additional delay in seconds (e.g. stagger).
 * @returns {Transition} A transition accepted by `animate()`.
 * @example
 * animate(value, 1, toMotionTransition({ type: "tween", duration: 1, ease: [0, 0, 1, 1] }));
 */
export function toMotionTransition(t: FxTransition | undefined, extraDelay = 0): Transition {
  if (!t) return { type: "spring", duration: 0.4, bounce: 0.2, delay: extraDelay };
  const delay = (t.delay ?? 0) + extraDelay;
  if (t.type === "spring") {
    if (t.durationBasedSpring === false) {
      return { type: "spring", stiffness: t.stiffness, damping: t.damping, mass: t.mass, delay };
    }
    return { type: "spring", duration: t.duration ?? 0.4, bounce: t.bounce ?? 0.2, delay };
  }
  return {
    type: "tween",
    duration: t.duration ?? 0.3,
    ease: (t.ease as Transition["ease"]) ?? "easeOut",
    delay,
  };
}

/**
 * Picks a numeric key from a target, falling back to identity.
 *
 * @param {FxTarget | undefined} target - Source target.
 * @param {FxKey} key - Property to read.
 * @returns {number} The value for `key`.
 */
export function valueOf(target: FxTarget | undefined, key: FxKey): number {
  const v = target?.[key];
  return typeof v === "number" ? v : IDENTITY[key];
}
