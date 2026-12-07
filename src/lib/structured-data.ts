/**
 * @file structured-data.ts
 * @description schema.org JSON-LD for search engines (SEO), answer engines
 *              (AEO) and generative engines (GEO). Every page describes the
 *              same Person and WebSite under stable `@id`s, so crawlers merge
 *              them into one entity ("Chamath Dilshan, software engineer"),
 *              and each page adds what it is about: the profile page, a
 *              project, an article, a list or the contact page.
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-08
 */

import type { Article, Credential, ExperienceEntry, Profile, Project, SeoContent, Skill } from "@/content/contracts";
import { absoluteUrl, siteUrl } from "@/lib/seo";

/** A JSON-LD node. */
export type JsonLdNode = Record<string, unknown>;

/** Stable identifiers, shared by every page so the nodes join into one graph. */
export const LD_ID = {
  person: `${siteUrl}/#person`,
  website: `${siteUrl}/#website`,
} as const;

/** Most skills listed under `knowsAbout`; past this the list adds noise, not signal. */
const MAX_SKILLS = 30;

/**
 * Absolute URL for a CMS media path (Cloudinary URLs pass through).
 *
 * @param src - Absolute or site-relative URL.
 * @returns The absolute URL, or `undefined` for an empty value.
 * @example absoluteMedia("/images/brand/logo.png") // "https://www.chamathdilshan.com/images/brand/logo.png"
 */
function absoluteMedia(src: string | null | undefined): string | undefined {
  if (!src) return undefined;
  return /^https?:\/\//.test(src) ? src : absoluteUrl(src);
}

/** Drops `undefined`, `null`, empty strings and empty arrays, so the JSON stays clean. */
function compact(node: JsonLdNode): JsonLdNode {
  return Object.fromEntries(
    Object.entries(node).filter(([, v]) => v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && v.length === 0)),
  );
}

/** Everything the Person and WebSite nodes are built from. */
export interface SiteEntityInput {
  profile: Profile;
  seo: SeoContent;
  skills: readonly Skill[];
  experience: readonly ExperienceEntry[];
}

/**
 * The site owner. `sameAs` links the profiles elsewhere (GitHub, LinkedIn,
 * X, …), which is how search engines and AI assistants confirm that these
 * accounts and this site describe the same person.
 *
 * @param input - Profile, SEO defaults, skills and experience from the CMS.
 * @returns The Person node.
 * @example personNode({ profile, seo, skills, experience })["@type"] // "Person"
 */
export function personNode({ profile, seo, skills, experience }: SiteEntityInput): JsonLdNode {
  const sameAs = profile.socials
    .filter((s) => s.network !== "email" && /^https?:\/\//.test(s.href))
    .map((s) => s.href);
  const knowsAbout = [...new Set(skills.map((s) => s.name.trim()).filter(Boolean))].slice(0, MAX_SKILLS);
  const current = experience.filter((e) => e.roles.some((r) => r.end === null));
  const worksFor = current.map((e) => compact({ "@type": "Organization", name: e.company, url: e.companyUrl ?? undefined }));
  const image = absoluteMedia(profile.portraits.avatar?.src) ?? absoluteMedia(profile.portraits.about?.src);
  return compact({
    "@type": "Person",
    "@id": LD_ID.person,
    name: profile.name,
    url: `${siteUrl}/`,
    jobTitle: profile.role,
    description: profile.summary || seo.defaultDescription,
    image,
    email: profile.email ? `mailto:${profile.email}` : undefined,
    homeLocation: profile.location ? { "@type": "Place", name: profile.location } : undefined,
    knowsAbout,
    worksFor: worksFor.length === 1 ? worksFor[0] : worksFor,
    sameAs,
    mainEntityOfPage: `${siteUrl}/`,
  });
}

/**
 * The website itself, published by the Person.
 *
 * @param seo - SEO defaults from the CMS.
 * @returns The WebSite node.
 * @example websiteNode(seo).url // "https://www.chamathdilshan.com/"
 */
export function websiteNode(seo: SeoContent): JsonLdNode {
  return compact({
    "@type": "WebSite",
    "@id": LD_ID.website,
    url: `${siteUrl}/`,
    name: seo.siteName,
    description: seo.defaultDescription,
    inLanguage: "en",
    publisher: { "@id": LD_ID.person },
    author: { "@id": LD_ID.person },
  });
}

/**
 * Breadcrumb trail for a page below the home page.
 *
 * @param trail - Pages from the top level down, as `[name, path]` pairs (Home is added).
 * @returns The BreadcrumbList node.
 * @example breadcrumbNode([["Work", "/work"], ["DocMind AI", "/work/main-docmind-ai"]])
 */
export function breadcrumbNode(trail: ReadonlyArray<readonly [string, string]>): JsonLdNode {
  const items: Array<readonly [string, string]> = [["Home", "/"], ...trail];
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: absoluteUrl(path) })),
  };
}

/**
 * The home page as the owner's profile page (Google's ProfilePage type,
 * which marks the page as the authoritative page about the person).
 *
 * @param seo - SEO defaults; its home title and description describe the page.
 * @returns The ProfilePage node.
 * @example profilePageNode(seo)["@type"] // "ProfilePage"
 */
export function profilePageNode(seo: SeoContent): JsonLdNode {
  return compact({
    "@type": "ProfilePage",
    "@id": `${siteUrl}/#profilepage`,
    url: `${siteUrl}/`,
    name: seo.home.title,
    description: seo.home.description,
    inLanguage: "en",
    isPartOf: { "@id": LD_ID.website },
    mainEntity: { "@id": LD_ID.person },
    about: { "@id": LD_ID.person },
  });
}

/**
 * A list page (work, thoughts) and the items on it.
 *
 * @param input.type - `CollectionPage` for work, `Blog` for thoughts.
 * @param input.path - The page's path.
 * @param input.name - Page title.
 * @param input.description - Page description.
 * @param input.items - Entries as `{ name, path }`, in page order.
 * @returns The list page node.
 * @example collectionNode({ type: "CollectionPage", path: "/work", name: "Work", description: "", items: [] })
 */
export function collectionNode(input: {
  type: "CollectionPage" | "Blog";
  path: string;
  name: string;
  description: string;
  items: ReadonlyArray<{ name: string; path: string }>;
}): JsonLdNode {
  const url = absoluteUrl(input.path);
  return compact({
    "@type": input.type,
    "@id": `${url}#page`,
    url,
    name: input.name,
    description: input.description,
    inLanguage: "en",
    isPartOf: { "@id": LD_ID.website },
    author: { "@id": LD_ID.person },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: input.items.map((item, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(item.path), name: item.name })),
    },
  });
}

/**
 * The credentials page: a collection whose items are the owner's
 * certificates and badges as `EducationalOccupationalCredential`s, each tied
 * to the Person (`about`) and to the issuer (`recognizedBy`).
 *
 * @param input.path - The page's path.
 * @param input.name - Page title.
 * @param input.description - Page description.
 * @param input.credentials - Published credentials, in page order.
 * @returns The page node.
 * @example credentialsPageNode({ path: "/credentials", name: "Credentials", description: "", credentials: [] })["@type"] // "CollectionPage"
 */
export function credentialsPageNode(input: {
  path: string;
  name: string;
  description: string;
  credentials: readonly Credential[];
}): JsonLdNode {
  const url = absoluteUrl(input.path);
  return compact({
    "@type": "CollectionPage",
    "@id": `${url}#page`,
    url,
    name: input.name,
    description: input.description,
    inLanguage: "en",
    isPartOf: { "@id": LD_ID.website },
    about: { "@id": LD_ID.person },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: input.credentials.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: compact({
          "@type": "EducationalOccupationalCredential",
          name: c.title,
          credentialCategory: c.kind,
          description: c.description,
          url: c.credentialUrl,
          image: absoluteMedia(c.image),
          dateCreated: c.issuedOn,
          expires: c.expiresOn,
          identifier: c.credentialId,
          keywords: c.skills.join(", "),
          recognizedBy: { "@type": "Organization", name: c.issuer },
          about: { "@id": LD_ID.person },
        }),
      })),
    },
  });
}

/**
 * A project case study.
 *
 * @param project - The project record.
 * @returns The CreativeWork node.
 * @example projectNode(project).author // { "@id": ".../#person" }
 */
export function projectNode(project: Project): JsonLdNode {
  const url = absoluteUrl(`/work/${project.slug}`);
  const image = absoluteMedia(project.thumbnail?.kind === "image" ? project.thumbnail.src : undefined)
    ?? absoluteMedia(project.cover?.kind === "image" ? project.cover.src : project.cover?.poster);
  return compact({
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    url,
    name: project.title,
    headline: project.title,
    description: project.seo?.description || project.summary,
    genre: project.category,
    dateCreated: /^\d{4}$/.test(project.year) ? project.year : undefined,
    image,
    keywords: project.tech.length > 0 ? project.tech.join(", ") : undefined,
    author: { "@id": LD_ID.person },
    creator: { "@id": LD_ID.person },
    isPartOf: { "@id": LD_ID.website },
    sameAs: [project.links.live, project.links.repository].filter((l): l is string => Boolean(l)),
    inLanguage: "en",
  });
}

/**
 * An article on the Thoughts page.
 *
 * @param article - The article record.
 * @returns The BlogPosting node.
 * @example articleNode(article).datePublished // "2026-11-30"
 */
export function articleNode(article: Article): JsonLdNode {
  const url = absoluteUrl(`/thoughts/${article.slug}`);
  const image = absoluteMedia(article.cover?.kind === "image" ? article.cover.src : article.cover?.poster);
  return compact({
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    url,
    mainEntityOfPage: url,
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    articleSection: article.category,
    keywords: article.tags?.length ? article.tags.join(", ") : undefined,
    image,
    timeRequired: article.readingMinutes > 0 ? `PT${article.readingMinutes}M` : undefined,
    author: { "@id": LD_ID.person },
    publisher: { "@id": LD_ID.person },
    isPartOf: { "@id": LD_ID.website },
    inLanguage: "en",
  });
}

/**
 * The contact page, about the Person.
 *
 * @param input.name - Page title.
 * @param input.description - Page description.
 * @returns The ContactPage node.
 * @example contactPageNode({ name: "Contact", description: "" })["@type"] // "ContactPage"
 */
export function contactPageNode(input: { name: string; description: string }): JsonLdNode {
  const url = absoluteUrl("/contact");
  return compact({
    "@type": "ContactPage",
    "@id": `${url}#page`,
    url,
    name: input.name,
    description: input.description,
    isPartOf: { "@id": LD_ID.website },
    mainEntity: { "@id": LD_ID.person },
    inLanguage: "en",
  });
}

/**
 * Wraps nodes into one JSON-LD document.
 *
 * @param nodes - Nodes for the page (the shared Person and WebSite included).
 * @returns The `@graph` document.
 * @example graph([websiteNode(seo)])["@context"] // "https://schema.org"
 */
export function graph(nodes: readonly JsonLdNode[]): JsonLdNode {
  return { "@context": "https://schema.org", "@graph": nodes };
}
