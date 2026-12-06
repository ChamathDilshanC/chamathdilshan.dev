/**
 * @file layout.tsx
 * @description Root layout of the public site: the site document (styles and
 *              persistent chrome) and default metadata taken from the CMS's
 *              SEO settings. The admin (/ChamathDilshanC) has its own root layout.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-07
 */

import type { Metadata, Viewport } from "next";
import { SiteDocument } from "@/components/layout/SiteDocument";
import { getRepository } from "@/content/repositories";
import { absoluteUrl, DEFAULT_OG_IMAGE, indexable, siteUrl } from "@/lib/seo";

/**
 * Site-wide metadata defaults from the CMS (SEO defaults and profile).
 *
 * @returns Title template, description, social cards, icons and robots rules.
 */
export async function generateMetadata(): Promise<Metadata> {
  const repository = getRepository();
  const [seo, profile] = await Promise.all([repository.getSeoContent(), repository.getProfile()]);
  // The CMS social image when set, else the generated card (src/app/og.png).
  const images = [absoluteUrl(seo.socialImage?.src || DEFAULT_OG_IMAGE.url)];
  return {
    metadataBase: new URL(siteUrl),
    title: { default: seo.defaultTitle, template: `%s — ${seo.siteName}` },
    description: seo.defaultDescription,
    applicationName: seo.siteName,
    authors: [{ name: profile.name, url: siteUrl }],
    openGraph: { type: "website", siteName: seo.siteName, url: siteUrl, locale: "en_US", images },
    twitter: { card: "summary_large_image", images },
    // Preview deployments must never be indexed.
    robots: indexable() ? { "max-image-preview": "large" } : { index: false, follow: false },
    icons: {
      icon: [
        { url: "/favicon.ico", type: "image/x-icon", sizes: "48x48" },
        { url: "/icon.png", type: "image/png", sizes: "48x48" },
      ],
      shortcut: "/favicon.ico",
      apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
    },
  };
}

/** Viewport configuration (matches the original `width=device-width`). */
export const viewport: Viewport = { width: "device-width", themeColor: "#050609" };

/**
 * Wraps every public page in the site document.
 *
 * @param props.children - The page body.
 * @returns The public `<html>` document.
 */
export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>): React.JSX.Element {
  return <SiteDocument>{children}</SiteDocument>;
}
