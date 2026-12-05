/**
 * @file useInView.ts
 * @description React hook reporting whether an element is in the viewport.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { useEffect, useState, type RefObject } from "react";

/** Options accepted by {@link useInView}. */
export interface UseInViewOptions {
  /** Fraction of the element that must be visible (0–1). Default `0`. */
  amount?: number;
  /** Stop observing after the first time the element becomes visible. */
  once?: boolean;
}

/**
 * Tracks viewport visibility of `ref`.
 *
 * State: `inView` flips to `true` when at least `amount` of the element is
 * visible, and back to `false` when it leaves (unless `once`).
 * Side effects: creates and disconnects an `IntersectionObserver`.
 *
 * @param {RefObject<Element | null>} ref - Element to observe.
 * @param {UseInViewOptions} [options] - Visibility options.
 * @returns {boolean} Current visibility.
 * @example
 * const ref = useRef<HTMLDivElement>(null);
 * const visible = useInView(ref, { amount: 0.1, once: true });
 */
export function useInView(ref: RefObject<Element | null>, { amount = 0, once = false }: UseInViewOptions = {}): boolean {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && entry.intersectionRatio >= Math.min(amount, 0.999);
        setInView(visible);
        if (visible && once) io.disconnect();
      },
      { threshold: [0, amount, 1].filter((v, i, a) => a.indexOf(v) === i) },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, amount, once]);
  return inView;
}
