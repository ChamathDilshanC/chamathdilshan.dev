/**
 * @file layout.tsx
 * @description Root document shell shared by the public site and the admin panel.
 * Loads the two editorial families (Inter, IBM Plex Mono), self-hosted at build
 * time by next/font, and takes site-wide metadata defaults from the CMS.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-05
 */
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import { getRepository } from "@/content/repositories";
import { absoluteUrl, indexable, siteUrl } from "@/lib/seo";
import "./globals.css";

// Inter is variable: one file covers the 600/700 weights used everywhere.
const inter = Inter({ subsets: ["latin"], variable: "--ff-inter", display: "swap" });
// Metadata labels only use the regular weight.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--ff-plex",
  display: "swap",
});

/** Site-wide defaults, from the CMS's SEO settings. */
export async function generateMetadata(): Promise<Metadata> {
  const repository = getRepository();
  const [seo, profile] = await Promise.all([repository.getSeoContent(), repository.getProfile()]);
  const images = seo.socialImage ? [absoluteUrl(seo.socialImage.src)] : undefined;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: seo.defaultTitle, template: `%s — ${seo.siteName}` },
    description: seo.defaultDescription,
    applicationName: seo.siteName,
    authors: [{ name: profile.name, url: siteUrl }],
    openGraph: { type: "website", siteName: seo.siteName, url: siteUrl, locale: "en_US", ...(images ? { images } : {}) },
    twitter: { card: "summary_large_image", ...(images ? { images } : {}) },
    // Preview deployments of unreleased work must never be indexed.
    robots: indexable() ? undefined : { index: false, follow: false },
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

export const viewport: Viewport = {
  themeColor: "#050609",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
