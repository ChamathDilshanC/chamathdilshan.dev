/**
 * @file ChristmasDecor.tsx
 * @description The Christmas decorations: falling snow, Santa standing in the
 *              bottom-right corner, Santa's sleigh flying across the top of the
 *              screen, and the music button. Loaded lazily by ChristmasSeason.
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-07
 */

"use client";

import { type DotLottie, DotLottieReact, setWasmUrl } from "@lottiefiles/dotlottie-react";
import { useEffect, useState } from "react";
import { ChristmasMusic } from "@/components/seasonal/ChristmasMusic";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { CHRISTMAS_ASSETS } from "@/lib/christmas";

// Serve the renderer from this origin instead of the library's default CDN.
setWasmUrl(CHRISTMAS_ASSETS.wasm);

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
 * Side effects: appends the script to `<head>`; the script adds two `<style>`
 * elements (snowflakes, red/green edge glow) and spawns a snowflake every
 * 200 ms. Cleanup stops the timer and removes the script, its styles and
 * every snowflake still falling.
 *
 * @param enabled - False under reduced motion: snow is pure movement.
 */
function useSnow(enabled: boolean): void {
  useEffect(() => {
    if (!enabled) return;
    const existingStyles = new Set(document.head.querySelectorAll("style"));
    const script = document.createElement("script");
    script.src = CHRISTMAS_ASSETS.snow;
    script.async = true;
    document.head.appendChild(script);

    return () => {
      const timer = (window as SnowWindow).__xmasSnowflakeInterval;
      if (timer) window.clearInterval(timer);
      script.remove();
      document.querySelectorAll(".__xmas_snowflake__").forEach((flake) => flake.remove());
      // The script's styles are the only <style> elements added since it loaded.
      document.head.querySelectorAll("style").forEach((style) => {
        if (!existingStyles.has(style)) style.remove();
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
  const [player, setPlayer] = useState<DotLottie | null>(null);

  useEffect(() => {
    if (!player) return;
    let rest: ReturnType<typeof setTimeout> | undefined;
    const onComplete = () => {
      rest = setTimeout(() => {
        player.stop();
        player.play();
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
      <DotLottieReact
        src={CHRISTMAS_ASSETS.sleigh}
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
 * transparent to clicks and touches. Under `prefers-reduced-motion` there is
 * no snow and no sleigh, and Santa stands still on his first frame. Sizes and
 * positions per breakpoint live in `runtime.css` (`.christmas-*`).
 *
 * @returns Santa, the sleigh and the music button.
 */
export default function ChristmasDecor(): React.JSX.Element {
  const reduced = useReducedMotion();
  useSnow(!reduced);

  return (
    <>
      <div className="christmas-santa" aria-hidden>
        <DotLottieReact src={CHRISTMAS_ASSETS.santa} loop autoplay={!reduced} />
      </div>
      {!reduced && <Sleigh />}
      <ChristmasMusic />
    </>
  );
}
