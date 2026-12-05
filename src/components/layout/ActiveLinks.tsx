/**
 * @file ActiveLinks.tsx
 * @description Marks links that point to the current route with
 *              `data-framer-page-link-current`, like the original site does
 *              server-side. Because the navigation and footer live in the
 *              persistent root layout, the marker is kept in sync on every
 *              client-side navigation.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Attribute the typography presets use to style "current page" links. */
const CURRENT = "data-framer-page-link-current";

/**
 * Normalises an `href` to a comparable pathname (no hash, query or trailing slash).
 *
 * @param {string} href - Raw `href` attribute value.
 * @returns {string | null} Pathname, or `null` for in-page anchors (`/#about-me`) and external links.
 * @example
 * linkPath("/work"); // "/work"
 * linkPath("/#about-me"); // null
 */
function linkPath(href: string): string | null {
  if (!href.startsWith("/") || href.includes("#")) return null;
  const path = href.split("?")[0];
  return path.length > 1 ? path.replace(/\/$/, "") : path;
}

/**
 * Keeps `data-framer-page-link-current` in sync with the current pathname.
 *
 * Behaviour: renders nothing. Side effects: after every navigation, toggles
 * the attribute on all internal links inside `#main`.
 *
 * @returns {null} Renders no markup.
 * @example
 * <ActiveLinks />
 */
export function ActiveLinks(): null {
  const pathname = usePathname();
  useEffect(() => {
    document.querySelectorAll<HTMLAnchorElement>("#main a[href]").forEach((a) => {
      const path = linkPath(a.getAttribute("href") ?? "");
      if (path !== null && path === pathname) a.setAttribute(CURRENT, "true");
      else a.removeAttribute(CURRENT);
    });
  }, [pathname]);
  return null;
}
