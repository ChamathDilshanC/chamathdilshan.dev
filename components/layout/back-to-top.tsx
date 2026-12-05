/**
 * @file back-to-top.tsx
 * @description Footer "back to top" arrow (reference motion 8.11). Works as a
 * plain #top link without JavaScript; with it, scrolls smoothly (instantly
 * under reduced motion) and moves focus to the top of the page so keyboard
 * users continue from there.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
"use client";

import type { MouseEvent } from "react";
import { ArrowUp } from "@/components/ui/icons";
import { prefersReducedMotion } from "@/lib/hooks/use-scroll-progress";

export function BackToTop({ label }: { label: string }) {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    document.getElementById("top")?.focus({ preventScroll: true });
  };
  return (
    <a href="#top" onClick={onClick} className="grid size-10 place-items-center transition-transform duration-300 hover:-translate-y-1">
      <ArrowUp />
      <span className="sr-only">{label}</span>
    </a>
  );
}
