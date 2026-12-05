/**
 * @file EffectsRuntime.tsx
 * @description Client island that boots the declarative effects runtime for
 *              the current route once it has hydrated, and re-initialises it
 *              whenever the breakpoint (or reduced-motion preference) changes.
 *              Each page renders its own instance, so a client-side
 *              navigation tears the previous page's effects down and sets up
 *              the next page's.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

"use client";

import { useEffect } from "react";
import { getBreakpoint, initEffects, onBreakpointChange, prefersReducedMotion, setPageFxData } from "@/lib/fx";
import type { FxData } from "@/lib/fx/types";

/** Props for {@link EffectsRuntime}. */
export interface EffectsRuntimeProps {
  /** Generated effect data of the page (`src/data/fx/<page>.json`). */
  data?: FxData;
}

/**
 * Mounts all scroll / load / hover effects for the document.
 *
 * Behaviour: renders nothing; on mount registers the page's effect data and
 * scans the DOM for `data-fx*` hooks.
 * Side effects: attaches observers & listeners, cleaned up on unmount (route
 * change) or when the breakpoint changes (layouts differ per breakpoint).
 *
 * @param {EffectsRuntimeProps} props - Component props.
 * @returns {null} Renders no markup.
 * @example
 * <EffectsRuntime data={homeFx} />
 */
export function EffectsRuntime({ data }: EffectsRuntimeProps): null {
  useEffect(() => {
    setPageFxData(data);
    let cleanup = initEffects(document, getBreakpoint(), prefersReducedMotion());
    const stop = onBreakpointChange((bp) => {
      cleanup();
      cleanup = initEffects(document, bp, prefersReducedMotion());
    });
    return () => {
      stop();
      cleanup();
    };
  }, [data]);
  return null;
}
