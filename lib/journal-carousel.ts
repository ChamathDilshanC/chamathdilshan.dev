/** Keeps a carousel index inside its item count. */
export function wrapCarouselIndex(index: number, count: number): number {
  if (count <= 0) return 0;
  return ((index % count) + count) % count;
}

/**
 * Returns the shortest signed distance from the active item to another item.
 * This keeps the carousel loop visually continuous at either end.
 */
export function carouselOffset(index: number, activeIndex: number, count: number): number {
  if (count <= 1) return 0;
  const forward = wrapCarouselIndex(index - activeIndex, count);
  return forward > count / 2 ? forward - count : forward;
}

export const MAX_VISIBLE_CAROUSEL_DISTANCE = 2;

export type CarouselCardPresentation = {
  visible: boolean;
  scale: number;
  blur: string;
  opacity: number;
};

/** Keeps the active card prominent without letting it cover its neighbours. */
export function carouselCardPresentation(distance: number): CarouselCardPresentation {
  if (distance > MAX_VISIBLE_CAROUSEL_DISTANCE) {
    return { visible: false, scale: 1, blur: "0px", opacity: 0 };
  }

  if (distance === 0) {
    return { visible: true, scale: 1.88, blur: "0px", opacity: 1 };
  }

  if (distance === 1) {
    return { visible: true, scale: 0.94, blur: "0.45px", opacity: 0.82 };
  }

  return { visible: true, scale: 0.82, blur: "2.2px", opacity: 0.5 };
}

/** Hides the exact opposite item when an even item count cannot form a pair. */
export function shouldRenderCarouselCard(distance: number, count: number): boolean {
  if (!carouselCardPresentation(distance).visible) return false;
  return !(count > 2 && count % 2 === 0 && distance === count / 2);
}
