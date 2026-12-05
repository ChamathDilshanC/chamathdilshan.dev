/**
 * @file media-specs.test.ts
 * @description The client-side media checks and the requirement wording.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
import { describe, expect, it } from "vitest";

import { acceptFor, checkMedia, formatOf, requirements, type MediaSpec } from "../src/lib/admin/media-specs";

const cover: MediaSpec = {
  key: "project.cover",
  label: "Project cover",
  purpose: "Card and case-study hero.",
  kinds: ["image"],
  formats: ["jpg", "png"],
  width: 2560,
  height: 1440,
  minWidth: 1280,
  minHeight: 720,
  maxBytes: 10 * 1024 * 1024,
  recommendedBytes: 800 * 1024,
  crop: "Edges are cropped.",
  folder: "portfolio-v2/projects",
  ratio: [16, 9],
  focalPoint: "",
  transparency: "",
  maxDuration: null,
  videoNotes: "",
  mobile: "",
};

const photo = { kind: "image" as const, format: "jpeg", bytes: 500_000, width: 2560, height: 1440 };

describe("media requirement checks", () => {
  it("accepts a file that meets the slot", () => {
    expect(checkMedia(cover, photo)).toEqual({ errors: [], warnings: [] });
  });

  it("blocks mandatory failures", () => {
    expect(checkMedia(cover, { ...photo, format: "gif" }).errors).toHaveLength(1);
    expect(checkMedia(cover, { ...photo, width: 800, height: 450 }).errors[0]).toContain("below the minimum");
    expect(checkMedia(cover, { ...photo, bytes: 11 * 1024 * 1024 }).errors[0]).toContain("limit");
    expect(checkMedia(cover, { ...photo, kind: "video" }).errors).toHaveLength(1);
  });

  it("only advises about the rest", () => {
    const report = checkMedia(cover, { ...photo, bytes: 2_000_000, width: 2000, height: 2000 });
    expect(report.errors).toEqual([]);
    expect(report.warnings).toHaveLength(3);
  });

  it("separates enforced from recommended wording", () => {
    const { required, recommended } = requirements(cover);
    expect(required.map((line) => line.label)).toEqual(["Formats", "Maximum file size", "Minimum resolution"]);
    expect(recommended.map((line) => line.label)).toContain("Aspect ratio");
    expect(recommended.map((line) => line.label)).not.toContain("Video");
  });

  it("reads formats and builds accept lists", () => {
    expect(formatOf("A.JPEG")).toBe("jpg");
    expect(formatOf("https://res.cloudinary.com/x/a.webp?v=1")).toBe("webp");
    expect(formatOf("blob", "image/svg+xml")).toBe("svg");
    expect(acceptFor(cover)).toBe(".jpg,.jpeg,.png");
  });
});
