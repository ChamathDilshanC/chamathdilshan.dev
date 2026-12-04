/**
 * @file media.ts
 * @description Cloudinary delivery helpers.
 *
 * Uploaded images are resized, compressed and converted (AVIF/WebP) by
 * Cloudinary itself through URL transformations, so next/image only asks for
 * the width it needs instead of re-optimising the file.
 *
 * @author ChamathDilshanC
 * @created 2026-11-05
 * @lastModified 2026-12-05
 */
import type { MediaAsset, Project } from "@/content/contracts";
import type { ImageLoaderProps } from "next/image";

const CLOUDINARY = "https://res.cloudinary.com/";

export const isCloudinary = (src: string) => src.startsWith(CLOUDINARY);

/** Insert a transformation right after `/upload/`. */
function transform(src: string, kind: "image" | "video", params: string): string {
  const marker = `/${kind}/upload/`;
  const at = src.indexOf(marker);
  if (at === -1) return src;
  const head = src.slice(0, at + marker.length);
  return `${head}${params}/${src.slice(at + marker.length)}`;
}

/** next/image loader for Cloudinary image URLs. */
export function cloudinaryLoader({ src, width, quality }: ImageLoaderProps): string {
  if (!src.includes("/image/upload/")) return src;
  return transform(src, "image", `f_auto,q_${quality ?? "auto"},c_limit,w_${width}`);
}

/**
 * next/image loader for a Cloudinary video's still frame: the public site uses
 * these as image covers (articles are published with short video covers), so
 * the poster is requested at exactly the width the layout needs.
 */
export function videoPosterLoader({ src, width }: ImageLoaderProps): string {
  const poster = videoPoster(src);
  return poster ? poster.replace("w_1600", `w_${width}`) : src;
}

/** Cloudinary videos: automatic quality and codec for the visitor's browser. */
export function videoSrc(src: string): string {
  return isCloudinary(src) ? transform(src, "video", "q_auto,vc_auto") : src;
}

/** First frame of a Cloudinary video as a JPEG, for the poster. */
export function videoPoster(src: string): string | undefined {
  if (!isCloudinary(src) || !src.includes("/video/upload/")) return undefined;
  const withoutExt = src.replace(/\.[a-z0-9]+$/i, "");
  return `${transform(withoutExt, "video", "so_0,f_jpg,q_auto,c_limit,w_1600")}.jpg`;
}

/**
 * A 32px JPEG of a Cloudinary image (well under 1 KB), inlined as the blurred
 * preview shown while the real image loads. Null when the image is not on
 * Cloudinary.
 */
export function placeholderUrl(src: string): string | null {
  if (!isCloudinary(src) || !src.includes("/image/upload/")) return null;
  return transform(src, "image", "f_jpg,q_60,w_32");
}

/**
 * Cloudinary's face detection for an image, as JSON instead of pixels
 * (`fl_getinfo` with a face crop). Null when the image is not on Cloudinary.
 */
export function faceInfoUrl(src: string): string | null {
  if (!isCloudinary(src) || !src.includes("/image/upload/")) return null;
  return transform(src, "image", "c_crop,g_faces,fl_getinfo");
}

type Box = { x: number; y: number; width: number; height: number };

export type FaceInfo = {
  input?: { width?: number; height?: number };
  /** One list of faces; `[[]]` when none was found. */
  landmarks?: unknown[][];
  /** The crop around every face (the whole image when there is none). */
  resize?: Box[];
};

/** The box around every face, as fractions of the image from its top-left corner, or null when there is no face. */
export function faceArea(info: FaceInfo): Box | null {
  const width = info.input?.width;
  const height = info.input?.height;
  const box = info.resize?.[0];
  if (!info.landmarks?.[0]?.length || !box || !width || !height) return null;
  return { x: box.x / width, y: box.y / height, width: box.width / width, height: box.height / height };
}

/** A small preview thumbnail for the admin panel. */
export function thumbnail(src: string, width = 320): string {
  if (!isCloudinary(src)) return src;
  if (src.includes("/video/upload/")) return videoPoster(src)?.replace("w_1600", `w_${width}`) ?? src;
  return cloudinaryLoader({ src, width, quality: undefined });
}

/**
 * The picture a project card shows: the owner's thumbnail, else the hero media.
 *
 * @param project - A project.
 * @returns The asset to draw on cards.
 * @example <MediaImage asset={cardImage(project)} sizes="250px" />
 */
export function cardImage(project: Pick<Project, "cover" | "thumbnail">): MediaAsset {
  return project.thumbnail ?? project.cover;
}
