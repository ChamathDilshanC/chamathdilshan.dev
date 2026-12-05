/**
 * @file breakpoints.ts
 * @description Breakpoint constants and helpers shared by the effects runtime
 *              and client components. Values match the original design:
 *              desktop >= 1200px, tablet 810–1199.98px, phone <= 809.98px.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import breakpointHashes from "@/data/breakpoint-hashes.json";
import type { Breakpoint } from "./types";

/** Media queries for every breakpoint. */
export const BREAKPOINT_QUERIES: Record<Breakpoint, string> = {
  desktop: "(min-width: 1200px)",
  tablet: "(min-width: 810px) and (max-width: 1199.98px)",
  phone: "(max-width: 809.98px)",
};

/**
 * Maps the hashed breakpoint identifiers found in the load-animation data to
 * our readable breakpoint names. Every page has its own family of hashes and
 * the shared layout (navigation / footer) has one more; the table is
 * generated from the breakpoint stylesheets of all pages.
 */
export const BREAKPOINT_HASHES = breakpointHashes as Record<string, Breakpoint>;

/**
 * Resolves the breakpoint for the current viewport width.
 *
 * @returns {Breakpoint} The active breakpoint (defaults to `desktop` on the server).
 * @example
 * if (getBreakpoint() === "phone") disableHeavyEffects();
 */
export function getBreakpoint(): Breakpoint {
  if (typeof window === "undefined") return "desktop";
  if (window.matchMedia(BREAKPOINT_QUERIES.desktop).matches) return "desktop";
  if (window.matchMedia(BREAKPOINT_QUERIES.tablet).matches) return "tablet";
  return "phone";
}

/**
 * Subscribes to breakpoint changes.
 *
 * @param {(bp: Breakpoint) => void} callback - Invoked with the new breakpoint whenever it changes.
 * @returns {() => void} Unsubscribe function.
 * @example
 * const stop = onBreakpointChange((bp) => console.log(bp));
 */
export function onBreakpointChange(callback: (bp: Breakpoint) => void): () => void {
  const lists = Object.values(BREAKPOINT_QUERIES).map((q) => window.matchMedia(q));
  let current = getBreakpoint();
  const handler = () => {
    const next = getBreakpoint();
    if (next !== current) {
      current = next;
      callback(next);
    }
  };
  lists.forEach((l) => l.addEventListener("change", handler));
  return () => lists.forEach((l) => l.removeEventListener("change", handler));
}

/**
 * Whether the user asked the OS to minimise motion.
 *
 * @returns {boolean} `true` when `prefers-reduced-motion: reduce` matches.
 */
export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
