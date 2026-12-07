/**
 * @file pages.ts
 * @description Which CMS sections and collections make up each public route,
 * and the reverse lookup used to preview a section.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-08
 */
import { ADMIN } from "./navigation";

export type PublicPage = {
  title: string;
  path: string;
  sections: string[];
  collection?: { label: string; href: string };
};

const HOME = [
  "layout",
  "hero",
  "statement",
  "gallery",
  "principles",
  "settle",
  "selected-work",
  "archive",
  "disciplines",
  "unknown",
  "emblem",
  "pillars",
  "quote",
  "spotlight",
  "testimonials",
  "about",
].map((name) => `v2.home.${name}`);

export const PUBLIC_PAGES: PublicPage[] = [
  { title: "Home", path: "/", sections: HOME },
  { title: "About", path: "/about", sections: ["v2.about", "v2.profile", "v2.chat"], collection: { label: "Experience and skills", href: `${ADMIN}/experience` } },
  { title: "Work", path: "/work", sections: ["v2.page.work"], collection: { label: "Manage projects", href: `${ADMIN}/projects` } },
  { title: "Thoughts", path: "/thoughts", sections: ["v2.page.thoughts"], collection: { label: "Manage articles", href: `${ADMIN}/blog` } },
  { title: "Credentials", path: "/credentials", sections: ["v2.page.credentials"], collection: { label: "Manage credentials", href: `${ADMIN}/credentials` } },
  { title: "Contact", path: "/contact", sections: ["v2.page.contact", "v2.profile"] },
  { title: "Everywhere", path: "/", sections: ["v2.profile", "v2.navigation", "v2.seo", "v2.chat", "v2.interface"] },
  { title: "Privacy policy", path: "/privacy-policy", sections: ["v2.legal.privacy"] },
  { title: "Terms of use", path: "/terms-of-use", sections: ["v2.legal.terms"] },
];

/**
 * @param key - A section key.
 * @returns The route of the new site that shows it, or null for sections of the
 * current production site.
 * @example previewPath("v2.page.contact") // "/contact"
 */
export function previewPath(key: string): string | null {
  if (!key.startsWith("v2.")) return null;
  // The assistant appears everywhere, but its panel lives on the About page.
  if (key === "v2.chat") return "/about";
  return PUBLIC_PAGES.find((page) => page.sections.includes(key))?.path ?? "/";
}
