/**
 * @file media-image.tsx
 * @description Editorial image: next/image with the right loader for each
 * source and the reference's monochrome treatment.
 *
 * - Cloudinary images: Cloudinary resizes and converts them (AVIF/WebP), so
 *   Next never re-optimises them (custom loader).
 * - Cloudinary videos (article covers): a still frame from the video, sized
 *   per breakpoint, is shown as the image.
 * - Local renders under /public: Next's built-in optimiser.
 *
 * Client component because loaders are functions, which cannot cross the
 * server/client boundary as props.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-04
 */
"use client";

import Image from "next/image";
import type { MediaAsset } from "@/content/contracts";
import { cloudinaryLoader, isCloudinary, videoPosterLoader } from "@/lib/media";
import { cn } from "@/lib/utils";

export type ImageTone = "mono" | "mono-dark" | "natural";

interface MediaImageProps {
  asset: MediaAsset;
  /** Responsive `sizes` hint; required because images fill their frame. */
  sizes: string;
  className?: string;
  /** Wrapper classes (the frame). */
  frameClassName?: string;
  tone?: ImageTone;
  /**
   * Above-the-fold (likely LCP) image: load eagerly at high priority. Next 16
   * recommends this over `preload` unless the image is discovered late.
   */
  eager?: boolean;
  quality?: 75 | 85;
  /** Overrides the asset's alt (e.g. "" when an adjacent heading names it). */
  alt?: string;
}

const toneClass: Record<ImageTone, string> = {
  mono: "img-mono",
  "mono-dark": "img-mono-dark",
  natural: "",
};

export function MediaImage({
  asset,
  sizes,
  className,
  frameClassName,
  tone = "mono",
  eager = false,
  quality = 75,
  alt,
}: MediaImageProps) {
  const isVideo = asset.kind === "video";
  const src = isVideo && asset.poster ? asset.poster : asset.src;
  const loader = !isCloudinary(src) ? undefined : isVideo && !asset.poster ? videoPosterLoader : cloudinaryLoader;

  return (
    <div className={cn("relative overflow-hidden", frameClassName)}>
      <Image
        src={src}
        alt={alt ?? asset.alt}
        fill
        sizes={sizes}
        loader={loader}
        quality={quality}
        // The owner's focal point (set in the CMS) wins over the slot's default crop.
        style={asset.focus ? { objectPosition: `${asset.focus.x}% ${asset.focus.y}%` } : undefined}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        className={cn("object-cover", toneClass[tone], className)}
      />
    </div>
  );
}
