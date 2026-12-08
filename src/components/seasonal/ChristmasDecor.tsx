/**
 * @file ChristmasDecor.tsx
 * @description The Christmas decorations: falling snow, Santa standing in the
 *              bottom-right corner, Santa's sleigh flying across the top of the
 *              screen, and the music button. Loaded lazily by ChristmasSeason.
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-08
 */

"use client";

import { type DotLottieWorker, DotLottieWorkerReact, setWasmUrl } from "@lottiefiles/dotlottie-react";
import { useEffect, useState } from "react";
import { ChristmasMusic } from "@/components/seasonal/ChristmasMusic";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { CHRISTMAS_ASSETS, LOTTIE_WORKER_ID } from "@/lib/christmas";

// Serve the renderer from this origin instead of the library's default CDN.
// Absolute, because the player runs in a worker started from a blob: URL,
// where a root-relative path would not resolve.
setWasmUrl(new URL(CHRISTMAS_ASSETS.wasm, window.location.origin).href);

/**
 * Every animation shares one worker: decoding the .lottie files, running the
 * wasm renderer and rasterising every frame happen off the main thread, so
 * scrolling and the page's own effects never wait for them.
 */
const WORKER_ID = LOTTIE_WORKER_ID;

/**
 * Canvas resolution cap. Santa is drawn from 2160×2160 artwork into a box
 * at most 150px wide; rendering beyond 2x the CSS size costs CPU and memory
 * without a visible gain.
 */
const MAX_PIXEL_RATIO = 2;

/** Render settings shared by both animations. */
const RENDER_CONFIG = {
  devicePixelRatio: Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO),
  freezeOnOffscreen: true,
};

/**
 * Whether the visitor asked to save data (Data Saver / Lite mode) or is on
 * a 2G-class connection: then the animations, the heaviest files of the
 * season, are skipped.
 *
 * @returns `true` when the animations should not be downloaded.
 * @example
 * if (prefersLightweight()) return null;
 */
function prefersLightweight(): boolean {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return Boolean(connection?.saveData) || /(^|-)2g$/.test(connection?.effectiveType ?? "");
}

/**
 * The sleigh animation (25 fps) flies across its canvas in frames 0–65 and
 * shows an empty sky for the rest; play only the flight.
 */
const SLEIGH_FLIGHT: [number, number] = [0, 66];

/** Slower than authored, so a pass takes about 4.4 s instead of 2.6 s. */
const SLEIGH_SPEED = 0.6;

/** Empty sky between two passes, so the sleigh stays a pleasant surprise. */
const SLEIGH_REST_MS = 9000;

/** Global the snow script stores its spawn timer in. */
type SnowWindow = Window & { __xmasSnowflakeInterval?: number };

/**
 * Runs the vendored snow script while `enabled` is true.
 *
 * Side effects: appends the script to `<head>`; the script adds a `<style>`
 * element for the snowflakes and spawns a snowflake every 200 ms. Cleanup stops the timer and removes the script, its styles and
 * every snowflake still falling.
 *
 * @param enabled - False under reduced motion: snow is pure movement.
 */
function useSnow(enabled: boolean): void {
  useEffect(() => {
    if (!enabled) return;
    const script = document.createElement("script");
    script.src = CHRISTMAS_ASSETS.snow;
    script.async = true;
    document.head.appendChild(script);

    return () => {
      const timer = (window as SnowWindow).__xmasSnowflakeInterval;
      if (timer) window.clearInterval(timer);
      script.remove();
      document.querySelectorAll(".__xmas_snowflake__").forEach((flake) => flake.remove());
      // The script's stylesheet is the one that styles its snowflakes.
      document.head.querySelectorAll("style").forEach((style) => {
        if (style.textContent?.includes("__xmas_snowflake__")) style.remove();
      });
    };
  }, [enabled]);
}

/**
 * Santa's sleigh flying across the top of the screen: one pass, a rest,
 * then the next pass.
 *
 * State: the player instance, once dotLottie has created it.
 * Side effects: restarts the flight `SLEIGH_REST_MS` after each pass;
 * cleanup cancels a pending restart.
 *
 * @returns The sleigh band.
 */
function Sleigh(): React.JSX.Element {
  const [player, setPlayer] = useState<DotLottieWorker | null>(null);

  useEffect(() => {
    if (!player) return;
    let rest: ReturnType<typeof setTimeout> | undefined;
    const onComplete = () => {
      rest = setTimeout(() => {
        // The worker API is asynchronous: restart only after it has rewound.
        void player.stop().then(() => player.play());
      }, SLEIGH_REST_MS);
    };
    player.addEventListener("complete", onComplete);
    return () => {
      clearTimeout(rest);
      player.removeEventListener("complete", onComplete);
    };
  }, [player]);

  return (
    <div className="christmas-sleigh" aria-hidden>
      <DotLottieWorkerReact
        src={CHRISTMAS_ASSETS.sleigh}
        workerId={WORKER_ID}
        renderConfig={RENDER_CONFIG}
        autoplay
        segment={SLEIGH_FLIGHT}
        speed={SLEIGH_SPEED}
        dotLottieRefCallback={setPlayer}
      />
    </div>
  );
}

/**
 * Seasonal layer over every public page. Client-only (rendered through
 * `next/dynamic` with `ssr: false`). Takes no props.
 *
 * Santa and the sleigh are decorative: hidden from assistive technology and
 * transparent to clicks and touches. Both render in a shared Web Worker.
 * Under `prefers-reduced-motion` there is no snow and no sleigh, and Santa
 * stands still on his first frame. With Data Saver on, or on a 2G-class
 * connection, the animations are skipped; snow and music remain. Sizes and
 * positions per breakpoint live in `runtime.css` (`.christmas-*`).
 *
 * @returns Santa, the sleigh and the music button.
 */
export default function ChristmasDecor(): React.JSX.Element {
  const reduced = useReducedMotion();
  const [lightweight] = useState(prefersLightweight);
  useSnow(!reduced);

  return (
    <>
      {!lightweight && (
        <div className="christmas-santa" aria-hidden>
          <DotLottieWorkerReact
            src={CHRISTMAS_ASSETS.santa}
            workerId={WORKER_ID}
            renderConfig={RENDER_CONFIG}
            loop
            autoplay={!reduced}
          />
        </div>
      )}
      {!reduced && !lightweight && <Sleigh />}
      <ChristmasMusic />
    </>
  );
}
