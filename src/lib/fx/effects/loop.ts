/**
 * @file loop.ts
 * @description Infinite loop effects (e.g. slowly rotating circular text or
 *              pulsing markers). Mirror mode plays forward then backward.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { FxNode } from "../fx-node";
import { observeInView } from "../observe";
import type { Cleanup, LoopFx } from "../types";

const wait = (s: number) => new Promise<void>((r) => setTimeout(r, s * 1000));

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

  const run = async () => {
    if (running) return;
    running = true;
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
