/**
 * @file social.ts
 * @description Fallback social profile URLs (used when the CMS profile has no
 *              link for a platform), plus the attributes every external
 *              profile link shares.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import type { SocialLink } from "@/content/contracts";

/** Platforms with a public profile, in the order the icon rows show them. */
export type SocialPlatform = "github" | "vimeo" | "youtube" | "instagram" | "x" | "linkedin";

/** One social profile: its display name and exact profile URL. */
export interface SocialProfile {
  /** Platform name as people know it, used in accessible labels. */
  label: string;
  /** Profile URL, kept exactly as published (including any query string). */
  url: string;
}

/** Every social profile, keyed by platform. Edit URLs here only. */
export const SOCIAL_PROFILES: Readonly<Record<SocialPlatform, SocialProfile>> = {
  github: { label: "GitHub", url: "https://github.com/ChamathDilshanC" },
  vimeo: { label: "Vimeo", url: "https://vimeo.com/user266594061" },
  youtube: { label: "YouTube", url: "https://www.youtube.com/@ChamathDilshan-m7d" },
  instagram: { label: "Instagram", url: "https://www.instagram.com/chamath_dilshan_c/?hl=en" },
  x: { label: "X (Twitter)", url: "https://x.com/ChamathColonne" },
  linkedin: { label: "LinkedIn", url: "https://www.linkedin.com/in/chamathdilsahnc/" },
};

/** Anchor attributes shared by every external social profile link. */
export interface SocialLinkProps {
  href: string;
  target: "_blank";
  rel: "noopener noreferrer";
  "aria-label": string;
}

/**
 * Builds the attributes for a link to one social profile: the profile URL,
 * a new tab without opener access, and a label that names the platform and
 * says the link opens a new tab (icon-only links have no other text).
 *
 * @param {SocialPlatform} platform - Which profile to link to.
 * @param {readonly SocialLink[]} [socials] - The CMS profile's links; the one for
 *        `platform` wins over the fallback URL.
 * @returns {SocialLinkProps} Attributes to spread onto an `<a>` element.
 * @example
 * <a {...socialLinkProps("github", profile.socials)} className="...">GITHUB</a>
 */
export function socialLinkProps(platform: SocialPlatform, socials: readonly SocialLink[] = []): SocialLinkProps {
  const { label, url } = SOCIAL_PROFILES[platform];
  const cms = socials.find((s) => s.network === platform)?.href;
  return {
    href: cms || url,
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": `Chamath Dilshan on ${label} (opens in a new tab)`,
  };
}
