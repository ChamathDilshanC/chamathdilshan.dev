/**
 * @file richtext.test.tsx
 * @description The article body: unsafe content never reaches the page, classic
 * Markdown sections convert without losing anything, and the renderer draws
 * every supported block.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-06
 */
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { ArticleBlocks, splitArticle, splitLead } from "../src/components/pages/thought-detail/template/ArticleBlocks";
import { openingLength, RichBody } from "../src/components/thoughts/rich-body";
import type { RichNode } from "../src/content/contracts";
import { mapArticle } from "../src/content/mappers/from-api";
import { cleanDocument, markdownRuns, richText, safeHref, safeMediaUrl, sectionsToDocument, youtubeId } from "../src/lib/richtext";

const doc = (...content: RichNode[]): RichNode => ({ type: "doc", content });
const run = (text: string, ...marks: RichNode["marks"] & object): RichNode => ({ type: "text", text, ...(marks.length ? { marks } : {}) });
const paragraph = (...content: RichNode[]): RichNode => ({ type: "paragraph", content });
const heading = (text: string, level = 2): RichNode => ({ type: "heading", attrs: { level }, content: [run(text)] });
const html = (document: RichNode) => renderToStaticMarkup(<RichBody document={document} />);

describe("addresses", () => {
  it.each(["javascript:alert(1)", "JavaScript:alert(1)", " javascript:alert(1)", "data:text/html,x", "//evil.example", "/\\evil.example", "vbscript:x", 'https://a.test/"onmouseover="x'])("refuses %s", (href) => {
    expect(safeHref(href)).toBeNull();
  });

  it("allows web, mail, phone, site and in-page links", () => {
    for (const href of ["https://a.test/x", "mailto:a@b.test", "tel:+94112000000", "/work", "#part"]) expect(safeHref(href)).toBe(href);
  });

  it("loads media only over https or from the site", () => {
    expect(safeMediaUrl("http://a.test/x.png")).toBeNull();
    expect(safeMediaUrl("data:image/png;base64,AAAA")).toBeNull();
    expect(safeMediaUrl("/images/a.png")).toBe("/images/a.png");
  });

  it("reads only YouTube video ids", () => {
    expect(youtubeId("https://youtu.be/dQw4w9WgXcQ")).toBe("dQw4w9WgXcQ");
    expect(youtubeId("https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=3")).toBe("dQw4w9WgXcQ");
    expect(youtubeId("https://youtube.com.evil.example/watch?v=dQw4w9WgXcQ")).toBeNull();
  });
});

describe("cleaning", () => {
  it("drops unknown blocks, unsafe links and extra attributes", () => {
    const cleaned = cleanDocument(
      doc(
        paragraph(run("bad", { type: "link", attrs: { href: "javascript:alert(1)" } }), run("good", { type: "link", attrs: { href: "/work", target: "_top" } })),
        { type: "iframe", attrs: { src: "https://evil.example" } },
        { type: "image", attrs: { src: "javascript:alert(1)" } },
        paragraph(),
      ),
    );
    expect(cleaned?.content).toHaveLength(1);
    expect(cleaned?.content?.[0]?.content?.[0]).toEqual({ type: "text", text: "bad" });
    expect(cleaned?.content?.[0]?.content?.[1]?.marks).toEqual([{ type: "link", attrs: { href: "/work" } }]);
  });

  it("treats an empty document as no body", () => {
    expect(cleanDocument(doc(paragraph()))).toBeNull();
    expect(cleanDocument(null)).toBeNull();
    expect(cleanDocument("<p>hi</p>")).toBeNull();
  });
});

describe("classic sections", () => {
  it("turns inline Markdown into marks and keeps plain text", () => {
    const runs = markdownRuns("A **b** and *c*, `d` [e](https://a.test) [f](javascript:x)");
    expect(runs.map((r) => r.text).join("")).toBe("A b and c, d e f");
    expect(runs.flatMap((r) => r.marks?.map((m) => m.type) ?? [])).toEqual(["bold", "italic", "code", "link"]);
  });

  it("converts headings, paragraphs and media in order", () => {
    const converted = sectionsToDocument([
      { title: "One", paragraphs: ["First"], images: [{ url: "/images/a.png", alt: "A" }], videos: [{ url: "https://res.cloudinary.com/x/video/upload/a.mp4" }] },
      { title: "", paragraphs: ["Second"] },
    ]);
    expect(converted?.content?.map((n) => n.type)).toEqual(["heading", "paragraph", "image", "video", "paragraph"]);
    expect(richText(converted)).toContain("First");
    expect(sectionsToDocument([{ title: "", paragraphs: [" "] }])).toBeNull();
  });
});

describe("article lead", () => {
  it("takes the opening paragraphs for the Overview and leaves the rest to the body", () => {
    const image: RichNode = { type: "image", attrs: { src: "/images/a.png", alt: "A" } };
    const blocks = sectionsToDocument([
      { title: "", paragraphs: ["Lead one", "Lead two"] },
      { title: "One", paragraphs: ["Body"], images: [{ url: "/images/a.png", alt: "A" }] },
    ])!.content!;
    const { lead, rest } = splitLead(blocks);
    expect(lead.map((n) => richText(n))).toEqual(["Lead one", "Lead two"]);
    expect(rest.map((n) => n.type)).toEqual(["heading", "paragraph", "image"]);
    expect(splitArticle(rest).images[0]).toEqual({ src: "/images/a.png", alt: "A" });
    expect(splitLead([heading("Start"), paragraph(run("x"))]).lead).toEqual([]);
    expect(splitLead([image]).rest).toEqual([image]);
  });
});

describe("rendering", () => {
  it("builds elements without parsing any markup", () => {
    const out = html(doc(paragraph(run("<img src=x onerror=alert(1)>"), run("x", { type: "link", attrs: { href: "javascript:alert(1)" } }))));
    expect(out).toContain("&lt;img");
    expect(out).not.toContain("<img src=x");
    expect(out).not.toContain("javascript:");
  });

  it("draws tables, lists, quotes, highlighted code and embeds", () => {
    const out = html(
      doc(
        heading("Parts"),
        { type: "bulletList", content: [{ type: "listItem", content: [paragraph(run("item", { type: "underline" }))] }] },
        { type: "blockquote", content: [paragraph(run("said"))] },
        { type: "codeBlock", attrs: { language: "javascript" }, content: [run("const a = 1;")] },
        { type: "table", content: [{ type: "tableRow", content: [{ type: "tableHeader", content: [paragraph(run("H"))] }] }] },
        { type: "youtube", attrs: { src: "https://youtu.be/dQw4w9WgXcQ" } },
        { type: "video", attrs: { src: "https://res.cloudinary.com/x/video/upload/v1/a.mp4" } },
      ),
    );
    for (const part of ["<h2", "<ul>", "<u>item</u>", "<blockquote>", "hljs-keyword", "<th ", "youtube-nocookie.com/embed/dQw4w9WgXcQ", 'preload="none"']) expect(out).toContain(part);
  });

  it("gives the large opening only to an introduction followed by a heading", () => {
    expect(openingLength([heading("Intro"), paragraph(run("a")), heading("Next")])).toBe(2);
    expect(openingLength([paragraph(run("a")), heading("Next")])).toBe(1);
    expect(openingLength([paragraph(run("a")), paragraph(run("b"))])).toBe(0);
    expect(openingLength([heading("A"), heading("B")])).toBe(0);
  });
});

describe("mapping", () => {
  const post = {
    slug: "a",
    title: "A",
    category: "Web",
    date: "2026-05-01",
    excerpt: "",
    cover: { kind: "image" as const, url: "/images/a.png", alt: "" },
    sections: [],
  };

  it("keeps a safe body and counts its words", () => {
    const article = mapArticle({ ...post, body: doc(paragraph(run("word ".repeat(450)))) });
    expect(article.body?.type).toBe("doc");
    expect(article.readingMinutes).toBeGreaterThan(1);
  });

  it("falls back to sections when there is no body", () => {
    expect(mapArticle(post).body).toBeNull();
  });
});

describe("article reading type", () => {
  it("marks body paragraphs and list items, but not headings, for the Thoughts reading style", () => {
    const markup = renderToStaticMarkup(
      <ArticleBlocks
        id="t"
        nodes={[
          heading("Title"),
          paragraph(run("Body "), run("bold", { type: "bold" })),
          { type: "bulletList", content: [{ type: "listItem", content: [paragraph(run("Item"))] }] },
        ]}
      />,
    );
    expect(markup.match(/article-text/g)).toHaveLength(2);
    expect(markup).toMatch(/<p class="[^"]*article-text[^"]*"><span>Body <\/span><span><strong>bold<\/strong><\/span><\/p>/);
    expect(markup).toMatch(/<li class="[^"]*article-text/);
    expect(markup).not.toMatch(/<h4 class="[^"]*article-text/);
  });
});
