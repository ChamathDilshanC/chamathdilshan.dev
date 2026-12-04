/**
 * @file navigation.ts
 * @description The admin's information architecture: grouped modules, which one
 * a path belongs to, and the breadcrumb trail.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
import {
  IconActivity,
  IconArticle,
  IconBriefcase,
  IconChartLine,
  IconFiles,
  IconHistory,
  IconLayoutDashboard,
  IconLayoutGrid,
  IconNavigation,
  IconPalette,
  IconPhoto,
  IconMessageCircle,
  IconPlugConnected,
  IconQuote,
  IconSchool,
  IconSearch,
  IconSettings,
  IconShieldLock,
  IconSparkles,
  IconStack2,
  IconTimeline,
} from "@tabler/icons-react";
import { humanize } from "@/lib/admin/schema";

export const ADMIN = "/ChamathDilshanC";

export type NavEntry = { href: string; label: string; icon: typeof IconPhoto; keywords?: string };

export const NAV_GROUPS: Array<{ title: string; items: NavEntry[] }> = [
  {
    title: "Overview",
    items: [
      { href: `${ADMIN}/dashboard`, label: "Overview", icon: IconLayoutDashboard, keywords: "dashboard home status" },
      { href: `${ADMIN}/analytics`, label: "Analytics", icon: IconChartLine, keywords: "visitors views traffic statistics" },
    ],
  },
  {
    title: "Content",
    items: [
      { href: `${ADMIN}/pages`, label: "Pages", icon: IconFiles },
      { href: `${ADMIN}/sections`, label: "Sections", icon: IconLayoutGrid },
      { href: `${ADMIN}/projects`, label: "Projects", icon: IconBriefcase, keywords: "work case studies" },
      { href: `${ADMIN}/projects/studio`, label: "GitHub AI Studio", icon: IconSparkles, keywords: "gemini groq openrouter import" },
      { href: `${ADMIN}/blog`, label: "Thoughts & articles", icon: IconArticle, keywords: "journal blog posts" },
    ],
  },
  {
    title: "Profile",
    items: [
      { href: `${ADMIN}/experience`, label: "Experience", icon: IconTimeline },
      { href: `${ADMIN}/skills`, label: "Skills & technologies", icon: IconStack2 },
      { href: `${ADMIN}/sections/v2.home.testimonials`, label: "Testimonials", icon: IconQuote, keywords: "quotes recommendations" },
      { href: `${ADMIN}/sections/v2.chat`, label: "AI assistant", icon: IconMessageCircle, keywords: "chat chatbot visibility" },
      { href: `${ADMIN}/sections/v2.about`, label: "Education & recognition", icon: IconSchool, keywords: "awards certifications videos about" },
    ],
  },
  {
    title: "Design",
    items: [
      { href: `${ADMIN}/media`, label: "Media library", icon: IconPhoto, keywords: "images videos cloudinary cleanup" },
      { href: `${ADMIN}/sections/v2.profile`, label: "Branding & appearance", icon: IconPalette, keywords: "logo signature portraits name" },
      { href: `${ADMIN}/sections/v2.seo`, label: "SEO", icon: IconSearch, keywords: "titles descriptions social image" },
      { href: `${ADMIN}/sections/v2.navigation`, label: "Navigation & social links", icon: IconNavigation, keywords: "menu header footer" },
    ],
  },
  {
    title: "System",
    items: [
      { href: `${ADMIN}/sections/site`, label: "Site settings", icon: IconSettings, keywords: "availability current site" },
      { href: `${ADMIN}/integrations`, label: "Integrations", icon: IconPlugConnected, keywords: "health api database cloudinary github" },
      { href: `${ADMIN}/audit-logs`, label: "Activity logs", icon: IconHistory, keywords: "audit" },
      { href: `${ADMIN}/security`, label: "Security", icon: IconShieldLock, keywords: "session sign in" },
    ],
  },
];

export const ADMIN_NAV: NavEntry[] = NAV_GROUPS.flatMap((group) => group.items);

export const ACTIVITY_ICON = IconActivity;

/**
 * @param pathname - The current admin path.
 * @returns The most specific module containing it.
 * @example activeEntry("/ChamathDilshanC/projects/studio")?.label // "GitHub AI Studio"
 */
export function activeEntry(pathname: string): NavEntry | undefined {
  return ADMIN_NAV.filter((entry) => pathname === entry.href || pathname.startsWith(`${entry.href}/`)).sort(
    (a, b) => b.href.length - a.href.length,
  )[0];
}

export type Crumb = { label: string; href?: string };

/**
 * @param pathname - The current admin path.
 * @returns The module, followed by the page within it.
 */
export function breadcrumbs(pathname: string): Crumb[] {
  const entry = activeEntry(pathname);
  if (!entry) return [{ label: "Admin" }];
  if (pathname === entry.href) return [{ label: entry.label }];
  const rest = pathname.slice(entry.href.length + 1).split("/");
  const last = decodeURIComponent(rest.at(-1) ?? "");
  const label = /^\d+$/.test(last) ? "Edit" : last.replace(/^v2\./, "").split(".").map(humanize).join(" · ");
  return [{ label: entry.label, href: entry.href }, { label }];
}
