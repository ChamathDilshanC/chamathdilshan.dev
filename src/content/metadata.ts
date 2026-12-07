/**
 * @file metadata.ts
 * @description Page metadata of the public routes, read from the CMS: SEO
 *              defaults (home), the work/thoughts/contact page settings and the
 *              legal documents.
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-08
 */

import type { Metadata } from "next";
import { getRepository } from "@/content/repositories";
import { pageMetadata } from "@/lib/seo";

/** Public routes with fixed metadata. */
export type StaticRoute = "/" | "/work" | "/thoughts" | "/credentials" | "/contact" | "/privacy-policy" | "/terms-of-use";

/**
 * Builds the metadata of a fixed public route from the CMS.
 *
 * @param route - The route path.
 * @returns Title, description, canonical URL and social cards.
 * @example
 * export const generateMetadata = () => routeMetadata("/contact");
 */
export async function routeMetadata(route: StaticRoute): Promise<Metadata> {
  const repository = getRepository();
  const seo = await repository.getSeoContent();
  const image = seo.socialImage?.src || null;
  if (route === "/") {
    return { ...pageMetadata({ ...seo.home, path: "/", image, siteName: seo.siteName }), title: { absolute: seo.home.title } };
  }
  if (route === "/privacy-policy" || route === "/terms-of-use") {
    const doc = await repository.getLegalDocument(route.slice(1) as "privacy-policy" | "terms-of-use");
    return pageMetadata({ title: doc.title, description: doc.intro, path: route, image, siteName: seo.siteName });
  }
  const pages = await repository.getPageContent();
  const meta = pages[route.slice(1) as "work" | "thoughts" | "credentials" | "contact"].meta;
  return pageMetadata({ ...meta, path: route, image, siteName: seo.siteName });
}
