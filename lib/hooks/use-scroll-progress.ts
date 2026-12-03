/**
 * @file use-scroll-progress.ts
 * @description One shared scroll engine for every scroll-linked effect
 * (word/character reveals, parallax). Each element reports a 0..1 progress
 * value through a callback that writes a CSS variable or transform directly,
 * so React never re-renders while the page scrolls.
 *
 * Elements only listen while they are near the viewport
 * (IntersectionObserver), and updates are batched into one
 * requestAnimationFrame per frame.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
"use client";

import { useEffect, type RefObject } from "react";

export interface ScrollRange {
  /**
   * Viewport fraction (0 = top, 1 = bottom) where the element's top edge sits
   * when progress is 0.
   */
  start: number;
  /**
   * Viewport fraction where the element's bottom edge sits when progress is 1.
   */
  end: number;
}

/**
 * Progress of an element through a scroll range.
 *
 * @param top - Element top relative to the viewport (px).
 * @param height - Element height (px).
 * @param viewport - Viewport height (px).
 * @param range - Where progress starts and ends.
 * @returns A value clamped to 0..1.
 */
export function scrollProgress(top: number, height: number, viewport: number, range: ScrollRange): number {
  const from = viewport * range.start;
  const to = viewport * range.end - height;
  if (from === to) return top <= from ? 1 : 0;
  return Math.min(1, Math.max(0, (from - top) / (from - to)));
}

/** True when the visitor asked the OS to reduce motion. */
export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Calls `onProgress` with the element's scroll progress whenever it changes.
 * Does nothing when reduced motion is requested, leaving the static,
 * fully-revealed server markup in place.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  onProgress: (progress: number, element: HTMLElement) => void,
  range: ScrollRange,
): void {
  const { start, end } = range;

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;

    let frame = 0;
    let last = -1;
    const update = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const progress = scrollProgress(box.top, box.height, window.innerHeight, { start, end });
      // Skip writes when nothing changed (saves style recalculation).
      if (Math.abs(progress - last) < 0.001) return;
      last = progress;
      onProgress(progress, element);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          window.addEventListener("scroll", schedule, { passive: true });
          schedule();
        } else {
          window.removeEventListener("scroll", schedule);
          // Settle at the nearest end so off-screen state is deterministic.
          schedule();
        }
      },
      { rootMargin: "25% 0px" },
    );

    update();
    observer.observe(element);
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
    // onProgress is intentionally excluded: callers pass stable writers.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, start, end]);
}
