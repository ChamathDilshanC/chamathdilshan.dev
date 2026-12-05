/**
 * @file useReducedMotion.ts
 * @description React hook mirroring the `prefers-reduced-motion` media query.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

const subscribe = (cb: () => void) => {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
};

/**
 * Returns `true` when the user prefers reduced motion.
 *
 * State: derived from an external store (the media query), so it updates
 * live without extra renders. Always `false` during server rendering.
 *
 * @returns {boolean} Reduced-motion preference.
 * @example
 * const reduced = useReducedMotion();
 * if (!reduced) startGlitch();
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
