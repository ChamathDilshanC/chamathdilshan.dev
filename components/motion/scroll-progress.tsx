/**
 * @file scroll-progress.tsx
 * @description Publishes an element's scroll progress as the `--p` CSS
 * variable. Children built from `.reveal-unit` spans (see RevealWords,
 * RevealChars) derive their own opacity from it in CSS, so a paragraph of
 * hundreds of words animates with one style write per frame.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
"use client";

import { useCallback, useRef, type CSSProperties, type ElementType, type HTMLAttributes, type ReactNode } from "react";
import { useScrollProgress } from "@/lib/hooks/use-scroll-progress";

interface ScrollProgressProps extends Omit<HTMLAttributes<HTMLElement>, "style" | "className" | "children"> {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  /** Viewport fraction where the reveal starts (top edge). Default 0.9. */
  start?: number;
  /** Viewport fraction where the reveal completes (bottom edge). Default 0.55. */
  end?: number;
  children: ReactNode;
}

export function ScrollProgress({ as: Tag = "div", className, style, start = 0.9, end = 0.55, children, ...rest }: ScrollProgressProps) {
  const ref = useRef<HTMLElement>(null);
  const write = useCallback((progress: number, element: HTMLElement) => {
    element.style.setProperty("--p", progress.toFixed(4));
  }, []);
  useScrollProgress(ref, write, { start, end });

  return (
    <Tag ref={ref} className={className} style={style} {...rest}>
      {children}
    </Tag>
  );
}
