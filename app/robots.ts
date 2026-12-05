/**
 * @file robots.ts
 * @description robots.txt. Production allows crawling of the public site and
 * keeps the admin surface and API out of search; every other deployment
 * (previews, development) disallows everything.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-03
 */
import type { MetadataRoute } from "next";
import { indexable, siteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  if (!indexable()) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // The admin surface is not secret, but it must not be indexed.
      // Security comes from server-side authorization, not from this file.
      // (/_next/ stays crawlable: search engines need the CSS and JS to render pages.)
      disallow: ["/ChamathDilshanC", "/ChamathDilshanC/", "/api/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
