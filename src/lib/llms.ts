/**
 * @file llms.ts
 * @description Builds /llms.txt: a plain markdown summary of the site (who
 *              Chamath is, his work, articles and skills, with links) for
 *              AI assistants and answer engines, following the llms.txt
 *              proposal (https://llmstxt.org).
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-08
 */

import type { Article, Credential, Profile, Project, SeoContent, Skill } from "@/content/contracts";
import { formatMonth } from "@/lib/credentials";
import { absoluteUrl } from "@/lib/seo";

/** Everything llms.txt is built from (all CMS data). */
export interface LlmsInput {
  profile: Profile;
  seo: SeoContent;
  projects: readonly Project[];
  articles: readonly Article[];
  skills: readonly Skill[];
  /** Published certificates and badges; optional so older callers keep working. */
  credentials?: readonly Credential[];
}

/** Collapses whitespace and newlines so every entry stays on one line. */
function oneLine(text: string | null | undefined): string {
  return (text ?? "").replace(/\s+/g, " ").trim();
}

/** Joins facts into sentences, without doubling a full stop the CMS text already ends with. */
function sentences(parts: ReadonlyArray<string | null | undefined>): string {
  return parts
    .map((part) => oneLine(part).replace(/[.\s]+$/, ""))
    .filter(Boolean)
    .join(". ");
}

/** `- [label](url): note`, without the note when it is empty. */
function linkLine(label: string, url: string, note?: string): string {
  const detail = oneLine(note);
  return `- [${oneLine(label)}](${url})${detail ? `: ${detail}` : ""}`;
}

/**
 * Renders llms.txt. Sections with no entries are left out, so an empty CMS
 * list never prints an empty heading.
 *
 * @param input - Profile, SEO defaults, projects, articles and skills.
 * @returns The markdown document, ending with a newline.
 * @example buildLlmsTxt({ profile, seo, projects, articles, skills }).startsWith("# Chamath Dilshan") // true
 */
export function buildLlmsTxt({ profile, seo, projects, articles, skills, credentials = [] }: LlmsInput): string {
  const summary = oneLine(profile.summary) || oneLine(seo.defaultDescription);
  const facts = [
    `- Name: ${oneLine(profile.name)}`,
    profile.role && `- Role: ${oneLine(profile.role)}`,
    profile.location && `- Location: ${oneLine(profile.location)}`,
    profile.availability && `- Availability: ${oneLine(profile.availability)}`,
    profile.email && `- Email: ${oneLine(profile.email)}`,
    `- Website: ${absoluteUrl("/")}`,
  ].filter(Boolean);

  const profiles = profile.socials
    .filter((s) => s.network !== "email" && /^https?:\/\//.test(s.href))
    .map((s) => linkLine(s.label || s.network, s.href));

  const pages = [
    linkLine("Home and about", absoluteUrl("/"), seo.home.description),
    linkLine("Work", absoluteUrl("/work"), "Every published project, with a case study each"),
    linkLine("Thoughts", absoluteUrl("/thoughts"), "Articles"),
    linkLine("Credentials", absoluteUrl("/credentials"), "Certificates and digital badges, each with a verification link"),
    linkLine("Contact", absoluteUrl("/contact"), "Contact form"),
  ];

  const work = projects.map((p) =>
    linkLine(p.title, absoluteUrl(`/work/${p.slug}`), sentences([p.category, p.year, p.summary, p.tech.length ? `Tech: ${p.tech.slice(0, 8).join(", ")}` : ""])),
  );

  const writing = articles.map((a) => linkLine(a.title, absoluteUrl(`/thoughts/${a.slug}`), sentences([a.publishedAt, a.excerpt])));

  const earned = credentials.map((c) => {
    // A badge's courses tell an AI reader what the badge actually covered.
    const includes = c.includes?.length ? `Includes: ${c.includes.map((i) => oneLine(i.title)).join("; ")}` : "";
    const facts = sentences([c.issuer, `Issued ${formatMonth(c.issuedOn)}`, includes]);
    return c.credentialUrl ? linkLine(c.title, c.credentialUrl, facts) : `- ${oneLine(c.title)}: ${facts}`;
  });

  const skillNames = [...new Set(skills.map((s) => oneLine(s.name)).filter(Boolean))];

  const sections: Array<[string, string[]]> = [
    ["About", facts as string[]],
    ["Profiles", profiles],
    ["Pages", pages],
    ["Projects", work],
    ["Articles", writing],
    ["Credentials", earned],
    ["Skills", skillNames.length ? [skillNames.join(", ")] : []],
  ];

  const body = sections
    .filter(([, lines]) => lines.length > 0)
    .map(([heading, lines]) => `## ${heading}\n\n${lines.join("\n")}`)
    .join("\n\n");

  return `# ${oneLine(profile.name)}\n\n> ${summary}\n\n${body}\n`;
}
