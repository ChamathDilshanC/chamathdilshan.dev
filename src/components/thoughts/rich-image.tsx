/**
 * @file rich-image.tsx
 * @description An image inside a rich article body, shown uncropped. Client
 * component because the Cloudinary loader is a function.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
"use client";

import Image from "next/image";
import { cloudinaryLoader, isCloudinary } from "@/lib/media";

/**
 * @param src - Image address.
 * @param alt - Description; empty marks it decorative.
 * @param width - Original width when known, which reserves the right space.
 * @param height - Original height when known.
 */
export function RichImage({ src, alt, width, height }: { src: string; alt: string; width: number | null; height: number | null }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width && height ? width : 1600}
      height={width && height ? height : 900}
      sizes="(min-width: 810px) 46rem, 100vw"
      loader={isCloudinary(src) ? cloudinaryLoader : undefined}
      loading="lazy"
    />
  );
}
