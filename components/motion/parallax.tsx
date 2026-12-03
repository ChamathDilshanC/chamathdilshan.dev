/**
 * @file parallax.tsx
 * @description Scroll parallax: shifts its content vertically as it crosses
 * the viewport. `speed` is the total travel in pixels (negative moves up
 * faster than the page). Transform-only, so it stays on the compositor.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
"use client";

import { useCallback, useRef, type ReactNode } from "react";
import { useScrollProgress } from "@/lib/hooks/use-scroll-progress";
import { cn } from "@/lib/utils";

interface ParallaxProps {
  /** Pixels travelled across the whole pass; sign sets direction. */
  speed?: number;
  className?: string;
  children: ReactNode;
}

export function Parallax({ speed = -120, className, children }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const write = useCallback(
    (progress: number, element: HTMLElement) => {
      // Centre the travel on the midpoint so the element rests in its
      // laid-out position when it is in the middle of the screen.
      element.style.transform = `translate3d(0, ${((progress - 0.5) * speed).toFixed(1)}px, 0)`;
    },
    [speed],
  );
  useScrollProgress(ref, write, { start: 1, end: 0 });

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
