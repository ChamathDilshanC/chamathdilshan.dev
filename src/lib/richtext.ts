/**
 * @file richtext.ts
 * @description The article body document (the editor's JSON tree): which
 * addresses are safe, how a document is reduced to supported content, its words,
 * and how classic Markdown sections convert into it. The same rules run on the
 * API; this copy keeps the editor and the renderer honest.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
import type { RichMark, RichNode } from "@/content/contracts";

/** Inline Markdown writers use in classic paragraphs: code, bold, italic, links. */
export const MARKDOWN_TOKEN = /(`[^`\n]+`)|(\*\*[^*\n]+\*\*)|(\*[^*\s](?:[^*\n]*[^*\s])?\*)|(\[[^\]\n]+\]\([^()\s]+\))/g;

const SAFE_HREF = /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i;
const UNSAFE_CHARS = /["'<>\\\u0000-\u001f]/;

const SIMPLE_MARKS = new Set(["bold", "italic", "underline", "strike", "code"]);
const INLINE = ["text", "hardBreak"];
const BLOCKS = ["paragraph", "heading", "bulletList", "orderedList", "blockquote", "codeBlock", "horizontalRule", "table", "image", "video", "youtube"];
const CHILDREN: Record<string, string[]> = {
  doc: BLOCKS,
  paragraph: INLINE,
  heading: INLINE,
  bulletList: ["listItem"],
  orderedList: ["listItem"],
  listItem: BLOCKS,
  blockquote: BLOCKS,
  codeBlock: ["text"],
  table: ["tableRow"],
  tableRow: ["tableCell", "tableHeader"],
  tableCell: BLOCKS,
  tableHeader: BLOCKS,
};
const MAX_DEPTH = 14;

/** @returns The link target if it is a web, mail, phone, site or in-page address. */
export function safeHref(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const href = value.trim();
  return href.length <= 1000 && SAFE_HREF.test(href) && !UNSAFE_CHARS.test(href) ? href : null;
}

/** @returns The address if media may be loaded from it: https or a site path. */
export function safeMediaUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const url = value.trim();
  if (url.length > 1000 || /\s/.test(url) || UNSAFE_CHARS.test(url)) return null;
  return url.startsWith("https://") || (url.startsWith("/") && !url.startsWith("//")) ? url : null;
}

/**
 * @param value - Any address.
 * @returns The video id of a YouTube address, otherwise null.
 * @example youtubeId("https://youtu.be/dQw4w9WgXcQ") // "dQw4w9WgXcQ"
 */
export function youtubeId(value: unknown): string | null {
  if (typeof value !== "string") return null;
  let url: URL;
  try {
    url = new URL(value.trim());
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  const host = url.hostname.replace(/^www\./, "");
  let id = "";
  if (host === "youtu.be") id = url.pathname.replace(/^\/|\/$/g, "");
  else if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
    id = url.pathname === "/watch" ? (url.searchParams.get("v") ?? "") : (/^\/(?:embed|shorts|live)\/([^/]+)\/?$/.exec(url.pathname)?.[1] ?? "");
  }
  return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
}

const text = (value: unknown, limit = 300) => (typeof value === "string" ? value.trim().slice(0, limit) : "");
const whole = (value: unknown, low: number, high: number, otherwise: number) =>
  typeof value === "number" && Number.isInteger(value) ? Math.min(Math.max(value, low), high) : otherwise;
const size = (value: unknown) => (typeof value === "number" && Number.isInteger(value) && value > 0 && value <= 20_000 ? value : null);

function cleanMarks(marks: unknown): RichMark[] {
  if (!Array.isArray(marks)) return [];
  return marks.flatMap((mark: RichMark): RichMark[] => {
    if (SIMPLE_MARKS.has(mark?.type)) return [{ type: mark.type }];
    const href = mark?.type === "link" ? safeHref(mark.attrs?.href) : null;
    return href ? [{ type: "link", attrs: { href } }] : [];
  });
}

/** The attributes kept for a node, or null when the node cannot be kept at all. */
function cleanAttrs(type: string, attrs: Record<string, unknown>): Record<string, unknown> | null | undefined {
  switch (type) {
    case "heading":
      return { level: whole(attrs.level, 2, 4, 2) };
    case "orderedList":
      return { start: whole(attrs.start, 1, 9999, 1) };
    case "codeBlock":
      return { language: typeof attrs.language === "string" && /^[A-Za-z0-9+#.-]{1,30}$/.test(attrs.language) ? attrs.language : null };
    case "tableCell":
    case "tableHeader":
      return {
        colspan: whole(attrs.colspan, 1, 20, 1),
        rowspan: whole(attrs.rowspan, 1, 50, 1),
        colwidth: Array.isArray(attrs.colwidth) ? attrs.colwidth.slice(0, 20).map((w) => whole(w, 0, 4000, 0)) : null,
      };
    case "image": {
      const src = safeMediaUrl(attrs.src);
      return src ? { src, alt: text(attrs.alt), title: text(attrs.title) || null, width: size(attrs.width), height: size(attrs.height) } : null;
    }
    case "video": {
      const src = safeMediaUrl(attrs.src);
      return src ? { src, poster: safeMediaUrl(attrs.poster), alt: text(attrs.alt), width: size(attrs.width), height: size(attrs.height) } : null;
    }
    case "youtube": {
      const id = youtubeId(attrs.src);
      return id ? { src: `https://www.youtube.com/watch?v=${id}`, start: whole(attrs.start, 0, 86_400, 0) } : null;
    }
    default:
      return undefined;
  }
}

function cleanNode(node: unknown, allowed: string[], depth: number): RichNode | null {
  if (!node || typeof node !== "object" || depth > MAX_DEPTH) return null;
  const source = node as RichNode;
  if (!allowed.includes(source.type)) return null;
  if (source.type === "text") {
    if (typeof source.text !== "string" || !source.text) return null;
    const marks = cleanMarks(source.marks);
    return { type: "text", text: source.text, ...(marks.length ? { marks } : {}) };
  }
  const attrs = cleanAttrs(source.type, source.attrs ?? {});
  if (attrs === null) return null;
  const inner = CHILDREN[source.type];
  const content = inner && Array.isArray(source.content) ? source.content.flatMap((child) => cleanNode(child, inner, depth + 1) ?? []) : [];
  if (source.type === "codeBlock") for (const child of content) delete child.marks;
  return { type: source.type, ...(attrs ? { attrs } : {}), ...(content.length ? { content } : {}) };
}

const isBlank = (node: RichNode) => node.type === "paragraph" && !node.content?.length;

/**
 * Reduces a document to supported content and safe addresses.
 *
 * @param value - A stored or freshly edited document.
 * @returns The document without trailing blank lines, or null when nothing is left.
 */
export function cleanDocument(value: unknown): RichNode | null {
  const doc = cleanNode(value, ["doc"], 0);
  const content = [...(doc?.content ?? [])];
  while (content.length && isBlank(content[content.length - 1]!)) content.pop();
  return content.length ? { type: "doc", content } : null;
}

/** The words of a node, blocks separated by spaces. */
export function richText(node: RichNode | null | undefined): string {
  if (!node) return "";
  if (node.type === "text") return node.text ?? "";
  if (node.type === "hardBreak") return " ";
  const inline = node.type === "paragraph" || node.type === "heading" || node.type === "codeBlock";
  return (node.content ?? []).map(richText).join(inline ? "" : " ");
}

/** One classic paragraph, with its inline Markdown turned into marks. */
export function markdownRuns(paragraph: string): RichNode[] {
  const runs: RichNode[] = [];
  const push = (value: string, mark?: RichMark) => {
    if (value) runs.push({ type: "text", text: value, ...(mark ? { marks: [mark] } : {}) });
  };
  let last = 0;
  for (const match of paragraph.matchAll(MARKDOWN_TOKEN)) {
    const [token, code, strong, emphasis, link] = match;
    push(paragraph.slice(last, match.index));
    last = match.index + token.length;
    if (code) push(code.slice(1, -1), { type: "code" });
    else if (strong) push(strong.slice(2, -2), { type: "bold" });
    else if (emphasis) push(emphasis.slice(1, -1), { type: "italic" });
    else if (link) {
      const split = link.indexOf("](");
      const href = safeHref(link.slice(split + 2, -1));
      push(link.slice(1, split), href ? { type: "link", attrs: { href } } : undefined);
    }
  }
  push(paragraph.slice(last));
  return runs;
}

export type ClassicSection = {
  title?: string;
  paragraphs?: string[];
  images?: Array<{ url: string; alt?: string }>;
  videos?: Array<{ url: string; alt?: string; poster?: string | null }>;
};

/**
 * Converts classic sections into a document, keeping their order: heading,
 * paragraphs, images, videos. The sections themselves are not changed.
 *
 * @param sections - An article's classic sections.
 * @returns The document, or null when the sections hold nothing.
 */
export function sectionsToDocument(sections: ClassicSection[]): RichNode | null {
  const content = sections.flatMap((section): RichNode[] => [
    ...(section.title?.trim() ? [{ type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: section.title.trim() }] }] : []),
    ...(section.paragraphs ?? []).filter((p) => p.trim()).map((p) => ({ type: "paragraph", content: markdownRuns(p.trim()) })),
    ...(section.images ?? []).filter((i) => i.url).map((i) => ({ type: "image", attrs: { src: i.url, alt: i.alt ?? "" } })),
    ...(section.videos ?? []).filter((v) => v.url).map((v) => ({ type: "video", attrs: { src: v.url, poster: v.poster ?? null, alt: v.alt ?? "" } })),
  ]);
  return cleanDocument({ type: "doc", content });
}
