/**
 * @file next.config.ts
 * @description Next.js configuration: security headers (incl. the public CSP), Cloudinary image
 *              delivery, long-lived caching of the self-hosted fonts, and the
 *              permanent redirects that keep the old /projects and /blog URLs
 *              working.
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-05
 */

import path from "node:path";
import type { NextConfig } from "next";
import { publicContentSecurityPolicy, securityHeaders } from "./src/lib/security-headers";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // Two root layouts (site and admin): unknown URLs render app/global-not-found.tsx.
    globalNotFound: true,
  },
  turbopack: {
    // Pin the application root to this folder: a lockfile higher up the
    // directory tree would otherwise make Turbopack infer a far wider root.
    root: path.resolve(__dirname),
  },
  // Uploaded media is served from Cloudinary's CDN (see src/lib/media.ts).
  images: {
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
    minimumCacheTTL: 2592000,
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  // /projects and /blog were renamed to /work and /thoughts; 308s keep old links working.
  async redirects() {
    return [
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/projects/:slug", destination: "/work/:slug", permanent: true },
      { source: "/blog", destination: "/thoughts", permanent: true },
      { source: "/blog/:slug", destination: "/thoughts/:slug", permanent: true },
      // The About section now lives on the home page.
      { source: "/about", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Public pages are prerendered, so their policy is static. The admin gets
      // a strict per-request nonce policy from src/proxy.ts instead.
      {
        source: "/:path((?!ChamathDilshanC(?:/|$)).*)",
        headers: [{ key: "Content-Security-Policy", value: publicContentSecurityPolicy() }],
      },
      // The admin surface must never be stored by a shared cache.
      { source: "/ChamathDilshanC/:path*", headers: [{ key: "Cache-Control", value: "private, no-store, max-age=0" }] },
      // Font files are named after a content hash, so they can be cached "forever".
      { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
};

export default nextConfig;
