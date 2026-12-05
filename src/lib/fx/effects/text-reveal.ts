/**
 * @file text-reveal.ts
 * @description Token-by-token text reveals. The server markup already splits
 *              text into word / character `<span>` tokens with their initial
 *              (hidden) style; this module animates them to rest with a
 *              stagger. "line" mode groups character tokens by visual line.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { animate, type AnimationPlaybackControls, type DOMKeyframesDefinition } from "motion";
import { observeInView } from "../observe";
import { toMotionTransition } from "../transition";
import type { Cleanup, TextFx } from "../types";

/** Selector for the pre-split tokens emitted in the markup. */
const TOKEN_SELECTOR = 'span[style*="inline-block"][style*="transform"]';

/**
 * Builds from→to keyframes for a token.
 *
 * @param {TextFx} fx - Text effect configuration.
 * @returns {DOMKeyframesDefinition} Keyframes accepted by `animate()`.
 */
function keyframes(fx: TextFx): DOMKeyframesDefinition {
  const e = fx.effect;
  const kf: DOMKeyframesDefinition = {
    opacity: [e.opacity ?? 1, 1],
    x: [e.x ?? 0, 0],
    y: [e.y ?? 0, 0],
    scale: [e.scale ?? 1, 1],
    rotate: [e.rotate ?? 0, 0],
  };
  if (e.rotateX) kf.rotateX = [e.rotateX, 0];
  if (e.rotateY) kf.rotateY = [e.rotateY, 0];
  if (e.filter) kf.filter = [e.filter, "blur(0px)"];
  return kf;
}

/**
 * Groups tokens into stagger indices according to the tokenization mode.
 *
 * @param {HTMLElement[]} tokens - Token spans in DOM order.
 * @param {TextFx["tokenization"]} mode - word | character | line.
 * @returns {number[]} Stagger index per token.
 */
function staggerIndices(tokens: HTMLElement[], mode: TextFx["tokenization"]): number[] {
  if (mode !== "line") return tokens.map((_, i) => i);
  let line = -1;
  let lastTop = Number.NEGATIVE_INFINITY;
  return tokens.map((t) => {
    const top = t.offsetTop;
    if (Math.abs(top - lastTop) > 2) {
      line += 1;
      lastTop = top;
    }
    return line;
  });
}

/**
 * Attaches a text reveal to a rich-text element.
 *
 * @param {HTMLElement} el - Element containing the token spans.
 * @param {TextFx} fx - Effect configuration.
 * @param {boolean} reduced - Reduced-motion mode: show text immediately.
 * @returns {Cleanup} Stops animations and observers.
 * @example
 * initTextReveal(el, { type: "appear", trigger: "onInView", tokenization: "word", effect: { opacity: 0, y: 40 }, transition: { duration: 1.2, delay: 0.02 } }, false);
 */
export function initTextReveal(el: HTMLElement, fx: TextFx, reduced: boolean): Cleanup {
  const tokens = Array.from(el.querySelectorAll<HTMLElement>(TOKEN_SELECTOR));
  if (!tokens.length) return () => undefined;
  const running: AnimationPlaybackControls[] = [];

  const play = () => {
    if (reduced) {
      tokens.forEach((t) => {
        t.style.opacity = "1";
        t.style.transform = "none";
        t.style.filter = "none";
      });
      return;
    }
    const kf = keyframes(fx);
    const stagger = fx.transition.delay ?? 0;
    const indices = staggerIndices(tokens, fx.tokenization);
    tokens.forEach((t, i) => {
      const options = toMotionTransition({ ...fx.transition, delay: 0 }, (fx.startDelay ?? 0) + indices[i] * stagger);
      running.push(animate(t, kf, options));
    });
  };

  if (fx.trigger === "onMount") {
    play();
    return () => running.forEach((r) => r.stop());
  }
  let played = false;
  const stop = observeInView(el, fx.threshold ?? 0, (inView) => {
    if (!inView || played) return;
    played = true;
    play();
  });
  return () => {
    stop();
    running.forEach((r) => r.stop());
  };
}
