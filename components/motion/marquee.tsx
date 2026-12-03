/**
 * @file marquee.tsx
 * @description Endless horizontal drift (reference motion 8.10). The content
 * is rendered twice and the track moves by exactly half its width, so the
 * loop is seamless. The duplicate is hidden from assistive technology, and
 * the loop stops under reduced motion.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: ReactNode;
  /** Seconds per loop. */
  duration?: number;
  className?: string;
}

export function Marquee({ children, duration = 40, className }: MarqueeProps) {
  return (
    <div className={cn("overflow-hidden", className)}>
      <div className="marquee-track flex w-max" style={{ "--marquee-duration": `${duration}s` } as CSSProperties}>
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
