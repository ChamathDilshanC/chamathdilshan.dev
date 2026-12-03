/**
 * @file mono-label.tsx
 * @description IBM Plex Mono metadata label ("PHASE/BUILD", "CAT — 1.01").
 * `accent` renders after a slash in lime, like the reference's phase labels.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MonoLabelProps {
  children: ReactNode;
  accent?: string;
  as?: ElementType;
  className?: string;
}

export function MonoLabel({ children, accent, as: Tag = "span", className }: MonoLabelProps) {
  return (
    <Tag className={cn("font-plex text-label tracking-[-0.04em] uppercase", className)}>
      {children}
      {accent ? (
        <>
          /<span className="text-lime">{accent}</span>
        </>
      ) : null}
    </Tag>
  );
}
