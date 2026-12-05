/**
 * @file fit-text.tsx
 * @description Giant single-line wordmarks that span the content width, like
 * Framer's "fit" text in the reference (hero letters, "CHAMATH", footer
 * name). Sized in pure CSS from the word's measured width in ems, so there is
 * no runtime measuring and no layout shift.
 *
 * `em` is the rendered width of the text at font-size 1px with the giant
 * tracking applied; it is measured once per word (see DESIGN_SYSTEM.md
 * "Fit text") and stored with the call site.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import type { CSSProperties, ElementType } from "react";
import { cn } from "@/lib/utils";

interface FitTextProps {
  text: string;
  /** Rendered width of `text` in ems. */
  em: number;
  as?: ElementType;
  className?: string;
  /** Horizontal space not available to the text (CSS length). Default: both 24px gutters. */
  inset?: string;
  /** Hide from assistive technology when the word repeats nearby text. */
  decorative?: boolean;
}

export function FitText({ text, em, as: Tag = "span", className, inset = "48px", decorative = false }: FitTextProps) {
  return (
    <Tag
      aria-hidden={decorative || undefined}
      className={cn("block leading-[0.8] font-bold tracking-[-0.08em] whitespace-nowrap", className)}
      style={{ fontSize: `calc((100vw - ${inset}) / ${em})` } as CSSProperties}
    >
      {text}
    </Tag>
  );
}
