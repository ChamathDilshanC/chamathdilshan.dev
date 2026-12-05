/**
 * @file roll-text.tsx
 * @description The reference's nav "text roll" (motion 8.2): on hover or
 * focus of the surrounding link/button, each letter slides up to reveal an
 * identical copy, staggered per letter. Pure CSS (styles/editorial.css).
 * Assistive technology reads the plain label once.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import type { CSSProperties } from "react";
import { toGraphemes } from "@/lib/text";
import { cn } from "@/lib/utils";

export function RollText({ text, className }: { text: string; className?: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className={cn("roll", className)} aria-hidden="true">
        {toGraphemes(text).map((char, index) => (
          <span key={index} className="roll-char" data-char={char} style={{ "--i": index } as CSSProperties}>
            {char}
          </span>
        ))}
      </span>
    </>
  );
}
