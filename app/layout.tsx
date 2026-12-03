/**
 * @file layout.tsx
 * @description Root document shell shared by the public site and the admin panel.
 * Loads the two editorial families (Inter, IBM Plex Mono), self-hosted at build
 * time by next/font, and defines site-wide metadata defaults.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-03
 */
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import { indexable, siteUrl } from "@/lib/seo";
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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Chamath Dilshan — Software Engineer",
    template: "%s — Chamath Dilshan",
  },
  description: "Software engineer building fast, accessible web apps, APIs and cloud platforms.",
  applicationName: "Chamath Dilshan",
  authors: [{ name: "Chamath Dilshan", url: siteUrl }],
  openGraph: { type: "website", siteName: "Chamath Dilshan", url: siteUrl, locale: "en_US" },
  twitter: { card: "summary_large_image" },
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
