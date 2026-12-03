/**
 * @file rotating-ring.tsx
 * @description Circular text that rotates slowly (reference motion 8.9),
 * drawn as an SVG textPath so it scales with its box and needs no JS.
 * Decorative: the ring repeats copy that is stated elsewhere on the page.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import { useId, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RotatingRingProps {
  text: string;
  /** Seconds per revolution. */
  duration?: number;
  className?: string;
  /** Content centred inside the ring (stays still). */
  children?: ReactNode;
}

export function RotatingRing({ text, duration = 28, className, children }: RotatingRingProps) {
  // Unique per instance: SVG ids are document-global.
  const pathId = `ring-${useId().replace(/:/g, "")}`;
  return (
    <div className={cn("relative aspect-square overflow-hidden", className)}>
      <svg
        viewBox="0 0 200 200"
        className="spin-slow absolute inset-0 size-full"
        style={{ "--spin-duration": `${duration}s` } as CSSProperties}
        aria-hidden="true"
      >
        <defs>
          <path id={pathId} d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
        </defs>
        <text className="fill-current text-[19px] font-bold uppercase" style={{ letterSpacing: "0.06em" }}>
          <textPath href={`#${pathId}`} textLength="502" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      {children ? <div className="absolute inset-0 grid place-items-center">{children}</div> : null}
    </div>
  );
}
