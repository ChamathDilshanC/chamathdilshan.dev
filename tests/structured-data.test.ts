/**
 * @file structured-data.test.ts
 * @description Unit tests for search and answer-engine metadata: the JSON-LD
 *              graph (one Person under a stable @id, linked from every node),
 *              robots.txt rules for AI crawlers and llms.txt.
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-08
 */
import { describe, expect, it } from "vitest";

import robots from "../src/app/robots";
import type { Article, Profile } from "../src/content/contracts";
import { profile as fixtureProfile } from "../src/content/fixtures/profile";
import { seoContent } from "../src/content/fixtures/pages";
import { buildLlmsTxt } from "../src/lib/llms";
import { siteUrl } from "../src/lib/seo";
import { articleNode, breadcrumbNode, collectionNode, graph, LD_ID, personNode, profilePageNode, projectNode, websiteNode } from "../src/lib/structured-data";
import { sampleArticle, sampleProject } from "./samples";

const profile: Profile = {
  ...fixtureProfile,
  socials: [
    { network: "github", label: "GitHub", href: "https://github.com/example" },
    { network: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/example" },
    { network: "email", label: "Email", href: "mailto:someone@example.com" },
  ],
};
const article: Article = { ...sampleArticle("hello", "2026-11-30"), author: { name: profile.name, avatar: profile.portraits.avatar } };

describe("structured data", () => {
  it("uses the www origin, which is what Vercel serves without a redirect", () => {
    expect(siteUrl).toBe("https://www.chamathdilshan.com");
    expect(LD_ID.person).toBe("https://www.chamathdilshan.com/#person");
  });

  it("describes the owner as one Person with profiles in sameAs", () => {
    const person = personNode({ profile, seo: seoContent, skills: [{ name: "TypeScript", category: "Languages" }, { name: "TypeScript", category: "x" }], experience: [] });
    expect(person).toMatchObject({ "@type": "Person", "@id": LD_ID.person, name: profile.name, url: `${siteUrl}/` });
    expect(person.sameAs).toEqual(["https://github.com/example", "https://www.linkedin.com/in/example"]);
    expect(person.knowsAbout).toEqual(["TypeScript"]);
    expect(person).not.toHaveProperty("worksFor");
  });

  it("links every page node back to the same Person and WebSite", () => {
    const nodes = [
      websiteNode(seoContent),
      profilePageNode(seoContent),
      projectNode(sampleProject("alpha")),
      articleNode(article),
      collectionNode({ type: "Blog", path: "/thoughts", name: "Thoughts", description: "", items: [{ name: "Hello", path: "/thoughts/hello" }] }),
    ];
    expect(nodes.every((node) => JSON.stringify(node).includes(LD_ID.person))).toBe(true);
    expect(graph(nodes)).toEqual({ "@context": "https://schema.org", "@graph": nodes });
    expect(projectNode(sampleProject("alpha"))).toMatchObject({ url: `${siteUrl}/work/alpha`, author: { "@id": LD_ID.person } });
    expect(articleNode(article)).toMatchObject({ "@type": "BlogPosting", datePublished: "2026-11-30", url: `${siteUrl}/thoughts/hello` });
  });

  it("numbers breadcrumbs from Home with absolute URLs", () => {
    const crumbs = breadcrumbNode([["Work", "/work"]]).itemListElement as Array<Record<string, unknown>>;
    expect(crumbs.map((c) => [c.position, c.name, c.item])).toEqual([
      [1, "Home", `${siteUrl}/`],
      [2, "Work", `${siteUrl}/work`],
    ]);
  });

  it("drops empty fields instead of printing empty values", () => {
    const text = JSON.stringify(projectNode({ ...sampleProject("beta"), tech: [] }));
    expect(text).not.toMatch(/:""|:\[\]|:null/);
  });
});

describe("robots.txt", () => {
  it("lets AI answer engines read the public site and llms.txt, never the admin or API", () => {
    const { rules, sitemap } = robots();
    const groups = Array.isArray(rules) ? rules : [rules];
    const ai = groups.find((g) => Array.isArray(g.userAgent) && g.userAgent.includes("GPTBot"));
    expect(ai?.userAgent).toEqual(expect.arrayContaining(["ClaudeBot", "PerplexityBot", "Google-Extended", "OAI-SearchBot"]));
    expect(ai?.allow).toEqual(expect.arrayContaining(["/", "/llms.txt"]));
    for (const group of groups) expect(String(group.disallow)).toMatch(/ChamathDilshanC/);
    expect(sitemap).toBe(`${siteUrl}/sitemap.xml`);
  });
});

describe("llms.txt", () => {
  it("summarises the owner, profiles, projects and articles with canonical links", () => {
    const text = buildLlmsTxt({ profile, seo: seoContent, projects: [sampleProject("alpha")], articles: [article], skills: [] });
    expect(text.startsWith(`# ${profile.name}\n\n> `)).toBe(true);
    expect(text).toContain("- [GitHub](https://github.com/example)");
    expect(text).toContain(`(${siteUrl}/work/alpha)`);
    expect(text).toContain(`(${siteUrl}/thoughts/hello)`);
    expect(text).not.toContain("## Skills");
    expect(text).not.toContain("## Credentials");
    expect(text).toContain(`(${siteUrl}/credentials)`);
  });

  it("lists credentials, linking to the issuer's verification page when there is one", () => {
    const base = {
      kind: "badge" as const, issuer: "Amazon Web Services", issuerLogo: null, image: null, expiresOn: null,
      credentialId: "", skills: [], description: "", includes: [],
    };
    const text = buildLlmsTxt({
      profile, seo: seoContent, projects: [], articles: [], skills: [],
      credentials: [
        { ...base, id: 1, title: "AWS Certified Cloud Practitioner", issuedOn: "2026-03", credentialUrl: "https://www.credly.com/badges/x" },
        { ...base, id: 2, title: "Learning Docker", issuer: "LinkedIn Learning", issuedOn: "2025-08", credentialUrl: null },
      ],
    });
    expect(text).toContain("## Credentials");
    expect(text).toContain("- [AWS Certified Cloud Practitioner](https://www.credly.com/badges/x): Amazon Web Services. Issued Mar 2026");
    expect(text).toContain("- Learning Docker: LinkedIn Learning. Issued Aug 2025");
  });

  it("names the certificates a credential includes", () => {
    const text = buildLlmsTxt({
      profile, seo: seoContent, projects: [], articles: [], skills: [],
      credentials: [
        {
          id: 1, kind: "badge", title: "AWS Knowledge: Amazon Q Developer Fundamentals", issuer: "Amazon Web Services Training and Certification",
          issuerLogo: null, image: null, issuedOn: "2026-12", expiresOn: null, credentialId: "", credentialUrl: null, skills: [], description: "",
          includes: [
            { title: "Setup Amazon Q Developer", completedOn: "2026-12", image: null, url: null },
            { title: "GitLab Duo with Amazon Q", completedOn: "2026-12", image: null, url: null },
          ],
        },
      ],
    });
    expect(text).toContain("Issued Dec 2026. Includes: Setup Amazon Q Developer; GitLab Duo with Amazon Q");
  });

  it("never doubles a full stop the CMS text already ends with", () => {
    const project = { ...sampleProject("gamma"), summary: "Ends with a stop." };
    const text = buildLlmsTxt({ profile, seo: seoContent, projects: [project], articles: [], skills: [] });
    expect(text).toContain("Ends with a stop. Tech:");
    expect(text).not.toContain("..");
  });
});
