/**
 * @file seo.ts
 * @description Metadata helpers shared by every public route: canonical URLs,
 * Open Graph/Twitter fields, the indexing switch and nonce-aware JSON-LD.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { Metadata } from "next";
import { createElement, type ReactNode } from "react";

export const siteUrl = "https://chamathdilshan.com";
export const siteName = "Chamath Dilshan";

/** Every static public route (sitemap, link checks). Admin routes never belong here. */
export const STATIC_ROUTES = ["/", "/work", "/thoughts", "/contact", "/privacy-policy", "/terms-of-use"] as const;

/**
 * Whether search engines may index this deployment.
 *
 * Vercel preview and development deployments carry unreleased (and, in
 * Phase 01, fixture-backed) content, so they are always `noindex`. Only the
 * production deployment, or a self-hosted build without VERCEL_ENV, is
 * indexable.
 */
export function indexable(env: NodeJS.ProcessEnv = process.env): boolean {
  const target = env.VERCEL_ENV;
  return target === undefined || target === "production";
}

/** Resolves a site path (or keeps an absolute URL) against the canonical origin. */
export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString();
}

export interface PageMetadataInput {
  title: string;
  description: string;
  /** Site path used for the canonical link, e.g. "/work". */
  path: string;
  image?: string | null;
  type?: "website" | "article";
  publishedTime?: string;
  /** The site's name on social cards; the CMS's value when known. */
  siteName?: string;
}

/**
 * Builds a route's metadata with a canonical URL and matching social cards.
 *
 * @param input - Title, description, path and optional social image.
 * @returns Metadata merged by Next.js over the root layout's defaults.
 */
export function pageMetadata({ title, description, path, image, type = "website", publishedTime, siteName: name = siteName }: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const images = image ? [absoluteUrl(image)] : undefined;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      title,
      description,
      url,
      siteName: name,
      ...(images ? { images } : {}),
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title,
      description,
      ...(images ? { images } : {}),
    },
  };
}

/**
 * Serialises structured data so it cannot close its own script element.
 * `<` is escaped because JSON allows it inside strings but HTML does not.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Renders a JSON-LD script. It is a data block, not executable script, so the
 * CSP's script rules don't apply to it and the page stays prerenderable.
 *
 * @param props.data - The structured data.
 * @returns The `<script type="application/ld+json">` element.
 * @example <JsonLd data={{ "@type": "Person", name: "…" }} />
 */
export function JsonLd({ data }: { data: Record<string, unknown> }): ReactNode {
  return createElement("script", {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: serializeJsonLd(data) },
  });
}
