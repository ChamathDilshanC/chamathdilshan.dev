/**
 * @file next.config.ts
 * @description Next.js configuration: security headers, Cloudinary image
 * delivery, and the permanent redirects that keep the old /projects and /blog
 * URLs working after the editorial redesign.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-03
 */
import type { NextConfig } from "next";
import { securityHeaders } from "./lib/security-headers";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // Uploaded media is served from Cloudinary's CDN. Cloudinary images use the
  // custom loader in lib/media.ts (Cloudinary resizes and converts them), so
  // this pattern only matters for any image rendered without that loader.
  // (CACHING.md §12)
  images: {
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
    minimumCacheTTL: 2592000,
    formats: ["image/avif", "image/webp"],
    // Next 16 only serves listed qualities. 75 is the default; 85 is used for
    // large hero imagery where compression banding shows on dark gradients.
    qualities: [75, 85],
  },

  // The redesign renames /projects to /work and /blog to /thoughts. 308s keep
  // inbound links, bookmarks and search rankings pointing at the new URLs.
  async redirects() {
    return [
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/projects/:slug", destination: "/work/:slug", permanent: true },
      { source: "/blog", destination: "/thoughts", permanent: true },
      { source: "/blog/:slug", destination: "/thoughts/:slug", permanent: true },
    ];
  },

  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Admin surface must never be cached by any shared cache.
        // (CACHING.md §15, SECURITY.md §8)
        source: "/ChamathDilshanC/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
        ],
      },
    ];
  },
};

export default nextConfig;
