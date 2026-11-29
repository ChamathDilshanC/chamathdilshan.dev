import { describe, expect, it } from "vitest";
import {
  carouselCardPresentation,
  carouselOffset,
  MAX_VISIBLE_CAROUSEL_DISTANCE,
  shouldRenderCarouselCard,
  wrapCarouselIndex,
} from "@/lib/journal-carousel";

describe("journal carousel", () => {
  it("wraps indexes in either direction", () => {
    expect(wrapCarouselIndex(6, 6)).toBe(0);
    expect(wrapCarouselIndex(-1, 6)).toBe(5);
    expect(wrapCarouselIndex(2, 0)).toBe(0);
  });

  it("uses the shortest visual distance around the loop", () => {
    expect(carouselOffset(5, 0, 6)).toBe(-1);
    expect(carouselOffset(0, 5, 6)).toBe(1);
    expect(carouselOffset(2, 0, 6)).toBe(2);
  });

  it("keeps the active card prominent and limits the visible geometry", () => {
    expect(carouselCardPresentation(0)).toEqual({
      visible: true,
      scale: 1.88,
      blur: "0px",
      opacity: 1,
    });
    expect(carouselCardPresentation(1).scale).toBeLessThan(1);
    expect(carouselCardPresentation(MAX_VISIBLE_CAROUSEL_DISTANCE).visible).toBe(true);
    expect(carouselCardPresentation(MAX_VISIBLE_CAROUSEL_DISTANCE + 1).visible).toBe(false);
    expect(shouldRenderCarouselCard(1, 2)).toBe(true);
    expect(shouldRenderCarouselCard(2, 4)).toBe(false);
  });
});
