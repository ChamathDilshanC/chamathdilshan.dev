/**
 * @file navigation.ts
 * @description The admin's information architecture: grouped modules, which one
 * a path belongs to, and the breadcrumb trail.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-08
 */
import {
  ActivityIcon,
  AwardIcon,
  BriefcaseIcon,
  ChartLineIcon,
  FilesIcon,
  GraduationCapIcon,
  HistoryIcon,
  ImageIcon,
  LayersIcon,
  LayoutDashboardIcon,
  LayoutGridIcon,
  MessageCircleIcon,
  MilestoneIcon,
  NavigationIcon,
  NewspaperIcon,
  PaletteIcon,
  PlugIcon,
  QuoteIcon,
  SearchIcon,
  SettingsIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TypeIcon,
} from "lucide-react";
import { humanize } from "@/lib/admin/schema";

export const ADMIN = "/ChamathDilshanC";

export type NavEntry = { href: string; label: string; icon: typeof ImageIcon; keywords?: string };

export const NAV_GROUPS: Array<{ title: string; items: NavEntry[] }> = [
  {
    title: "Overview",
    items: [
      { href: `${ADMIN}/dashboard`, label: "Overview", icon: LayoutDashboardIcon, keywords: "dashboard home status" },
      { href: `${ADMIN}/analytics`, label: "Analytics", icon: ChartLineIcon, keywords: "visitors views traffic statistics" },
    ],
  },
  {
    title: "Content",
    items: [
      { href: `${ADMIN}/pages`, label: "Pages", icon: FilesIcon },
      { href: `${ADMIN}/sections`, label: "Sections", icon: LayoutGridIcon },
      { href: `${ADMIN}/projects`, label: "Projects", icon: BriefcaseIcon, keywords: "work case studies" },
      { href: `${ADMIN}/projects/studio`, label: "GitHub AI Studio", icon: SparklesIcon, keywords: "gemini groq openrouter import" },
      { href: `${ADMIN}/blog`, label: "Thoughts & articles", icon: NewspaperIcon, keywords: "journal blog posts" },
    ],
  },
  {
    title: "Profile",
    items: [
      { href: `${ADMIN}/experience`, label: "Experience", icon: MilestoneIcon },
      { href: `${ADMIN}/credentials`, label: "Credentials", icon: AwardIcon, keywords: "certificates certifications badges credly linkedin learning aws" },
      { href: `${ADMIN}/skills`, label: "Skills & technologies", icon: LayersIcon },
      { href: `${ADMIN}/sections/v2.home.testimonials`, label: "Testimonials", icon: QuoteIcon, keywords: "quotes recommendations" },
      { href: `${ADMIN}/sections/v2.chat`, label: "AI assistant", icon: MessageCircleIcon, keywords: "chat chatbot visibility" },
      { href: `${ADMIN}/sections/v2.about`, label: "Education & recognition", icon: GraduationCapIcon, keywords: "awards certifications videos about" },
    ],
  },
  {
    title: "Design",
    items: [
      { href: `${ADMIN}/media`, label: "Media library", icon: ImageIcon, keywords: "images videos cloudinary cleanup" },
      { href: `${ADMIN}/sections/v2.profile`, label: "Branding & appearance", icon: PaletteIcon, keywords: "logo signature portraits name hero portrait photo picture avatar profile v2.profile" },
      { href: `${ADMIN}/sections/v2.seo`, label: "SEO", icon: SearchIcon, keywords: "titles descriptions social image" },
      { href: `${ADMIN}/sections/v2.navigation`, label: "Navigation & social links", icon: NavigationIcon, keywords: "menu header footer" },
      { href: `${ADMIN}/sections/v2.interface`, label: "Interface text", icon: TypeIcon, keywords: "labels headings buttons wording footer form 404" },
    ],
  },
  {
    title: "System",
    items: [
      { href: `${ADMIN}/sections/site`, label: "Site settings", icon: SettingsIcon, keywords: "availability current site" },
      { href: `${ADMIN}/integrations`, label: "Integrations", icon: PlugIcon, keywords: "health api database cloudinary github" },
      { href: `${ADMIN}/audit-logs`, label: "Activity logs", icon: HistoryIcon, keywords: "audit" },
      { href: `${ADMIN}/security`, label: "Security", icon: ShieldCheckIcon, keywords: "session sign in" },
    ],
  },
];

export const ADMIN_NAV: NavEntry[] = NAV_GROUPS.flatMap((group) => group.items);

export const ACTIVITY_ICON = ActivityIcon;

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
