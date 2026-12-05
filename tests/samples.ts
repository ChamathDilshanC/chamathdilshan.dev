/**
 * @file samples.ts
 * @description Small, made-up projects and articles for tests. The bundled
 *              fixtures are empty (all content lives in the CMS), so tests
 *              that need content build a repository from these.
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */

import type { ArticleRecord, MediaAsset, Project } from "../src/content/contracts";

const image: MediaAsset = { kind: "image", src: "", alt: "" };

/**
 * A minimal published project.
 *
 * @param slug - Its slug; the title is derived from it.
 * @param featured - Whether it is featured (sorting puts featured first).
 * @returns The project.
 * @example
 * sampleProject("alpha"); // { slug: "alpha", title: "Project alpha", … }
 */
export function sampleProject(slug: string, featured = false): Project {
  return {
    slug,
    title: `Project ${slug}`,
    category: "Web application",
    year: "2026",
    summary: "A test project.",
    introduction: "Built for tests.",
    purpose: null,
    audience: null,
    challenge: null,
    approach: null,
    architecture: [],
    features: [],
    techStack: [],
    tech: ["TypeScript"],
    cover: image,
    gallery: [],
    links: { live: null, repository: null, video: null },
    featured,
    seo: {},
  };
}

/**
 * A minimal published article record (the repository adds the byline).
 *
 * @param slug - Its slug; the title is derived from it.
 * @param publishedAt - ISO date (YYYY-MM-DD).
 * @returns The article record.
 * @example
 * sampleArticle("hello", "2026-01-02");
 */
export function sampleArticle(slug: string, publishedAt: string): ArticleRecord {
  return {
    slug,
    title: `Article ${slug}`,
    category: "Engineering",
    publishedAt,
    excerpt: "A test article.",
    cover: image,
    readingMinutes: 3,
    sections: [{ title: "Intro", paragraphs: ["Hello."], images: [], videos: [] }],
  };
}
