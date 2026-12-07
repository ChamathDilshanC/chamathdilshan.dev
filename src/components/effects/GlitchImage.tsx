/**
 * @file GlitchImage.tsx
 * @description Portrait with a procedural digital-glitch effect: RGB
 *              channel split, sliced/shifted bands with hue switching,
 *              occasional complementary-colour flashes and scan lines. The glitch
 *              runs in bursts separated by random pauses and fades out while
 *              the image is hovered or focused.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-08
 */

"use client";

import { startTransition, useEffect, useRef, useState, type CSSProperties } from "react";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MEDIA_WIDTH, optimizedImage } from "@/lib/media";

/** Props for {@link GlitchImage}. */
export interface GlitchImageProps {
  image?: { src: string; alt?: string };
  enableEffects?: boolean;
  intensity?: number;
  /** Milliseconds between glitch frames. */
  speed?: number;
  tearing?: { enabled: boolean; displacement: number };
  chromaticAberration?: { enabled: boolean; intensity: number };
  tilt?: { enabled: boolean };
  scanLines?: { enabled: boolean; interference: boolean };
  datamoshing?: { enabled: boolean; displacement: number };
  colorInversion?: { enabled: boolean };
  segmenting?: { enabled: boolean; count: number; speed: number; minHeight: number; maxHeight: number; hueSwitch: boolean };
  pause?: { min: number; max: number };
  hoverFadeDuration?: number;
  backgroundColor?: string;
  overflow?: boolean;
  preview?: boolean;
}

interface Slice {
  id: string;
  top: number;
  left: number;
  width: number;
  height: number;
  moveX: number | string;
  moveY: number | string;
  filter?: string;
  zIndex?: number;
  blendMode?: CSSProperties["mixBlendMode"];
  scale?: number;
}

const LAYER: CSSProperties = {
  width: "110%",
  height: "110%",
  objectFit: "cover",
  display: "block",
  position: "absolute",
  top: "-5%",
  left: "-5%",
  willChange: "transform",
};

/** Settings that shape one randomised glitch frame. */
type FrameConfig = Required<
  Pick<GlitchImageProps, "intensity" | "tearing" | "chromaticAberration" | "tilt" | "scanLines" | "datamoshing" | "colorInversion" | "segmenting">
>;

/** One randomised glitch frame. */
interface GlitchFrame {
  /** Displaced image bands / blocks. */
  slices: Slice[];
  /** Per-channel offsets of the RGB split, in px. */
  rgb: { r: number; g: number; b: number };
  /** Extra skew transform applied to every layer ("" when disabled). */
  skew: string;
  /** Scan-line interference offset, or `null` for static scan lines. */
  scan: { y: number; opacity: number } | null;
}

/**
 * Filter for the "colour inversion" flash and inverted tear lines. A plain
 * `invert(1)` turns the near-black portrait background white, so a full-frame
 * flash read as the whole image blinking white. Rotating the hue by 180deg
 * swaps every colour for its complement (the same colour flip as inversion)
 * while keeping darks dark.
 */
const INVERT_FILTER = "hue-rotate(180deg) saturate(2)";

/** Frame shown while not glitching. */
const EMPTY_FRAME: GlitchFrame = { slices: [], rgb: { r: 0, g: 0, b: 0 }, skew: "", scan: null };

/** Static scan-line overlay style. */
const SCAN_BASE: CSSProperties = {
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  pointerEvents: "none",
  zIndex: 21,
  background: "repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, rgba(0,0,0,0.2) 3px)",
  backgroundSize: "100% 4px",
};

/**
 * Randomises one glitch frame: banded segments, datamosh blocks, tearing
 * lines, an occasional inversion flash, RGB channel offsets, skew and
 * scan-line interference.
 *
 * @param {FrameConfig} cfg - Effect settings.
 * @returns {GlitchFrame} Freshly randomised frame.
 */
function randomFrame(cfg: FrameConfig): GlitchFrame {
  const { intensity, tearing, chromaticAberration, tilt, scanLines, datamoshing, colorInversion, segmenting } = cfg;
  const power = intensity * (0.8 + Math.random() * 0.4);
  const slices: Slice[] = [];
  if (segmenting.enabled) {
    for (let i = 0; i < segmenting.count; i++) {
      const h = segmenting.minHeight + Math.random() * (segmenting.maxHeight - segmenting.minHeight);
      slices.push({
        id: `slice-${i}`,
        top: Math.random() * (100 - h),
        left: 0,
        width: 100,
        height: h,
        moveX: `${(Math.random() - 0.5) * segmenting.speed * 2}%`,
        moveY: 0,
        filter: segmenting.hueSwitch ? `hue-rotate(${Math.random() * 360}deg)` : undefined,
        zIndex: 25,
      });
    }
  }
  if (colorInversion.enabled && Math.random() < power / 300) {
    slices.push({ id: "flash", top: 0, left: 0, width: 100, height: 100, moveX: 0, moveY: 0, filter: INVERT_FILTER, zIndex: 30 });
  }
  if (datamoshing.enabled) {
    const n = Math.floor((power / 100) * 6) + 2;
    for (let i = 0; i < n; i++) {
      slices.push({
        id: `mosh-${i}`,
        top: Math.random() * 80,
        left: Math.random() * 80,
        width: Math.random() * 40 + 10,
        height: Math.random() * 40 + 10,
        moveX: (Math.random() - 0.5) * datamoshing.displacement * 2,
        moveY: (Math.random() - 0.5) * datamoshing.displacement * 2,
        blendMode: Math.random() > 0.5 ? "difference" : "exclusion",
        filter: `saturate(${200 + Math.random() * 300}%) contrast(${150 + Math.random() * 50}%)`,
        scale: 1.1 + Math.random() * 0.2,
      });
    }
  }
  if (tearing.enabled) {
    const n = Math.floor((power / 100) * 20) + 5;
    for (let i = 0; i < n; i++) {
      slices.push({
        id: `tear-${i}`,
        top: Math.random() * 100,
        left: 0,
        width: 100,
        height: Math.random() * 5 + 0.5,
        moveX: (Math.random() - 0.5) * tearing.displacement,
        moveY: 0,
        filter: colorInversion.enabled && Math.random() > 0.8 ? INVERT_FILTER : undefined,
      });
    }
  }

  let rgb = { r: 0, g: 0, b: 0 };
  if (chromaticAberration.enabled) {
    const amp = chromaticAberration.intensity * (0.8 + Math.random() * 0.4) * 0.3;
    rgb = { r: (Math.random() - 0.5) * amp, g: (Math.random() - 0.5) * amp, b: (Math.random() - 0.5) * amp };
  }

  let skew = "";
  if (tilt.enabled) {
    const p = intensity * (0.8 + Math.random() * 0.4);
    skew = `scale(1.1) skew(${(Math.random() - 0.5) * (p / 10)}deg, ${(Math.random() - 0.5) * (p / 10)}deg) `;
  }

  const scan = scanLines.enabled && scanLines.interference ? { y: Math.random() * 4, opacity: 0.8 + Math.random() * 0.2 } : null;
  return { slices, rgb, skew, scan };
}

/**
 * Renders the glitching image.
 *
 * State: `frame` (the current randomised glitch frame, regenerated by the
 * timer loop), `paused` (between bursts) and `hovered` (fades the glitch
 * layer out).
 * Side effects: a self-rescheduling timeout loop while visible; respects
 * `prefers-reduced-motion` by disabling the effect entirely.
 *
 * @param {GlitchImageProps} props - Effect configuration.
 * @returns {React.JSX.Element} The image with glitch layers.
 * @example
 * <GlitchImage image={{ src: "https://res.cloudinary.com/<cloud>/image/upload/portrait.jpg" }} intensity={7} segmenting={{ enabled: true, count: 6, speed: 15, minHeight: 2, maxHeight: 15, hueSwitch: false }} />
 */
export function GlitchImage({
  image = { src: "", alt: "Glitch Portrait" },
  enableEffects = true,
  intensity = 30,
  speed = 120,
  tearing = { enabled: false, displacement: 20 },
  chromaticAberration = { enabled: true, intensity: 20 },
  tilt = { enabled: false },
  scanLines = { enabled: false, interference: false },
  datamoshing = { enabled: false, displacement: 20 },
  colorInversion = { enabled: false },
  segmenting = { enabled: false, count: 6, speed: 15, minHeight: 2, maxHeight: 15, hueSwitch: true },
  pause = { min: 500, max: 2500 },
  hoverFadeDuration = 0.3,
  backgroundColor = "#000000",
  overflow = false,
}: GlitchImageProps): React.JSX.Element {
  // One optimized URL for every layout and glitch layer: <img> tags inside
  // hidden breakpoint layouts are still fetched, so a per-layout size would
  // download the portrait three times.
  const src = optimizedImage(image.src, MEDIA_WIDTH.desktop);
  const reduced = useReducedMotion();
  const [frame, setFrame] = useState<GlitchFrame>(EMPTY_FRAME);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const timer = useRef<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const visible = useInView(rootRef);
  const active = enableEffects && !reduced;
  const pauseMin = pause.min;
  const pauseMax = pause.max;

  // Latest effect settings, read by the timer loop without restarting it.
  const config = useRef<FrameConfig>({ intensity, tearing, chromaticAberration, tilt, scanLines, datamoshing, colorInversion, segmenting });
  useEffect(() => {
    config.current = { intensity, tearing, chromaticAberration, tilt, scanLines, datamoshing, colorInversion, segmenting };
  }, [intensity, tearing, chromaticAberration, tilt, scanLines, datamoshing, colorInversion, segmenting]);

  useEffect(() => {
    if (hovered || !visible || !active) return;
    startTransition(() => setPaused(false));
    let phase: "glitching" | "paused" = "glitching";
    let until = Date.now() + 500 + Math.random() * 1000;
    const step = () => {
      const now = Date.now();
      if (phase === "glitching") {
        if (now >= until) {
          phase = "paused";
          const lo = Math.min(pauseMin, pauseMax);
          const hi = Math.max(pauseMin, pauseMax);
          const wait = lo + Math.random() * (hi - lo);
          until = now + wait;
          startTransition(() => setPaused(true));
          timer.current = window.setTimeout(step, wait);
        } else {
          // Each glitch frame is randomised here (outside render) and stored.
          const next = randomFrame(config.current);
          startTransition(() => setFrame(next));
          timer.current = window.setTimeout(step, speed + Math.random() * speed * 0.5);
        }
      } else {
        phase = "glitching";
        until = now + (200 + Math.random() * 1000);
        startTransition(() => setPaused(false));
        step();
      }
    };
    step();
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [speed, hovered, visible, active, pauseMin, pauseMax]);

  const glitching = !paused && visible && active;
  const { slices, rgb, skew, scan } = glitching ? frame : EMPTY_FRAME;
  const scanStyle: CSSProperties = scan ? { ...SCAN_BASE, backgroundPosition: `0 ${scan.y}px`, opacity: scan.opacity } : SCAN_BASE;

  const px = (v: number | string) => (typeof v === "string" ? v : `${v}px`);

  return (
    <div
      ref={rootRef}
      style={{ position: "relative", width: "100%", height: "100%", overflow: overflow ? "visible" : "hidden", backgroundColor, transform: "translateZ(0)" }}
      onMouseEnter={() => startTransition(() => setHovered(true))}
      onMouseLeave={() => startTransition(() => setHovered(false))}
      onFocus={() => startTransition(() => setHovered(true))}
      onBlur={() => startTransition(() => setHovered(false))}
      tabIndex={0}
      role="img"
      aria-label={image.alt || "Glitch effect image"}
    >
      {/* Lazy: the portrait sits below the fold, and the full-width download must not compete with the first paint. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- layered absolute images, sizing handled manually */}
      <img src={src} alt={image.alt ?? ""} loading="lazy" decoding="async" style={{ ...LAYER, zIndex: 1, transform: hovered ? "none" : skew, transition: `transform ${hoverFadeDuration}s ease-out` }} />
      {active && (
        <div
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 2, opacity: hovered ? 0 : 1, transition: `opacity ${hoverFadeDuration}s ease-out`, pointerEvents: "none" }}
          aria-hidden="true"
        >
          {chromaticAberration.enabled && (
            <>
              {/*
               * Lazy like the base layer (same URL, so one download). An eager
               * copy made React hoist a high-priority preload of this
               * below-the-fold portrait into <head>, where it competed with
               * the hero image on every first load.
               */}
              {/* eslint-disable-next-line @next/next/no-img-element -- channel-split copy */}
              <img src={src} alt="" loading="lazy" decoding="async" style={{ ...LAYER, zIndex: 2, opacity: 0.3, transform: `translate(${rgb.r}px, ${rgb.g}px) ${skew}` }} />
              {/* eslint-disable-next-line @next/next/no-img-element -- channel-split copy */}
              <img src={src} alt="" loading="lazy" decoding="async" style={{ ...LAYER, zIndex: 2, opacity: 0.3, transform: `translate(${rgb.b}px, ${rgb.r}px) ${skew}` }} />
            </>
          )}
          {slices.map((s) => (
            <div
              key={s.id}
              style={{
                position: "absolute",
                top: `${s.top}%`,
                left: `${s.left}%`,
                width: `${s.width}%`,
                height: `${s.height}%`,
                overflow: "hidden",
                zIndex: s.zIndex || (s.blendMode ? 15 : 10),
                mixBlendMode: s.blendMode,
                filter: s.filter,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- sliced copy */}
              <img
                src={src}
                alt=""
                style={{
                  ...LAYER,
                  width: `${(100 / s.width) * 100}%`,
                  height: `${(100 / s.height) * 100}%`,
                  top: `${-s.top * (100 / s.height)}%`,
                  left: `${-s.left * (100 / s.width)}%`,
                  transform: `translate(${px(s.moveX)}, ${px(s.moveY)}) scale(${s.scale || 1}) ${skew}`,
                  maxWidth: "none",
                  maxHeight: "none",
                }}
              />
            </div>
          ))}
          {scanLines.enabled && <div style={scanStyle} />}
        </div>
      )}
    </div>
  );
}
