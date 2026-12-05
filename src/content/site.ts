/**
 * @file site.ts
 * @description Content of the public site, read once per request from the CMS
 *              (through the repository) and shaped for the ported layouts:
 *              images become `Media` descriptors, and the home page's project
 *              slots (gallery, selected work, spotlight) are resolved to
 *              the projects the owner chose for them.
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */

import { cache } from "react";
import type { MediaImage } from "@/components/media/Media";
import type { Article, HomeContent, MediaAsset, Project } from "@/content/contracts";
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

/**
 * The projects the owner chose for a home section, in their order. Sections
 * are never filled up with other projects: a spot without a chosen project
 * keeps the section's own image from the CMS, so publishing a project never
 * changes the home page by itself.
 *
 * @param projects - Every published project.
 * @param slugs - The section's chosen project slugs, in order.
 * @param count - How many spots the section has.
 * @returns The chosen projects that exist, at most `count`.
 * @example pickProjects(projects, ["jobmail"], 6) // [the JobMail project] or []
 */
export function pickProjects(projects: Project[], slugs: readonly string[], count: number): Project[] {
  return slugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p))
    .slice(0, count);
}

/**
 * Everything the home page renders, read once per request.
 *
 * - `gallery`: up to six projects for the floating image gallery
 *   (CMS: Home → Floating gallery → Projects).
 * - `selected`: up to three projects for the featured study's artifacts
 *   (CMS: Home → Selected work → Projects).
 * - `spotlight`: the "Featured project" exhibition block
 *   (CMS: Home → Spotlight → Project), or null.
 *
 * Only chosen projects appear; every other spot shows the section's own
 * images (`placeholders` in the CMS).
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
  const spotlight = pickProjects(projects, home.spotlight.projectSlug ? [home.spotlight.projectSlug] : [], 1)[0] ?? null;
  return {
    profile,
    home,
    projects,
    gallery: pickProjects(projects, home.gallery.projectSlugs, 6),
    selected: pickProjects(projects, home.selectedWork.projectSlugs, 3),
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

/** One Selected work thumbnail: its picture and, when a project fills it, the project's words and page. */
export interface SelectedWorkItem {
  image: MediaImage;
  title: string;
  summary: string;
  /** The project's case study, or null for a placeholder spot. */
  href: string | null;
}

/**
 * Resolves the Selected work section's media and thumbnails.
 *
 * The right-hand images are the owner's own when set in the CMS (Home →
 * Selected work → Right image), else the first chosen project's cover and
 * first gallery image, else the section's placeholders 4 and 5. Each of the
 * three thumbnails shows a chosen project (picture, title, summary, link to
 * its case study) or, without one, the matching placeholder and no text.
 *
 * @param block - The Selected work content.
 * @param selected - The chosen projects, in order (see {@link pickProjects}).
 * @returns The two right-hand images and the three thumbnails.
 * @example
 * const work = selectedWork(home.selectedWork, selected);
 * work.items[0].href; // "/work/jobmail" or null
 */
export function selectedWork(
  block: HomeContent["selectedWork"],
  selected: Project[],
): { cover: MediaImage; detail: MediaImage; items: SelectedWorkItem[] } {
  const placeholders = block.placeholders ?? [];
  const lead = selected[0];
  const own = (asset: MediaAsset | null | undefined, otherwise: MediaImage) => {
    const image = toImage(asset);
    return image.src ? image : otherwise;
  };
  return {
    cover: orPlaceholder(own(block.coverImage, toImage(lead?.cover, lead?.title)), placeholders[3]),
    detail: orPlaceholder(own(block.detailImage, galleryImage(lead, 0)), placeholders[4]),
    items: [0, 1, 2].map((index) => {
      const project = selected[index];
      return {
        image: orPlaceholder(projectImage(project), placeholders[index]),
        title: project?.title ?? "",
        summary: project?.summary ?? "",
        href: project ? `/work/${project.slug}` : null,
      };
    }),
  };
}
