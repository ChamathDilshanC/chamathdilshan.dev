import { describe, expect, it } from "vitest";
import { defaultProjects } from "@/content/projects";
import {
  focusedGridItem,
  featuredProjects,
  gridItemIndex,
  imageUrlForWidth,
  isDragGesture,
  toSelectedWorkItems,
  uniqueImageUrls,
  wrapIndex,
  wrapOffset,
} from "@/lib/selected-work-gallery";

describe("selected work gallery data", () => {
  it("preserves CMS order while filtering featured projects", () => {
    const projects = defaultProjects.map((project, index) => ({
      ...project,
      featured: index % 2 === 0,
    }));
    expect(featuredProjects(projects).map((project) => project.slug)).toEqual([
      projects[0]!.slug,
      projects[2]!.slug,
    ]);
    expect(toSelectedWorkItems(projects).map((item) => item.slug)).toEqual([
      projects[0]!.slug,
      projects[2]!.slug,
    ]);
  });

  it("wraps infinite indexes without negative values", () => {
    expect(wrapIndex(-1, 4)).toBe(3);
    expect(wrapIndex(8, 4)).toBe(0);
    expect(wrapOffset(5, 4)).toBe(1);
    expect(wrapOffset(-5, 4)).toBe(-1);
    expect(gridItemIndex(5, 5, 11, 11, 4)).toBe(0);
    expect(gridItemIndex(4, 5, 11, 11, 4)).toBe(1);
  });

  it("changes focus when the lens crosses a grid cell", () => {
    expect(focusedGridItem(0, 0, 260, 320, 5, 5, 4)).toBe(0);
    expect(focusedGridItem(260, 0, 260, 320, 5, 5, 4)).toBe(3);
    expect(focusedGridItem(0, -320, 260, 320, 5, 5, 4)).toBe(1);
  });

  it("separates a click from a drag", () => {
    expect(isDragGesture(7)).toBe(false);
    expect(isDragGesture(8)).toBe(true);
  });
});
describe("selected work image delivery", () => {
  it("requests responsive Cloudinary widths", () => {
    const src = "https://res.cloudinary.com/demo/image/upload/v1/work/project.jpg";
    expect(imageUrlForWidth(src, 720)).toContain("f_auto,q_auto,c_limit,w_720");
    expect(imageUrlForWidth("/images/fallback.jpg", 720)).toBe("/images/fallback.jpg");
  });

  it("deduplicates repeated gallery image URLs", () => {
    const items = toSelectedWorkItems(defaultProjects);
    expect(uniqueImageUrls([...items, items[0]!])).toHaveLength(
      new Set(items.map((item) => item.image)).size,
    );
  });
});
