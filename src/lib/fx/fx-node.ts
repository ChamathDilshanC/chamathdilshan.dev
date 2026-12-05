/**
 * @file fx-node.ts
 * @description Layered style compositor. Several independent effects can
 *              drive the same element (e.g. a load-in slide *and* scroll
 *              parallax). Each effect owns a "layer" of motion values; the
 *              node composes all layers into one transform/opacity per frame.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { animate, cancelFrame, frame, motionValue, type AnimationPlaybackControls, type MotionValue } from "motion";
import { FX_KEYS, IDENTITY, toMotionTransition, valueOf, type FxKey } from "./transition";
import type { FxTarget, FxTransition } from "./types";

/** Names of the layers an element can carry. */
export type LayerName = "appear" | "styleAppear" | "scrollTransform" | "loop" | "parallax" | "hover";

type Layer = Record<FxKey, MotionValue<number>>;

const nodes = new WeakMap<HTMLElement | SVGElement, FxNode>();

/**
 * Composes multiple animation layers onto a single DOM element.
 *
 * Composition rules: translations, rotations and skews are summed; scale and
 * opacity are multiplied. This mirrors how independent effects stack in the
 * original runtime closely enough to be visually identical.
 */
export class FxNode {
  private readonly layers = new Map<LayerName, Layer>();
  private readonly running = new Set<AnimationPlaybackControls>();
  private filter: string | null = null;
  private scheduled = false;
  private ownsTransform = false;
  private ownsOpacity = false;
  /**
   * Percentage translation that positions the element (e.g. Framer's
   * `translate(-50%, -50%)` centring for `left: 50%; top: 50%` layers). The
   * original runtime prepends it to every animated transform, so it is read
   * once from the server-rendered style and kept in front of the layers.
   */
  private readonly base: string;

  /**
   * @param {HTMLElement | SVGElement} el - The element whose inline style is controlled.
   */
  constructor(private readonly el: HTMLElement | SVGElement) {
    this.base = /^\s*(translate[XY]?\([^)]*%[^)]*\))/.exec(el.style.transform)?.[1] ?? "";
  }

  /**
   * Returns the shared node for an element, creating it on first use.
   *
   * @param {HTMLElement | SVGElement} el - Target element.
   * @returns {FxNode} The node bound to `el`.
   * @example
   * FxNode.for(el).set("appear", { opacity: 0 });
   */
  static for(el: HTMLElement | SVGElement): FxNode {
    let n = nodes.get(el);
    if (!n) {
      n = new FxNode(el);
      nodes.set(el, n);
    }
    return n;
  }

  /**
   * Gets (or lazily creates) a layer initialised to identity.
   *
   * @param {LayerName} name - Layer name.
   * @returns {Layer} Motion values for each key.
   */
  layer(name: LayerName): Layer {
    let l = this.layers.get(name);
    if (!l) {
      l = {} as Layer;
      for (const k of FX_KEYS) {
        const mv = motionValue(IDENTITY[k]);
        mv.on("change", () => this.schedule());
        l[k] = mv;
      }
      this.layers.set(name, l);
    }
    return l;
  }

  /**
   * Instantly sets values on a layer (no animation).
   *
   * @param {LayerName} name - Layer to write to.
   * @param {FxTarget | undefined} target - Values; missing keys reset to identity.
   * @returns {void}
   */
  set(name: LayerName, target: FxTarget | undefined): void {
    const l = this.layer(name);
    for (const k of FX_KEYS) l[k].jump(valueOf(target, k));
    this.claim(target);
    if (target?.filter !== undefined) this.filter = target.filter;
    this.schedule();
  }

  /**
   * Animates a layer towards a target.
   *
   * @param {LayerName} name - Layer to animate.
   * @param {FxTarget | undefined} target - Destination values (identity for missing keys).
   * @param {FxTransition | undefined} transition - Transition to use.
   * @param {number} [extraDelay=0] - Extra delay in seconds.
   * @returns {Promise<void>} Resolves when every key has finished.
   * @throws {never} Animation failures are swallowed so effects never break rendering.
   */
  async to(name: LayerName, target: FxTarget | undefined, transition: FxTransition | undefined, extraDelay = 0): Promise<void> {
    const l = this.layer(name);
    this.claim(target);
    const options = toMotionTransition(transition ?? target?.transition, extraDelay);
    const jobs = FX_KEYS.map((k) => {
      const dest = valueOf(target, k);
      if (l[k].get() === dest) return Promise.resolve();
      l[k].stop();
      const ctrl = animate(l[k], dest, k === "scale" ? { ...options, restDelta: 0.001 } : options);
      this.running.add(ctrl);
      return ctrl.finished.then(() => void this.running.delete(ctrl)).catch(() => undefined);
    });
    if (target?.filter !== undefined) this.filter = target.filter;
    await Promise.all(jobs);
  }

  /**
   * Takes ownership of `transform` / `opacity` as soon as an effect targets a
   * non-identity value. Ownership must not depend on the composed value at
   * render time: a layer that jumps away from identity and back within one
   * frame (e.g. an appear animation restarted by React's development
   * double-invocation) would otherwise leave the server-rendered initial
   * inline style (`opacity: 0.001`) on screen.
   *
   * @param {FxTarget | undefined} target - Values about to be applied.
   * @returns {void}
   */
  private claim(target: FxTarget | undefined): void {
    for (const k of FX_KEYS) {
      if (valueOf(target, k) === IDENTITY[k]) continue;
      if (k === "opacity") this.ownsOpacity = true;
      else this.ownsTransform = true;
    }
  }

  /** Stops every running animation on this node. */
  stop(): void {
    this.running.forEach((c) => c.stop());
    this.running.clear();
  }

  /** Requests a style write on the next render frame. */
  schedule(): void {
    if (this.scheduled) return;
    this.scheduled = true;
    frame.render(this.render);
  }

  /** Composes all layers and writes the inline style. */
  private readonly render = (): void => {
    this.scheduled = false;
    let x = 0, y = 0, scale = 1, rotate = 0, rotateX = 0, rotateY = 0, skewX = 0, skewY = 0, opacity = 1;
    for (const l of this.layers.values()) {
      x += l.x.get();
      y += l.y.get();
      scale *= l.scale.get();
      rotate += l.rotate.get();
      rotateX += l.rotateX.get();
      rotateY += l.rotateY.get();
      skewX += l.skewX.get();
      skewY += l.skewY.get();
      opacity *= l.opacity.get();
    }
    const parts: string[] = this.base ? [this.base] : [];
    if (x || y) parts.push(`translateX(${x}px) translateY(${y}px)`);
    if (scale !== 1) parts.push(`scale(${scale})`);
    if (rotate) parts.push(`rotate(${rotate}deg)`);
    if (rotateX) parts.push(`rotateX(${rotateX}deg)`);
    if (rotateY) parts.push(`rotateY(${rotateY}deg)`);
    if (skewX) parts.push(`skewX(${skewX}deg)`);
    if (skewY) parts.push(`skewY(${skewY}deg)`);
    // Only take ownership of a property once an effect actually changes it,
    // so stylesheet values (e.g. a static 0.6 opacity) are never clobbered.
    if (parts.length > (this.base ? 1 : 0)) this.ownsTransform = true;
    if (opacity !== 1) this.ownsOpacity = true;
    const style = this.el.style;
    if (this.ownsTransform) style.transform = parts.length ? parts.join(" ") : "none";
    if (this.ownsOpacity) style.opacity = String(Math.round(opacity * 1000) / 1000);
    if (this.filter !== null) style.filter = this.filter;
  };

  /**
   * Tears the node down: stops animations and cancels pending frames.
   *
   * @returns {void}
   */
  destroy(): void {
    this.stop();
    cancelFrame(this.render);
    this.layers.clear();
    nodes.delete(this.el);
  }
}
