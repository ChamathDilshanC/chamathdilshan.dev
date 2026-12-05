/**
 * @file restored-features.test.tsx
 * @description The assistant client, testimonials visibility, protected
 * documents and the content they read from the CMS.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { documentUrl } from "../components/about/protected-documents";
import { AnswerText } from "../components/chat/answer-text";
import { TestimonialsSection } from "../components/home/testimonials-section";
import { editorialFallback } from "../content/fixtures/editorial";
import { mapExperience } from "../content/mappers/from-api";
import { fromSections, toSections } from "../content/mappers/sections";
import { parseEvent, streamChat, trimHistory, type ChatEvent } from "../lib/chat";
import { contentSecurityPolicy } from "../lib/security-headers";

const stream = (...chunks: string[]) =>
  new Response(
    new ReadableStream({
      start(controller) {
        for (const chunk of chunks) controller.enqueue(new TextEncoder().encode(chunk));
        controller.close();
      },
    }),
  );

describe("assistant client", () => {
  it("reads events split across network chunks", async () => {
    const seen: ChatEvent[] = [];
    const fetchImpl = vi.fn(async () => stream('event: token\ndata: {"text":"Hel', 'lo"}\n\nevent: done\ndata: {}\n\n'));
    await streamChat("https://api.test/api/chat", "Hi", [], (event) => seen.push(event), new AbortController().signal, fetchImpl);
    expect(seen).toEqual([{ type: "token", text: "Hello" }, { type: "done" }]);
    const [, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(JSON.parse(String(init.body))).toEqual({ message: "Hi", history: [], site: "editorial" });
  });

  it("shows the API's reason when it refuses, and nothing internal otherwise", async () => {
    const refuse = (status: number, detail: string) => async () => new Response(JSON.stringify({ detail }), { status });
    const signal = new AbortController().signal;
    await expect(streamChat("u", "Hi", [], () => {}, signal, refuse(429, "Try again in an hour."))).rejects.toThrow("Try again in an hour.");
    await expect(streamChat("u", "Hi", [], () => {}, signal, refuse(500, "stack"))).rejects.toThrow("The assistant is unavailable right now.");
  });

  it("keeps history within the API's limits and ignores unknown events", () => {
    const turns = Array.from({ length: 12 }, (_, index) => ({ role: "user" as const, content: index === 11 ? "x".repeat(3000) : String(index) }));
    const trimmed = trimHistory([...turns, { role: "assistant", content: "" }]);
    expect(trimmed).toHaveLength(8);
    expect(trimmed.at(-1)?.content).toHaveLength(2000);
    expect(parseEvent("event: other\ndata: {}")).toBeNull();
    expect(parseEvent("event: token\ndata: not-json")).toBeNull();
  });

  it("renders answers without parsing HTML or unsafe links", () => {
    const html = renderToStaticMarkup(<AnswerText text={"<img src=x onerror=alert(1)>\n\n- [bad](javascript:alert)\n- **good**"} />);
    expect(html).not.toContain("<img");
    expect(html).not.toContain("javascript:");
    expect(html).toContain("<li><strong");
  });
});

describe("testimonials", () => {
  const item = { quote: "Careful work.", name: "A. Person", role: "Lead", company: "Acme", projectSlug: "", visible: true };
  const content = editorialFallback.home.testimonials;

  it("ships with no invented quotes and renders nothing while empty", () => {
    expect(content.items).toEqual([]);
    expect(renderToStaticMarkup(<TestimonialsSection content={content} projects={[]} />)).toBe("");
    expect(renderToStaticMarkup(<TestimonialsSection content={{ ...content, items: [{ ...item, visible: false }] }} projects={[]} />)).toBe("");
  });

  it("renders a visible quote with its source", () => {
    const html = renderToStaticMarkup(<TestimonialsSection content={{ ...content, items: [item] }} projects={[]} />);
    expect(html).toContain("Careful work.");
    expect(html).toContain("Lead — Acme");
    expect(html).not.toContain("Next testimonial");
  });
});

describe("content from the CMS", () => {
  it("round-trips the assistant settings and defaults missing contact topics", () => {
    const sections = toSections(editorialFallback);
    expect(fromSections(sections, editorialFallback).chat).toEqual(editorialFallback.chat);
    expect(fromSections({ "v2.chat": { enabled: false } }, editorialFallback).chat.enabled).toBe(false);
    const { categories: _categories, ...older } = editorialFallback.pages.contact;
    void _categories;
    expect(fromSections({ "v2.page.contact": older }, editorialFallback).pages.contact.categories.length).toBeGreaterThan(0);
  });

  it("keeps only document ids and labels", () => {
    const entry = mapExperience({
      id: 4,
      company: "Acme",
      companyUrl: null,
      location: "",
      roles: [],
      documents: [{ id: "doc", label: "Letter", publicId: "private/path" } as { id: string; label: string }],
    });
    expect(entry).toMatchObject({ id: 4, documents: [{ id: "doc", label: "Letter" }] });
    expect(JSON.stringify(entry)).not.toContain("private/path");
    expect(documentUrl("https://api.test", 4, "a/b")).toBe("https://api.test/api/experience/4/documents/a%2Fb");
  });
});

describe("content security policy", () => {
  it("allows exactly the configured API origin and nothing broader", () => {
    const policy = contentSecurityPolicy("n", "http://localhost:8011/base");
    expect(policy).toContain("connect-src 'self' https://api.chamathdilshan.com http://localhost:8011 ");
    expect(policy).toMatch(/img-src [^;]*http:\/\/localhost:8011/);
    expect(policy).not.toContain("*");
    for (const value of [undefined, "", "not a url", "javascript:alert(1)", "https://api.chamathdilshan.com"]) {
      expect(contentSecurityPolicy("n", value)).toContain("connect-src 'self' https://api.chamathdilshan.com https://api.cloudinary.com");
    }
  });
});
