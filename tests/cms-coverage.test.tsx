/**
 * @file cms-coverage.test.tsx
 * @description The public pages draw what the CMS holds: interface labels, the
 * card thumbnail, case-study results, role details and the media of an
 * article's opening section.
 *
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { ExperienceList } from "../components/about/experience-list";
import { ArticleContent, ArticleHeader } from "../components/thoughts/article-body";
import { CaseStory } from "../components/work/case-study";
import type { Article, Project } from "../content/contracts";
import { editorialFallback } from "../content/fixtures/editorial";
import projects from "../content/fixtures/projects.json";
import { mapExperience, mapProject, type ApiProject } from "../content/mappers/from-api";
import { fromSections, toSections } from "../content/mappers/sections";
import { cardImage } from "../lib/media";

const image = (name: string) => ({ kind: "image" as const, src: `https://res.cloudinary.com/demo/image/upload/${name}.jpg`, alt: name, poster: null });
const words = editorialFallback.ui;

describe("interface text", () => {
  it("round-trips through its CMS section", () => {
    const content = structuredClone(editorialFallback);
    content.ui.footer.rights = "Everything reserved.";
    expect(fromSections(toSections(content), editorialFallback).ui.footer.rights).toBe("Everything reserved.");
  });

  it("keeps the default for a label saved before it existed", () => {
    const { ui } = fromSections({ "v2.interface": { footer: { rights: "Mine." } } }, editorialFallback);
    expect(ui.footer).toEqual({ ...words.footer, rights: "Mine." });
    expect(ui.notFound).toEqual(words.notFound);
  });
});

describe("project media and figures", () => {
  const source = {
    ...(projects[0] as unknown as Project),
    intro: "",
    discover: "",
    explore: "",
    liveUrl: null,
    repoUrl: null,
    youtubeUrl: null,
    thumbnail: { url: "https://res.cloudinary.com/demo/image/upload/card.jpg", alt: "Card" },
    hero: { url: "https://res.cloudinary.com/demo/image/upload/hero.jpg", alt: "Hero" },
    gallery: [],
    results: [{ label: "Faster builds", value: "3×" }],
  } as unknown as ApiProject;

  it("draws cards with the thumbnail and case studies with the hero", () => {
    const project = mapProject(source);
    expect(cardImage(project).src).toContain("card.jpg");
    expect(project.cover.src).toContain("hero.jpg");
  });

  it("shows results and every gallery item, using the first for the challenge", () => {
    const project: Project = { ...mapProject(source), challenge: "A real problem.", gallery: [image("first"), image("second")] };
    const html = renderToStaticMarkup(<CaseStory project={project} text={words.project} />);
    expect(html).toContain("Faster builds");
    expect(html).toContain("first.jpg");
    expect(html).toContain("second.jpg");
    expect(html).toContain("gallery-title");
  });

  it("heads the feature list with the editable words", () => {
    const project: Project = { ...mapProject(source), features: ["Publishes in one step."] };
    const html = renderToStaticMarkup(<CaseStory project={project} text={{ ...words.project, features: "Highlights", achievements: "Wins" }} />);
    expect(html).toContain("Highlights");
    expect(html).toContain("Wins");
  });

  it("adds neither block when there is nothing to show", () => {
    const project: Project = { ...mapProject(source), results: [], gallery: [] };
    const html = renderToStaticMarkup(<CaseStory project={project} text={words.project} />);
    expect(html).not.toContain("results-title");
    expect(html).not.toContain("gallery-title");
  });
});

describe("article opening section", () => {
  it("draws its pictures and videos", () => {
    const article = {
      slug: "a",
      title: "A",
      category: "Notes",
      publishedAt: "2026-01-01",
      excerpt: "",
      tags: [],
      cover: image("cover"),
      readingMinutes: 1,
      author: { name: "N", avatar: image("avatar") },
      sections: [
        {
          title: "Opening",
          paragraphs: ["First."],
          images: [image("left"), image("right")],
          videos: [{ kind: "video", src: "https://res.cloudinary.com/demo/video/upload/clip.mp4", alt: "Clip", poster: null }],
        },
      ],
    } as Article;
    const html = renderToStaticMarkup(<ArticleContent article={article} />);
    expect(renderToStaticMarkup(<ArticleHeader article={{ ...article, readingMinutes: 3 }} text={words.article} />)).toContain("3 minutes");
    expect(html).toContain("left.jpg");
    expect(html).toContain("right.jpg");
    expect(html).toContain('aria-label="Clip"');
  });
});

describe("experience roles", () => {
  const role = { title: "Engineer", employmentType: "Full-time", start: "2025-01", end: null };
  const source = { company: "Acme", companyUrl: null, location: "Remote" };

  it("shows the summary, highlights and skills the owner added", () => {
    const entry = mapExperience({ ...source, roles: [{ ...role, summary: "Built the platform.", highlights: ["Cut build time"], skills: ["Go", "SQL"] }] });
    const html = renderToStaticMarkup(<ExperienceList entries={[entry]} apiUrl="" watermark="" text={words.about} />);
    expect(html).toContain("Built the platform.");
    expect(html).toContain("Cut build time");
    expect(html).toContain("Go · SQL");
  });

  it("adds nothing for a role without them", () => {
    expect(mapExperience({ ...source, roles: [{ ...role, summary: "", highlights: [], skills: [] }] }).roles[0]).toEqual(role);
  });
});
