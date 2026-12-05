/**
 * @file site-metadata.ts
 * @description Route metadata that takes the site's name and default sharing
 * image from the CMS. Kept apart from seo.ts, which stays free of content
 * access.
 *
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */
import type { Metadata } from "next";
import { getRepository } from "@/content/repositories";
import { pageMetadata, type PageMetadataInput } from "@/lib/seo";

/**
 * @param input - The page's own title, description, path and image.
 * @returns Metadata with the CMS's site name, and its default image when the
 * page has none.
 * @example return siteMetadata({ ...work.meta, path: "/work" });
 */
export async function siteMetadata(input: PageMetadataInput): Promise<Metadata> {
  const seo = await getRepository().getSeoContent();
  return pageMetadata({ ...input, siteName: seo.siteName, image: input.image ?? seo.socialImage?.src ?? null });
}
