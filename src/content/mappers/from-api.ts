/**
 * @file from-api.ts
 * @description Pure mapping functions from the FastAPI wire format
 * (api.chamathdilshan.dev `/api/projects`, `/api/posts`, `/api/experience`,
 * `/api/skills`) to the editorial content contracts.
 *
 * Used today by scripts/snapshot-content.mts to build the local fixtures and,
 * in Phase 02, by the API-backed repository. Only type imports are allowed
 * here so Node can run this file directly with type stripping.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-08
 */
import { cleanDocument, richText } from "@/lib/richtext";
import { parseIconUrl } from "@/lib/thesvg";
import type {
  Credential,
  ArticleRecord,
  ArticleSection,
  ExperienceEntry,
  MediaAsset,
  Project,
  Skill,
  TechGroup,
} from "../contracts";

/* --------------------------------------------------------------------------
 * Wire format (subset). Mirrors lib/types/content.ts without importing it,
 * so the mapper stays runnable outside the Next.js toolchain.
 * ------------------------------------------------------------------------ */

interface ApiMedia {
  kind?: "image" | "video";
  url: string;
  alt?: string;
  poster?: string | null;
}

export interface ApiProject {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  /** Null until the owner adds images (they are optional). */
  thumbnail: ApiMedia | null;
  hero: ApiMedia | null;
  intro: string;
  discover: string;
  explore: string;
  gallery: ApiMedia[];
  results?: Array<{ label: string; value: string }>;
  tech: string[];
  liveUrl: string | null;
  repoUrl: string | null;
  youtubeUrl: string | null;
  featured: boolean;
  templateConfig?: Record<string, unknown>;
  studioContent?: {
    headline?: string;
    brief?: Record<string, string>;
    architecture?: Array<{ title: string; body: string }>;
    features?: string[];
    techStack?: Record<string, string[]>;
    caseStudy?: Record<string, unknown>;
    sectionImages?: Record<string, Array<{ url: string; alt?: string }>>;
  };
  seo?: { description?: string; keywords?: string[] };
}

export interface ApiPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  tags?: string[];
  cover: ApiMedia;
  sections: Array<{ title: string; paragraphs: string[]; images: ApiMedia[]; videos?: ApiMedia[] }>;
  body?: unknown;
}

export interface ApiExperience {
  id?: number;
  documents?: Array<{ id: string; label: string }>;
  company: string;
  companyUrl: string | null;
  location: string;
  roles: Array<{ title: string; employmentType: string; start: string; end: string | null; summary?: string; highlights?: string[]; skills?: string[] }>;
}

export interface ApiCredential {
  id: number;
  kind: string;
  title: string;
  issuer: string;
  issuerLogo?: string | null;
  image?: string | null;
  issuedOn: string;
  expiresOn?: string | null;
  credentialId?: string;
  credentialUrl?: string | null;
  skills?: string[];
  description?: string;
  includes?: Array<{ title: string; completedOn?: string | null; image?: string | null; url?: string | null }>;
}

export interface ApiSkill {
  name: string;
  category: string;
  icon?: string | null;
  visible?: boolean;
}

/* --------------------------------------------------------------------------
 * Helpers
 * ------------------------------------------------------------------------ */

/** Average adult silent-reading speed used for "Reading time". */
export const WORDS_PER_MINUTE = 220;

/** Counts words in any number of text fragments. */
export function countWords(...texts: string[]): number {
  return texts.reduce((total, text) => total + (text.trim() ? text.trim().split(/\s+/).length : 0), 0);
}

/**
 * Estimated reading time in whole minutes (never below one).
 *
 * @param words - Total word count of the article body.
 * @returns Minutes, rounded up.
 */
export function readingMinutes(words: number): number {
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

/** Removes Markdown links/emphasis and collapses whitespace. */
export function plainText(value: string): string {
  return value
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`#>]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * The API stores project summaries truncated to 300 characters, often
 * mid-sentence. Keeps only complete sentences so headings never end in a
 * dangling word; falls back to an ellipsis when there is no full sentence.
 *
 * @param value - Plain text that may end mid-sentence.
 * @returns Text ending on sentence punctuation (or an ellipsis).
 */
export function completeSentences(value: string): string {
  const trimmed = value.trim();
  if (!trimmed || /[.!?…]["”’)]?$/.test(trimmed)) return trimmed;
  const end = Math.max(trimmed.lastIndexOf(". "), trimmed.lastIndexOf("! "), trimmed.lastIndexOf("? "));
  if (end > 0) return trimmed.slice(0, end + 1);
  return `${trimmed.replace(/[\s,;:—-]+$/, "")}…`;
}

/** An API image or video as a media asset; a missing one becomes an empty image. */
function media(source: ApiMedia | null | undefined, fallbackAlt: string): MediaAsset {
  if (!source?.url) return { kind: "image", src: "", alt: fallbackAlt, poster: null };
  return {
    kind: source.kind ?? "image",
    src: source.url,
    alt: source.alt?.trim() || fallbackAlt,
    poster: source.poster ?? null,
  };
}

function text(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? plainText(value) : null;
}

/** Box-drawing and arrow glyphs that only appear in README ASCII diagrams. */
const DIAGRAM_GLYPHS = /[│─►┌┐└┘├┤┬┴┼▶◀]/;

/**
 * Feature bullets generated from READMEs sometimes include headings, ASCII
 * diagram rows, wrapped continuation lines (starting lower-case), link-only
 * lines or sentences ending in a colon; none of those are features.
 *
 * @param features - Raw bullet strings from the Studio analysis.
 * @returns Readable, self-contained feature sentences.
 */
export function cleanFeatures(features: readonly string[] = []): string[] {
  return features
    .map(plainText)
    .filter(
      (feature) =>
        feature.length >= 12 &&
        !feature.endsWith(":") &&
        !/^[a-z]/.test(feature) &&
        !DIAGRAM_GLYPHS.test(feature) &&
        !/\.(pdf|md|png)\b/i.test(feature),
    );
}

function techGroups(stack: Record<string, string[]> | undefined): TechGroup[] {
  if (!stack) return [];
  return Object.entries(stack)
    .map(([group, items]) => ({ group, items: items.filter(Boolean) }))
    .filter((entry) => entry.items.length > 0);
}

/* --------------------------------------------------------------------------
 * Mappers
 * ------------------------------------------------------------------------ */

/** Maps one API project to the editorial Project contract. */
export function mapProject(source: ApiProject): Project {
  const studio = source.studioContent ?? {};
  const brief = studio.brief ?? {};
  const caseStudy = studio.caseStudy ?? {};
  const coverAlt = `${source.title} — project cover`;
  const sectionImages = Object.values(studio.sectionImages ?? {}).flat();
  const galleryFromSections = sectionImages.map((image) => media({ url: image.url, alt: image.alt }, coverAlt));
  const video = source.youtubeUrl ?? (typeof source.templateConfig?.youtubeUrl === "string" ? source.templateConfig.youtubeUrl : null);

  return {
    slug: source.slug,
    title: source.title,
    category: source.category,
    year: source.year,
    summary: completeSentences(plainText(source.summary)),
    introduction: plainText(source.intro || brief.overview || source.summary),
    purpose: text(brief.purpose),
    audience: text(brief.users),
    challenge: text(caseStudy.problem) ?? text(source.discover),
    approach: text(caseStudy.approach) ?? text(source.explore),
    architecture: (studio.architecture ?? []).map((item) => ({ title: plainText(item.title), body: plainText(item.body) })),
    features: cleanFeatures(studio.features),
    techStack: techGroups(studio.techStack),
    tech: source.tech,
    cover: media(source.hero?.url ? source.hero : source.thumbnail, coverAlt),
    ...(source.thumbnail?.url ? { thumbnail: media(source.thumbnail, coverAlt) } : {}),
    results: (source.results ?? []).filter((item) => item.label && item.value),
    gallery: [...source.gallery.map((item) => media(item, coverAlt)), ...galleryFromSections],
    links: { live: source.liveUrl, repository: source.repoUrl, video },
    featured: source.featured,
    seo: { description: source.seo?.description, keywords: source.seo?.keywords },
  };
}

/** Maps one API post to an article record (the repository adds the byline). */
export function mapArticle(source: ApiPost): ArticleRecord {
  const sections: ArticleSection[] = source.sections.map((section) => ({
    title: plainText(section.title),
    paragraphs: section.paragraphs.map((paragraph) => paragraph.trim()).filter(Boolean),
    images: section.images.map((image) => media(image, "")),
    videos: (section.videos ?? []).map((item) => media({ ...item, kind: "video" }, "")),
  }));
  const body = cleanDocument(source.body);
  const words = body
    ? countWords(source.excerpt, richText(body))
    : countWords(source.excerpt, ...sections.flatMap((section) => [section.title, ...section.paragraphs]));

  return {
    slug: source.slug,
    title: source.title,
    category: source.category,
    publishedAt: source.date.slice(0, 10),
    excerpt: plainText(source.excerpt),
    tags: source.tags ?? [],
    cover: media(source.cover, `${source.title} — cover`),
    readingMinutes: readingMinutes(words),
    sections,
    body,
  };
}

/** Maps API experience, keeping only the fields the public site renders. */
export function mapExperience(source: ApiExperience): ExperienceEntry {
  const documents = (source.documents ?? []).map(({ id, label }) => ({ id, label }));
  return {
    ...(source.id !== undefined && documents.length > 0 ? { id: source.id, documents } : {}),
    company: source.company,
    companyUrl: source.companyUrl,
    location: source.location,
    roles: source.roles.map(({ title, employmentType, start, end, summary, highlights, skills }) => ({
      title,
      employmentType,
      start,
      end,
      ...(summary?.trim() ? { summary: summary.trim() } : {}),
      ...(highlights?.length ? { highlights } : {}),
      ...(skills?.length ? { skills } : {}),
    })),
  };
}

/**
 * Whether the public site may show an image from this URL: a site path, a
 * Cloudinary upload or a theSVG icon. Other hosts are refused by the
 * Content-Security-Policy (`img-src`), so they would only draw a broken image.
 */
export function displayableImage(url: string | null | undefined): url is string {
  if (!url) return false;
  if (url.startsWith("/") && !url.startsWith("//")) return true;
  return url.startsWith("https://res.cloudinary.com/") || parseIconUrl(url) !== null;
}

/**
 * Maps one API credential. Images the site cannot display become null, so
 * the card shows its placeholder instead of a broken image; unknown kinds are
 * read as certificates. Included certificates keep their order; their
 * pictures follow the same image rule.
 *
 * @param source - A credential as the API serves it.
 * @returns The credential the page renders.
 * @example
 * mapCredential({ id: 1, kind: "badge", title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", issuedOn: "2026-03" });
 */
export function mapCredential(source: ApiCredential): Credential {
  return {
    id: source.id,
    kind: source.kind === "badge" ? "badge" : "certificate",
    title: source.title,
    issuer: source.issuer,
    issuerLogo: displayableImage(source.issuerLogo) ? source.issuerLogo : null,
    image: displayableImage(source.image) ? source.image : null,
    issuedOn: source.issuedOn,
    expiresOn: source.expiresOn ?? null,
    credentialId: source.credentialId?.trim() ?? "",
    credentialUrl: source.credentialUrl ?? null,
    skills: source.skills ?? [],
    description: source.description?.trim() ?? "",
    includes: (source.includes ?? [])
      .filter((item) => item.title?.trim())
      .map((item) => ({
        title: item.title.trim(),
        completedOn: item.completedOn ?? null,
        image: displayableImage(item.image) ? item.image : null,
        url: item.url ?? null,
      })),
  };
}

/**
 * Maps API skills, dropping the ones hidden in the admin panel. An icon is
 * kept only when it is a theSVG icon URL (the admin's icon picker).
 *
 * @param source - Skills as the API serves them.
 * @returns Visible skills with their icon, if any.
 * @example
 * mapSkills([{ name: "Go", category: "Backend", icon: null }]); // [{ name: "Go", category: "Backend", icon: null }]
 */
export function mapSkills(source: readonly ApiSkill[]): Skill[] {
  return source
    .filter((skill) => skill.visible !== false)
    .map(({ name, category, icon }) => ({ name, category, icon: parseIconUrl(icon) ? icon : null }));
}
