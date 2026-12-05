/**
 * @file video-slot.test.ts
 * @description Home media slots: `toVideoSlot` plays the optional CMS video
 *              over the slot's image; `orPlaceholder` / `orPlaceholderMedia`
 *              fall back to a block's placeholder where no project fills a spot.
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */
import { describe, expect, it } from "vitest";

import type { MediaAsset } from "../src/content/contracts";
import { orPlaceholder, orPlaceholderMedia, toImage, toMedia, toVideoSlot } from "../src/content/site";

const still: MediaAsset = { kind: "image", src: "https://res.cloudinary.com/demo/image/upload/still.jpg", alt: "Still", poster: null };
const video: MediaAsset = { kind: "video", src: "https://res.cloudinary.com/demo/video/upload/loop.mp4", alt: "", poster: null };

describe("toVideoSlot", () => {
  it("plays the video with the still image as its poster", () => {
    const slot = toVideoSlot(video, still);
    expect(slot.mediaType).toBe("video");
    expect(slot.videoFile).toBe(video.src);
    expect(slot.videoPoster.src).toBe(still.src);
    expect(slot.image.alt).toBe("Still");
  });

  it("prefers the video's own poster when it has one", () => {
    expect(toVideoSlot({ ...video, poster: "https://res.cloudinary.com/demo/image/upload/p.jpg" }, still).videoPoster.src).toBe(
      "https://res.cloudinary.com/demo/image/upload/p.jpg",
    );
  });

  it("falls back to the image when there is no video", () => {
    for (const none of [null, undefined, { ...video, src: "" }]) {
      const slot = toVideoSlot(none, still);
      expect(slot.mediaType).toBe("image");
      expect(slot.videoFile).toBe("");
      expect(slot.image.src).toBe(still.src);
    }
  });
});

describe("placeholders", () => {
  const placeholder: MediaAsset = { kind: "image", src: "https://res.cloudinary.com/demo/image/upload/ph.jpg", alt: "Stand-in", poster: null };

  it("keeps a project's own image", () => {
    expect(orPlaceholder(toImage(still), placeholder).src).toBe(still.src);
  });

  it("uses the placeholder for an empty spot, and stays empty without one", () => {
    expect(orPlaceholder(toImage(null), placeholder).src).toBe(placeholder.src);
    expect(orPlaceholder(toImage(null), undefined).src).toBe("");
  });

  it("fills an empty media panel with a placeholder video and its poster", () => {
    const slot = orPlaceholderMedia(toMedia(null), { ...video, poster: still.src });
    expect(slot.mediaType).toBe("video");
    expect(slot.videoFile).toBe(video.src);
    expect(slot.videoPoster.src).toBe(still.src);
    expect(orPlaceholderMedia(toMedia(still), { ...video, poster: still.src }).mediaType).toBe("image");
  });
});
