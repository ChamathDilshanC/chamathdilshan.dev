/**
 * @file loop.ts
 * @description Infinite loop effects (e.g. slowly rotating circular text or
 *              pulsing markers). Mirror mode plays forward then backward.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { FxNode } from "../fx-node";
import { observeInView } from "../observe";
import type { Cleanup, LoopFx } from "../types";

const wait = (s: number) => new Promise<void>((r) => setTimeout(r, s * 1000));

/** Transform channels of a loop target and their resting values. */
const MOTION: Array<[keyof LoopFx["loop"], number]> = [["x", 0], ["y", 0], ["scale", 1], ["rotate", 0], ["rotateX", 0], ["rotateY", 0], ["skewX", 0], ["skewY", 0]];

/**
 * Attaches a looping animation.
 *
 * @param {HTMLElement} el - Target element.
 * @param {LoopFx} fx - Loop configuration.
 * @returns {Cleanup} Stops the loop.
 * @example
 * initLoop(el, { loop: { rotate: 360 }, repeatDelay: 0, pauseOffscreen: true });
 */
export function initLoop(el: HTMLElement, fx: LoopFx): Cleanup {
  const node = FxNode.for(el);
  let running = false;
  let alive = true;
  let forward = true;
  // A loop that moves its element is written by script every frame (the
  // rotating emblem ring is an SVG text path), and Chrome repaints such an
  // element each frame unless it has its own layer. Promote it while it runs,
  // so the GPU turns a cached picture instead of the main thread repainting.
  const moves = MOTION.some(([key, rest]) => typeof fx.loop[key] === "number" && fx.loop[key] !== rest);
  const restingWillChange = el.style.willChange;

  const run = async () => {
    if (running) return;
    running = true;
    if (moves) el.style.willChange = "transform";
    while (running && alive) {
      const mirror = fx.repeatType === "mirror";
      if (!mirror || forward) {
        if (!mirror) node.set("loop", undefined);
        await node.to("loop", fx.loop, fx.transition);
      } else {
        await node.to("loop", undefined, fx.transition);
      }
      forward = !forward;
      if (fx.repeatDelay) await wait(fx.repeatDelay);
    }
    // Paused (off screen or hidden tab) and not restarted meanwhile.
    if (moves && !running) el.style.willChange = restingWillChange;
  };
  const halt = () => {
    running = false;
  };

  const stopObserver = fx.pauseOffscreen ? observeInView(el, 0, (v) => (v ? void run() : halt())) : (void run(), () => undefined);
  const onVisibility = () => (document.hidden ? halt() : fx.pauseOffscreen || void run());
  document.addEventListener("visibilitychange", onVisibility);
  return () => {
    alive = false;
    halt();
    stopObserver();
    document.removeEventListener("visibilitychange", onVisibility);
    node.stop();
  };
}
