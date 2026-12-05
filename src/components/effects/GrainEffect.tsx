/**
 * @file GrainEffect.tsx
 * @description Animated film-grain overlay: a tiled noise texture that jumps
 *              between ten positions every 0.8s, giving a subtle analog feel.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

"use client";

import { motion } from "motion/react";


/**
 * Film-grain tile: SVG fractal noise generated inline (replaces the original's
 * texture image). 256px, tiled; the CSP allows data: images.
 */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='256' height='256'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 1.2 -0.2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";
/** Props for {@link GrainEffect}. */
export interface GrainEffectProps {
  /** Overlay opacity (0–1). Default `0.5`. */
  opacity?: number;
}

const X_FRAMES = ["0%", "-5%", "-15%", "7%", "-5%", "-15%", "15%", "0%", "3%", "-10%"];
const Y_FRAMES = ["0%", "-10%", "5%", "-25%", "25%", "10%", "0%", "15%", "35%", "10%"];

/**
 * Stepped easing: snaps progress to `count` discrete steps (like CSS `steps(n, start)`).
 *
 * @param {number} count - Number of steps.
 * @returns {(t: number) => number} Easing function.
 * @example
 * stepsStart(10)(0.05); // 0.1
 */
function stepsStart(count: number): (t: number) => number {
  return (t) => Math.min(1, Math.max(0, Math.ceil(Math.max(t, 0.001) * count) / count));
}

/**
 * Renders the grain texture layer. Fill its parent (absolute container).
 *
 * @param {GrainEffectProps} props - Component props.
 * @returns {React.JSX.Element} Grain overlay.
 * @example
 * <GrainEffect opacity={0.05} />
 */
export function GrainEffect({ opacity = 0.5 }: GrainEffectProps): React.JSX.Element {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
      <motion.div
        style={{
          backgroundImage: GRAIN,
          backgroundSize: "256px 256px",
          backgroundRepeat: "repeat",
          opacity,
          inset: "-200%",
          width: "400%",
          height: "400%",
          position: "absolute",
        }}
        animate={{ x: X_FRAMES, y: Y_FRAMES }}
        transition={{ ease: stepsStart(10), repeat: Infinity, duration: 8 }}
      />
    </div>
  );
}
