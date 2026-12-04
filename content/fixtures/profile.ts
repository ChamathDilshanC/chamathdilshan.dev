/**
 * @file profile.ts
 * @description Owner profile and site navigation fixtures. Facts (name, email,
 * GitHub, role) match the live site's `site` section; nothing is invented.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-04
 */
import type { Navigation, Profile } from "../contracts";
import { media } from "./media";

export const profile: Profile = {
  name: "Chamath Dilshan",
  wordmark: "chamath",
  heroLetters: ["CHA", "MA", "TH"],
  role: "Software Engineer",
  monogram: "CD",
  location: "Sri Lanka",
  availability: "Remote, worldwide",
  email: "chamathdilshan.dev@gmail.com",
  summary: "Software engineer building fast, accessible web apps, APIs and cloud platforms.",
  socials: [
    { network: "github", label: "GitHub", href: "https://github.com/ChamathDilshanC" },
    { network: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/chamathdilsahnc/" },
    { network: "x", label: "X (Twitter)", href: "https://x.com/ChamathColonne" },
    { network: "instagram", label: "Instagram", href: "https://www.instagram.com/chamath_dilshan_c/?hl=en" },
    { network: "youtube", label: "YouTube", href: "https://www.youtube.com/@ChamathDilshan-m7d" },
    { network: "vimeo", label: "Vimeo", href: "https://vimeo.com/user266594061" },
    { network: "email", label: "Email", href: "mailto:chamathdilshan.dev@gmail.com" },
  ],
  portraits: {
    hero: media.portraitViolet,
    about: media.portraitViolet,
    quote: media.portraitWide,
    contact: media.painting,
    avatar: media.portraitViolet,
  },
  brand: {
    logo: { kind: "image", src: "/images/brand/logo.png", alt: "", poster: null },
    signature: { kind: "image", src: "/images/brand/signature.svg", alt: "Chamath Dilshan signature", poster: null },
  },
};

export const navigation: Navigation = {
  primary: [
    { key: "home", label: "Home", href: "/" },
    { key: "work", label: "Work", href: "/work" },
    { key: "about", label: "About", href: "/about" },
    { key: "thoughts", label: "Thoughts", href: "/thoughts" },
    { key: "contact", label: "Contact", href: "/contact" },
  ],
  secondary: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms Of Use", href: "/terms-of-use" },
  ],
};
