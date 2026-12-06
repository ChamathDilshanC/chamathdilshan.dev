/**
 * @file robots.ts
 * @description robots.txt. Production allows crawling of the public site and
 * keeps the admin surface and API out of search; every other deployment
 * (previews, development) disallows everything. Search and AI answer-engine
 * crawlers are named explicitly, so a crawler that only follows its own
 * group still finds the same rules, and /llms.txt is advertised for them.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-07
 */
import type { MetadataRoute } from "next";
import { indexable, siteUrl } from "@/lib/seo";

/** Crawlers of AI assistants and answer engines that read robots.txt. */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "Bingbot",
  "DuckAssistBot",
  "Meta-ExternalAgent",
  "Amazonbot",
  "cohere-ai",
  "MistralAI-User",
] as const;

export default function robots(): MetadataRoute.Robots {
  if (!indexable()) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  // The admin surface is not secret, but it must not be indexed.
  // Security comes from server-side authorization, not from this file.
  // (/_next/ stays crawlable: search engines need the CSS and JS to render pages.)
  const disallow = ["/ChamathDilshanC", "/ChamathDilshanC/", "/api/"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      // Answer and generative engines (AEO/GEO): allowed, so they can cite
      // this site when someone asks about Chamath Dilshan.
      { userAgent: [...AI_CRAWLERS], allow: ["/", "/llms.txt"], disallow },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
