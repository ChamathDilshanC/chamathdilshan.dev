/**
 * @file media.test.ts
 * @description Unit tests for media.
 * @author ChamathDilshanC
 * @created 2026-11-05
 * @lastModified 2026-12-05
 */

import { describe, expect, it } from "vitest";

import {
  cloudinaryLoader,
  faceArea,
  faceInfoUrl,
  isCloudinary,
  MEDIA_WIDTH,
  optimizedImage,
  placeholderUrl,
  videoPoster,
  videoSrc,
} from "../src/lib/media";
import { DOCUMENT_LIMIT, normalizeUploadFolder, rejectDocumentReason } from "../src/lib/admin/upload";

const image = "https://res.cloudinary.com/demo/image/upload/v1730000000/site/shot.png";
const video = "https://res.cloudinary.com/demo/video/upload/v1730000000/site/demo.mp4";

describe("cloudinary helpers", () => {
  it("asks Cloudinary for the exact width in the best format", () => {
    expect(cloudinaryLoader({ src: image, width: 640 })).toBe(
      "https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,c_limit,w_640/v1730000000/site/shot.png",
    );
  });

  it("leaves non-Cloudinary and video URLs alone in the image loader", () => {
    expect(isCloudinary("/images/placeholders/a.jpg")).toBe(false);
    expect(cloudinaryLoader({ src: video, width: 640 })).toBe(video);
  });

  it("derives a poster from the first frame of a video", () => {
    expect(videoPoster(video)).toBe(
      "https://res.cloudinary.com/demo/video/upload/so_0,f_jpg,q_auto,c_limit,w_1600/v1730000000/site/demo.jpg",
    );
    expect(videoPoster("/local.mp4")).toBeUndefined();
  });

  it("asks for a tiny JPEG preview of Cloudinary images only", () => {
    expect(placeholderUrl(image)).toBe(
      "https://res.cloudinary.com/demo/image/upload/f_jpg,q_60,w_32/v1730000000/site/shot.png",
    );
    expect(placeholderUrl(video)).toBeNull();
    expect(placeholderUrl("/images/placeholders/a.jpg")).toBeNull();
  });

  it("streams videos with automatic quality and codec", () => {
    expect(videoSrc(video)).toBe("https://res.cloudinary.com/demo/video/upload/q_auto,vc_auto/v1730000000/site/demo.mp4");
  });
});

describe("face detection", () => {
  it("asks Cloudinary where the faces are, for Cloudinary images only", () => {
    expect(faceInfoUrl(image)).toBe(
      "https://res.cloudinary.com/demo/image/upload/c_crop,g_faces,fl_getinfo/v1730000000/site/shot.png",
    );
    expect(faceInfoUrl(video)).toBeNull();
    expect(faceInfoUrl("/images/placeholders/a.jpg")).toBeNull();
  });

  it("turns the face crop into fractions of the image", () => {
    // Cloudinary's answer for the live hero photo.
    const info = {
      input: { width: 1672, height: 941 },
      landmarks: [[{ r_eye: { x: 822, y: 178 }, l_eye: { x: 895, y: 185 } }]],
      resize: [{ x: 733, y: 62, width: 234, height: 293 }],
    };
    const box = faceArea(info);
    expect(box?.x).toBeCloseTo(733 / 1672);
    expect(box?.y).toBeCloseTo(62 / 941);
    expect(box?.width).toBeCloseTo(234 / 1672);
    expect(box?.height).toBeCloseTo(293 / 941);
  });

  it("reports no face when none was found or the answer is incomplete", () => {
    // No face: an empty landmark list and a crop of the whole image.
    expect(
      faceArea({ input: { width: 864, height: 576 }, landmarks: [[]], resize: [{ x: 0, y: 0, width: 864, height: 576 }] }),
    ).toBeNull();
    expect(faceArea({})).toBeNull();
    expect(faceArea({ landmarks: [[{}]], resize: [{ x: 0, y: 0, width: 1, height: 1 }] })).toBeNull();
  });
});

describe("protected document uploads", () => {
  it("accepts supported document formats within the size limit", () => {
    expect(rejectDocumentReason(new File(["image"], "certificate.png", { type: "image/png" }))).toBeNull();
  });

  it("rejects unsupported and oversized files", () => {
    expect(rejectDocumentReason(new File(["pdf"], "service-letter.pdf", { type: "application/pdf" }))).toContain("must be a PNG");
    expect(rejectDocumentReason(new File(["text"], "notes.txt", { type: "text/plain" }))).toContain("must be a PNG");
    const oversized = { name: "large.png", type: "image/png", size: DOCUMENT_LIMIT + 1 } as File;
    expect(rejectDocumentReason(oversized)).toContain("the limit is");
  });
});

describe("optimized media", () => {
  const folderImage = "https://res.cloudinary.com/demo/image/upload/chamathdilshan.dev/defaults/portrait-hero.jpg";

  it("resizes and converts Cloudinary images, including unversioned folder URLs", () => {
    expect(optimizedImage(image, 1200)).toBe(
      "https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,c_limit,w_1200/v1730000000/site/shot.png",
    );
    expect(optimizedImage(folderImage, MEDIA_WIDTH.phone)).toBe(
      "https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,c_limit,w_1200/chamathdilshan.dev/defaults/portrait-hero.jpg",
    );
  });

  it("leaves SVGs, other hosts, empty and already-transformed URLs alone", () => {
    const svg = "https://res.cloudinary.com/demo/image/upload/v1/brand/logo.svg";
    const transformed = "https://res.cloudinary.com/demo/image/upload/c_crop,w_400/v1/site/shot.png";
    expect(optimizedImage(svg, 800)).toBe(svg);
    expect(optimizedImage("/images/a.jpg", 800)).toBe("/images/a.jpg");
    expect(optimizedImage("", 800)).toBe("");
    expect(optimizedImage(transformed, 800)).toBe(transformed);
    expect(optimizedImage(video, 800)).toBe(video);
  });

  it("asks for less on smaller layouts", () => {
    expect(MEDIA_WIDTH.phone).toBeLessThan(MEDIA_WIDTH.tablet);
    expect(MEDIA_WIDTH.tablet).toBeLessThan(MEDIA_WIDTH.desktop);
  });
});

describe("media upload folders", () => {
  it("normalizes section keys before sending them to the API", () => {
    expect(normalizeUploadFolder("sections/page.about")).toBe("sections/page-about");
    expect(normalizeUploadFolder("projects/my project/cover")).toBe("projects/my-project/cover");
    expect(normalizeUploadFolder("///")).toBeUndefined();
  });
});
