/**
 * @file types.ts
 * @description Type definitions for the declarative motion-effect data that
 *              drives the page (load appears, in-view reveals, parallax,
 *              scroll-linked transforms, loops, text reveals and hovers).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

/** Responsive breakpoint identifiers used throughout the project. */
export type Breakpoint = "desktop" | "tablet" | "phone";

/** Cubic-bezier control points, e.g. `[0.44, 0, 0.56, 1]`. */
export type CubicBezier = [number, number, number, number];

/**
 * Transition description as stored in the effect data. Mirrors the shape of
 * a `motion` transition with a few extra flags used by the source design.
 */
export interface FxTransition {
  type?: "tween" | "spring" | "inertia";
  delay?: number;
  duration?: number;
  ease?: CubicBezier | string;
  bounce?: number;
  stiffness?: number;
  damping?: number;
  mass?: number;
  /** When `false`, the physical spring values (stiffness/damping/mass) win. */
  durationBasedSpring?: boolean;
  stagger?: number;
}

/** Animatable visual properties. Unspecified keys fall back to identity. */
export interface FxTarget {
  opacity?: number;
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
  rotateX?: number;
  rotateY?: number;
  skewX?: number;
  skewY?: number;
  filter?: string;
  transition?: FxTransition;
}

/** Scroll speed based parallax (`speed` 100 = moves with the page). */
export interface ParallaxFx {
  speed: number;
  offset: number;
  adjustPosition: boolean;
}

/** In-view / scroll-direction triggered reveal. */
export interface StyleAppearFx {
  enter?: FxTarget;
  exit?: FxTarget;
  transition?: FxTransition;
  animateOnce: boolean;
  /** Fraction (0–1) of the element that must be visible. */
  threshold: number;
  scrollDirection?: { direction: "up" | "down"; target?: FxTarget };
  targetOpacity?: number;
}

/** Scroll-linked interpolation between two or more targets. */
export interface ScrollTransformFx {
  trigger: "onScroll" | "onScrollTarget" | "onInView";
  viewportThreshold: number;
  spring?: FxTransition;
  targets: { target: FxTarget; ref?: string }[];
}

/** Infinite mirrored / looping animation. */
export interface LoopFx {
  loop: FxTarget;
  transition?: FxTransition;
  repeatType?: "mirror" | "loop";
  repeatDelay: number;
  pauseOffscreen: boolean;
}

/** Token-by-token text reveal. */
export interface TextFx {
  type: "appear";
  trigger: "onMount" | "onInView";
  tokenization: "word" | "character" | "line";
  effect: FxTarget;
  transition: FxTransition;
  startDelay?: number;
  threshold?: number;
  repeat?: boolean;
}

/** The complete effect bundle that may be attached to a single element. */
export interface ElementFx {
  parallax?: ParallaxFx;
  styleAppear?: StyleAppearFx;
  scrollTransform?: ScrollTransformFx;
  loop?: LoopFx;
  text?: TextFx;
  hover?: FxTarget;
}

/** Per-breakpoint effect configuration; `default` is the desktop value. */
export interface ResponsiveFx {
  default: ElementFx | null;
  tablet?: ElementFx | null;
  phone?: ElementFx | null;
}

/** Load-time ("appear") animation definition keyed by breakpoint hash. */
export interface AppearDefinition {
  initial: FxTarget;
  animate: FxTarget;
}

/** Smart-component variant registry entry. */
export interface ComponentVariants {
  variants: Record<string, string>;
  transition: FxTransition | null;
}

/** Variant-appear payload serialised into `data-fx-variant`. */
export interface VariantAppearConfig {
  component: string;
  visible: string;
  obscured: string;
  threshold: number;
  once: boolean;
}

/** Cleanup function returned by every effect initialiser. */
export type Cleanup = () => void;

/**
 * Effect data for one route (or the shared layout), as generated into
 * `src/data/fx/*.json`: element effects keyed by `data-fx`, and load-time
 * appear animations keyed by `data-framer-appear-id`.
 */
export interface FxData {
  effects: Record<string, ResponsiveFx>;
  appear: Record<string, Record<string, AppearDefinition | null>>;
}
