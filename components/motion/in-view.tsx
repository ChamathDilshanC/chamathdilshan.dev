/**
 * @file in-view.tsx
 * @description Entrance-on-scroll wrapper. Server markup is fully visible;
 * after hydration, groups still below the fold are marked
 * `data-inview="false"` and animate in (fade-up, staggered by `--i` on each
 * `.inview-item`) when they first enter the viewport. Groups already on
 * screen are never hidden, so there is no flash of missing content.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/hooks/use-scroll-progress";

interface InViewProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

export function InView({ as: Tag = "div", className, children }: InViewProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.dataset.inview = "false";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        element.dataset.inview = "true";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
