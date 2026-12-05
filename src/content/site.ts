/**
 * @file site.ts
 * @description Content of the public site, read once per request from the CMS
 *              (through the repository) and shaped for the ported layouts:
 *              images become `Media` descriptors, and the home page's project
 *              slots (gallery, selected work, spotlight) are resolved to
 *              published projects.
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */

import { cache } from "react";
import type { MediaImage } from "@/components/media/Media";
import type { Article, MediaAsset, Project } from "@/content/contracts";
import { getRepository } from "@/content/repositories";

/** An empty image: `Media` then shows only its background colour. */
export const NO_IMAGE: MediaImage = { src: "", alt: "" };

/**
 * Converts a CMS media asset into the descriptor `Media` and `<img>` use.
 * Videos give their poster; a missing asset gives {@link NO_IMAGE}.
 *
 * @param asset - The CMS asset, or nothing.
 * @param alt - Alt text to use when the asset has none.
 * @returns Source, alt text and focal point.
 * @example
 * toImage(profile.portraits.hero); // { src: "https://res.cloudinary.com/…", alt: "…", positionX: "50%", positionY: "18%" }
 */
export function toImage(asset: MediaAsset | null | undefined, alt = ""): MediaImage {
  if (!asset) return NO_IMAGE;
  const src = asset.kind === "video" ? (asset.poster ?? "") : asset.src;
  if (!src) return NO_IMAGE;
  const focus = asset.focus;
  return {
    src,
    alt: asset.alt || alt,
    ...(focus ? { positionX: `${focus.x}%`, positionY: `${focus.y}%` } : {}),
  };
}

/**
 * The image a project shows on cards: its thumbnail, else its cover.
 *
 * @param project - A project, or nothing.
 * @returns The card image.
 */
export function projectImage(project: Project | null | undefined): MediaImage {
  if (!project) return NO_IMAGE;
  const thumb = toImage(project.thumbnail, project.title);
  return thumb.src ? thumb : toImage(project.cover, project.title);
}

/**
 * The n-th gallery image of a project, falling back to its cover.
 *
 * @param project - A project, or nothing.
 * @param index - Zero-based gallery position.
 * @returns The image.
 */
export function galleryImage(project: Project | null | undefined, index: number): MediaImage {
  if (!project) return NO_IMAGE;
  const item = toImage(project.gallery[index], project.title);
  return item.src ? item : toImage(project.cover, project.title);
}

/**
 * The image an article shows on cards and in its header.
 *
 * @param article - An article, or nothing.
 * @returns Its cover image.
 */
export function articleImage(article: Article | null | undefined): MediaImage {
  return article ? toImage(article.cover, article.title) : NO_IMAGE;
}

/** Picks projects by slug in order, then fills up with the rest (featured first). */
function pick(projects: Project[], slugs: readonly string[], count: number): Project[] {
  const chosen = slugs.map((slug) => projects.find((p) => p.slug === slug)).filter((p): p is Project => Boolean(p));
  for (const p of projects) {
    if (chosen.length >= count) break;
    if (!chosen.includes(p)) chosen.push(p);
  }
  return chosen.slice(0, count);
}

/**
 * Everything the home page renders, read once per request.
 *
 * - `gallery`: up to six projects for the floating image gallery
 *   (CMS: Home → Floating gallery, else the newest featured projects).
 * - `selected`: three projects for the featured study's artifacts
 *   (CMS: Home → Selected work, else the newest featured projects).
 * - `spotlight`: the "Featured project" exhibition block
 *   (CMS: Home → Spotlight, else the first project).
 *
 * @returns Profile, home sections and the resolved projects.
 */
export const getHomeData = cache(async () => {
  const repository = getRepository();
  const [profile, home, projects] = await Promise.all([
    repository.getProfile(),
    repository.getHomeContent(),
    repository.getProjects(),
  ]);
  const spotlight = pick(projects, home.spotlight.projectSlug ? [home.spotlight.projectSlug] : [], 1)[0] ?? null;
  return {
    profile,
    home,
    projects,
    gallery: pick(projects, home.gallery.projectSlugs, 6),
    selected: pick(projects, home.selectedWork.projectSlugs, 3),
    spotlight,
  };
});

/** Resolved home page data. */
export type HomeData = Awaited<ReturnType<typeof getHomeData>>;

/**
 * Splits text into its first sentence and the rest.
 *
 * @param text - Any text, or nothing.
 * @returns `[first, rest]`; both empty for empty input.
 * @example
 * sentences("One. Two three."); // ["One.", "Two three."]
 */
export function sentences(text: string | null | undefined): [string, string] {
  const clean = (text ?? "").trim();
  const match = clean.match(/^([\s\S]+?[.!?])\s+([\s\S]+)$/);
  return match ? [match[1], match[2]] : [clean, ""];
}

/** Props that point a `Media` slot at a CMS asset, image or video. */
export interface MediaSlot {
  mediaType: "image" | "video";
  image: MediaImage;
  videoFile: string;
  videoPoster: MediaImage;
}

/**
 * Fills one of the template's video slots from a CMS asset: an uploaded video
 * plays (muted, looping, with its poster), an image is shown still.
 *
 * @param asset - The CMS asset, or nothing.
 * @param alt - Alt text to use when the asset has none.
 * @returns Props to spread onto `Media` after its fixed props.
 * @example
 * <Media {...fixedProps} {...toMedia(home.principles.panelImage)} />
 */
export function toMedia(asset: MediaAsset | null | undefined, alt = ""): MediaSlot {
  const still = toImage(asset, alt);
  const isVideo = asset?.kind === "video" && Boolean(asset.src);
  return {
    mediaType: isVideo ? "video" : "image",
    image: still,
    videoFile: isVideo && asset ? asset.src : "",
    videoPoster: still,
  };
}

/**
 * A media slot that plays an optional CMS video over a still image: the
 * video when there is one (with the still as its poster), else the image.
 *
 * @param video - The slot's video, or nothing.
 * @param still - The slot's image; also the video's poster.
 * @param alt - Fallback alt text for the still.
 * @returns Props for a `Media` slot.
 * @example
 * <Media {...toVideoSlot(home.settle.video, home.settle.image)} />
 */
export function toVideoSlot(video: MediaAsset | null | undefined, still: MediaAsset | null | undefined, alt = ""): MediaSlot {
  if (!video?.src) return toMedia(still, alt);
  const poster = toImage(still, alt);
  const ownPoster = video.poster ? { ...poster, src: video.poster } : poster;
  return { mediaType: "video", image: poster, videoFile: video.src, videoPoster: ownPoster };
}

/**
 * A project-driven image, or the block's placeholder when no project fills
 * the spot (or the project has no image for it).
 *
 * @param image - The image from the project (may be empty).
 * @param placeholder - The block's placeholder for this spot, if any.
 * @returns The image to show.
 * @example
 * orPlaceholder(projectImage(gallery[2]), home.gallery.placeholders?.[2]);
 */
export function orPlaceholder(image: MediaImage, placeholder: MediaAsset | null | undefined): MediaImage {
  return image.src ? image : toImage(placeholder);
}

/**
 * A project-driven media slot, or the placeholder's when the project gives
 * it nothing to show.
 *
 * @param slot - The slot from the project (see `toMedia`).
 * @param placeholder - The block's placeholder for this spot, if any.
 * @returns The slot to render.
 * @example
 * <Media {...orPlaceholderMedia(toMedia(spotlight?.cover), home.spotlight.placeholders?.[1])} />
 */
export function orPlaceholderMedia(slot: MediaSlot, placeholder: MediaAsset | null | undefined): MediaSlot {
  return slot.image.src || slot.videoFile ? slot : toMedia(placeholder);
}

/**
 * A short stack label for small captions: a project's first two technologies.
 *
 * @param project - A project, or nothing.
 * @returns For example "Next.js & React"; empty without a project.
 * @example
 * stackLabel(project); // "FastAPI & PostgreSQL"
 */
export function stackLabel(project: Project | null | undefined): string {
  return (project?.tech ?? []).slice(0, 2).join(" & ");
}

/**
 * A project's status label, derived from its links.
 *
 * @param project - A project, or nothing.
 * @returns "Live", "Open source", "In progress", or "" without a project.
 * @example
 * projectStatus({ ...project, links: { live: "https://…", repository: null, video: null } }); // "Live"
 */
export function projectStatus(project: Project | null | undefined): string {
  if (!project) return "";
  return project.links.live ? "Live" : project.links.repository ? "Open source" : "In progress";
}

/**
 * The first and last four-digit years in a project's year field.
 *
 * @param project - A project, or nothing.
 * @returns `[from, to]`; the same year twice for a single year, empty strings without one.
 * @example
 * projectYears({ ...project, year: "2024 – 2025" }); // ["2024", "2025"]
 */
export function projectYears(project: Project | null | undefined): [string, string] {
  const years = project?.year.match(/\d{4}/g) ?? [];
  return [years[0] ?? project?.year ?? "", years[years.length - 1] ?? project?.year ?? ""];
}
