import { cloudinaryLoader, isCloudinary } from "@/lib/media";
import type { Project } from "@/lib/types/content";

export type SelectedWorkItem = {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  image: string;
  alt: string;
  tech: string[];
};

// The footprint is intentionally larger than the viewport. That keeps the
// center filled while a multi-project collection wraps across its full cycle.
export const GRID_COLUMNS = 11;
export const GRID_ROWS = 11;

export function featuredProjects(projects: Project[]) {
  return projects.filter((project) => project.featured);
}
export function toSelectedWorkItems(projects: Project[]): SelectedWorkItem[] {
  return featuredProjects(projects).map((project) => ({
    slug: project.slug,
    title: project.title,
    category: project.category,
    year: project.year,
    summary: project.summary,
    image: project.thumbnail.url,
    alt: project.thumbnail.alt || `${project.title} — ${project.category}`,
    tech: project.tech.slice(0, 4),
  }));
}

export function wrapIndex(index: number, length: number) {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

export function wrapOffset(value: number, period: number) {
  if (period <= 0) return 0;
  return ((value + period / 2) % period + period) % period - period / 2;
}

/** Item represented by a repeated grid cell, with the centre cell as item 0. */
export function gridItemIndex(
  row: number,
  column: number,
  rows: number,
  columns: number,
  itemCount: number,
) {
  if (itemCount <= 0) return 0;
  const centreRow = Math.floor(rows / 2);
  const centreColumn = Math.floor(columns / 2);
  return wrapIndex(
    (row - centreRow) * columns + (column - centreColumn),
    itemCount,
  );
}

/** Resolve the project nearest the lens centre after a two-axis translation. */
export function focusedGridItem(
  offsetX: number,
  offsetY: number,
  cellWidth: number,
  cellHeight: number,
  rows = GRID_ROWS,
  columns = GRID_COLUMNS,
  itemCount: number,
) {
  if (itemCount <= 0) return 0;
  const column = Math.floor(columns / 2) - Math.round(offsetX / cellWidth);
  const row = Math.floor(rows / 2) - Math.round(offsetY / cellHeight);
  return wrapIndex(
    (row - Math.floor(rows / 2)) * columns +
      (column - Math.floor(columns / 2)),
    itemCount,
  );
}

export function isDragGesture(distance: number, threshold = 8) {
  return distance >= threshold;
}

export function imageUrlForWidth(src: string, width: number) {
  if (!isCloudinary(src)) return src;
  return cloudinaryLoader({
    src,
    width: Math.max(1, Math.round(width)),
    quality: undefined,
  });
}

export function uniqueImageUrls(items: SelectedWorkItem[]) {
  return [...new Set(items.map((item) => item.image).filter(Boolean))];
}
