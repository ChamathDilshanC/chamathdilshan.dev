/**
 * @file SmoothScroll.tsx
 * @description Lenis-powered inertial scrolling, enabled on desktop only
 *              (matching the original, where the host is hidden on tablet
 *              and phone and touch scrolling stays native). Also resets
 *              the scroll position to the top after client-side navigation.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { BREAKPOINT_QUERIES } from "@/lib/fx/breakpoints";

/** Props for {@link SmoothScroll}. */
export interface SmoothScrollProps {
  /** Smoothing intensity; scroll duration = intensity / 10 seconds. Default 12. */
  intensity?: number;
}

/**
 * Enables smooth wheel scrolling for the whole window.
 *
 * Behaviour: creates a Lenis instance while the desktop media query matches
 * and destroys it when the viewport shrinks below desktop. When the pathname
 * changes (client-side navigation) the page jumps back to the top, like a
 * fresh page load of the original; URLs with a hash (`/#about-me`) are left
 * to the router so the anchor target is honoured. On a first visit to such a
 * URL it scrolls to the anchor in the visible breakpoint layout.
 * State: the active Lenis instance (ref) and the previous pathname (ref).
 * Side effects: adds `lenis` classes to `<html>` and drives `requestAnimationFrame`.
 *
 * @param {SmoothScrollProps} props - Component props.
 * @returns {null} Renders nothing.
 * @example
 * <SmoothScroll intensity={16} />
 */
export function SmoothScroll({ intensity = 12 }: SmoothScrollProps): null {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const lastPath = useRef(pathname);

  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    if (window.location.hash) return;
    // Lenis keeps its own target position, so reset it too (otherwise it
    // would animate the new page back to the old offset).
    const lenis = lenisRef.current;
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const mql = window.matchMedia(BREAKPOINT_QUERIES.desktop);
    let lenis: Lenis | null = null;
    const sync = () => {
      if (mql.matches && !lenis) {
        lenis = lenisRef.current = new Lenis({
          smoothWheel: true,
          duration: intensity / 10,
          orientation: "vertical",
          gestureOrientation: "vertical",
          autoRaf: true,
          autoToggle: true,
          anchors: true,
          allowNestedScroll: true,
          syncTouch: false,
          stopInertiaOnNavigate: true,
        });
      } else if (!mql.matches && lenis) {
        lenis.destroy();
        lenis = lenisRef.current = null;
      }
    };
    sync();
    mql.addEventListener("change", sync);
    return () => {
      mql.removeEventListener("change", sync);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, [intensity]);

  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    // On a first visit to a URL with a hash (/#about-me), the browser scrolls
    // to the first element with that id while parsing. Every breakpoint
    // layout carries the anchor, so on tablet and phone that first match is
    // the hidden desktop copy and the page stays at the top. One frame after
    // hydration BreakpointSwitch has kept only the visible layout: scroll to
    // its anchor unless the browser already landed there.
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (!target || target.getClientRects().length === 0) return;
      if (Math.abs(target.getBoundingClientRect().top) < 2) return;
      const lenis = lenisRef.current;
      if (lenis) lenis.scrollTo(target, { immediate: true, force: true });
      else target.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return null;
}
