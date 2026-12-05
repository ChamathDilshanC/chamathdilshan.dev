/**
 * @file tech-stack.test.tsx
 * @description Case study tech stack: logos come from the owner's skills or
 *              exact theSVG matches only, the marquee loops seamlessly, and the
 *              Solution headline stays short.
 * @author ChamathDilshanC
 * @created 2026-12-06
 * @lastModified 2026-12-06
 */
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { TechMarquee } from "../src/components/pages/work-detail/template/TechMarquee";
import { solutionCopy } from "../src/components/pages/work-detail/template/data";
import { mapSkills } from "../src/content/mappers/from-api";
import index from "../src/data/tech-icons.json";
import { techIcon, techLogos } from "../src/lib/tech-icons";
import { sampleProject } from "./samples";

describe("tech logos", () => {
  it("uses exact theSVG matches and nothing else", () => {
    expect(techIcon("Next.js")).toBe("https://thesvg.org/icons/nextdotjs/mono.svg");
    expect(techIcon("AWS")).toBe(techIcon("Amazon Web Services"));
    expect(techIcon("JavaScript/TypeScript")).toBeNull();
    expect(techIcon("")).toBeNull();
  });

  it("prefers the icon picked for a skill", () => {
    const own = "https://thesvg.org/icons/nextjs/default.svg";
    expect(techIcon("next.js", [{ name: "Next.js", category: "Frontend", icon: own }])).toBe(own);
  });

  it("lists each technology once, in order", () => {
    expect(techLogos(["React", " react ", "Our tool", ""]).map((l) => l.name)).toEqual(["React", "Our tool"]);
  });

  it("keeps only theSVG icon URLs from the API", () => {
    const skills = mapSkills([
      { name: "Go", category: "Backend", icon: "https://thesvg.org/icons/go/mono.svg" },
      { name: "X", category: "Backend", icon: "javascript:alert(1)" },
    ]);
    expect(skills.map((s) => s.icon)).toEqual(["https://thesvg.org/icons/go/mono.svg", null]);
  });

  it("every index entry is a slug and a variant", () => {
    for (const value of Object.values(index as Record<string, string>)) {
      expect(value).toMatch(/^[a-z0-9-]+\/(mono|default)$/);
    }
  });
});

describe("TechMarquee", () => {
  it("draws the row twice and hides the copy from assistive technology", () => {
    const html = renderToStaticMarkup(<TechMarquee items={techLogos(["React", "Our tool"])} />);
    expect(html.match(/<li /g)).toHaveLength(4);
    expect(html.match(/aria-hidden="true"/g)).toHaveLength(2);
    expect(html.match(/<img /g)).toHaveLength(2);
    expect(html).toContain('aria-label="Tech stack"');
  });

  it("renders nothing without technologies", () => {
    expect(renderToStaticMarkup(<TechMarquee items={[]} />)).toBe("");
  });
});

describe("solution copy", () => {
  it("heads the block with the first note's title and keeps every body", () => {
    const project = {
      ...sampleProject("alpha"),
      architecture: [
        { title: "Auth routes", body: "First body. More." },
        { title: "Jobs", body: "Second body." },
      ],
    };
    expect(solutionCopy(project)).toEqual(["Auth routes", "First body. More. Second body."]);
  });

  it("falls back to the first sentence without titles", () => {
    const project = { ...sampleProject("alpha"), architecture: [{ title: " ", body: "One. Two." }] };
    expect(solutionCopy(project)).toEqual(["One.", "Two."]);
  });
});
