/**
 * @file rich-body.tsx
 * @description Renders a rich article body as React elements. No HTML is ever
 * parsed: only known nodes become elements, and every address is checked again
 * after `cleanDocument`. Code is highlighted while rendering, so the public
 * page ships no highlighter. The admin preview uses the same component.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
import { common, createLowlight } from "lowlight";
import type { ReactNode } from "react";
import type { RichNode } from "@/content/contracts";
import { videoPoster, videoSrc } from "@/lib/media";
import { cleanDocument, richText, youtubeId } from "@/lib/richtext";
import { cn } from "@/lib/utils";
import { RichImage } from "./rich-image";

const lowlight = createLowlight(common);

type Hast = { type: string; value?: string; properties?: { className?: unknown }; children?: Hast[] };

function highlighted(node: Hast, key: number): ReactNode {
  if (node.type === "text") return node.value;
  const names = node.properties?.className;
  return (
    <span key={key} className={Array.isArray(names) ? names.join(" ") : undefined}>
      {node.children?.map(highlighted)}
    </span>
  );
}

function code(node: RichNode): ReactNode {
  const source = richText(node);
  const language = typeof node.attrs?.language === "string" ? node.attrs.language : "";
  if (!language || !lowlight.registered(language)) return source;
  return (lowlight.highlight(language, source).children as Hast[]).map(highlighted);
}

function marked(node: RichNode, key: string): ReactNode {
  let element: ReactNode = node.text;
  // The link wraps the other marks.
  const marks = [...(node.marks ?? [])].sort((a, b) => Number(a.type === "link") - Number(b.type === "link"));
  for (const mark of marks) {
    if (mark.type === "bold") element = <strong>{element}</strong>;
    else if (mark.type === "italic") element = <em>{element}</em>;
    else if (mark.type === "underline") element = <u>{element}</u>;
    else if (mark.type === "strike") element = <s>{element}</s>;
    else if (mark.type === "code") element = <code>{element}</code>;
    else if (mark.type === "link") {
      const href = String(mark.attrs?.href ?? "");
      element = (
        <a href={href} {...(/^https?:/i.test(href) ? { target: "_blank", rel: "noreferrer" } : {})}>
          {element}
        </a>
      );
    }
  }
  return <span key={key}>{element}</span>;
}

const anchorOf = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "section";

function render(nodes: RichNode[] | undefined, prefix: string): ReactNode[] {
  return (nodes ?? []).map((node, index) => {
    const key = `${prefix}-${index}`;
    const children = () => render(node.content, key);
    const attrs = node.attrs ?? {};
    const string = (name: string) => (typeof attrs[name] === "string" ? (attrs[name] as string) : "");
    const number = (name: string) => (typeof attrs[name] === "number" ? (attrs[name] as number) : null);

    switch (node.type) {
      case "text":
        return marked(node, key);
      case "hardBreak":
        return <br key={key} />;
      case "paragraph":
        return <p key={key}>{children()}</p>;
      case "heading": {
        const Tag = `h${number("level") ?? 2}` as "h2" | "h3" | "h4";
        return (
          <Tag key={key} id={`${anchorOf(richText(node))}${key}`}>
            {children()}
          </Tag>
        );
      }
      case "bulletList":
        return <ul key={key}>{children()}</ul>;
      case "orderedList":
        return (
          <ol key={key} start={number("start") ?? 1}>
            {children()}
          </ol>
        );
      case "listItem":
        return <li key={key}>{children()}</li>;
      case "blockquote":
        return <blockquote key={key}>{children()}</blockquote>;
      case "codeBlock":
        // Focusable so keyboard users can scroll long lines.
        return (
          <pre key={key} tabIndex={0} aria-label={`Code${string("language") ? ` (${string("language")})` : ""}`}>
            <code>{code(node)}</code>
          </pre>
        );
      case "horizontalRule":
        return <hr key={key} />;
      case "table":
        return (
          <div key={key} className="rich-table" tabIndex={0} role="region" aria-label="Table">
            <table>
              <tbody>{children()}</tbody>
            </table>
          </div>
        );
      case "tableRow":
        return <tr key={key}>{children()}</tr>;
      case "tableHeader":
      case "tableCell": {
        const Tag = node.type === "tableHeader" ? "th" : "td";
        return (
          <Tag key={key} colSpan={number("colspan") ?? 1} rowSpan={number("rowspan") ?? 1}>
            {children()}
          </Tag>
        );
      }
      case "image":
        return (
          <figure key={key}>
            <RichImage src={string("src")} alt={string("alt")} width={number("width")} height={number("height")} />
            {string("title") && <figcaption>{string("title")}</figcaption>}
          </figure>
        );
      case "video":
        return (
          <figure key={key}>
            <video
              controls
              playsInline
              preload="none"
              src={videoSrc(string("src"))}
              poster={string("poster") || videoPoster(string("src"))}
              width={number("width") ?? 1280}
              height={number("height") ?? 720}
              aria-label={string("alt") || "Video"}
            />
          </figure>
        );
      case "youtube": {
        const id = youtubeId(string("src"));
        const start = number("start");
        return id ? (
          <iframe
            key={key}
            src={`https://www.youtube-nocookie.com/embed/${id}${start ? `?start=${start}` : ""}`}
            title="YouTube video"
            loading="lazy"
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : null;
      }
      default:
        return null;
    }
  });
}

/**
 * Where the opening ends: an article that starts with a short run of paragraphs
 * (optionally under one heading) followed by another heading gets the large
 * opening treatment, like the first classic section.
 *
 * @returns The number of opening blocks, or 0 for none.
 */
export function openingLength(blocks: RichNode[]): number {
  const end = blocks.findIndex((block, index) => index > 0 && block.type !== "paragraph");
  if (end < 1 || blocks[end]?.type !== "heading") return 0;
  const first = blocks[0]?.type;
  return first === "paragraph" || (first === "heading" && end > 1) ? end : 0;
}

/** @param document - The stored body. Unsupported content is left out. */
export function RichBody({ document, className }: { document: RichNode; className?: string }) {
  const blocks = cleanDocument(document)?.content ?? [];
  const lead = openingLength(blocks);
  return (
    <div className={cn("text-graphite", className)}>
      {lead > 0 && (
        <div className="prose-rich px-6 pt-20 text-heading-3 font-bold uppercase [&>h2]:text-label! [&>h2]:font-semibold [&>h2]:tracking-normal [&>h2]:text-steel [&>p+p]:mt-10">
          {render(blocks.slice(0, lead), "o")}
        </div>
      )}
      {blocks.length > lead && (
        <div className="px-6 pt-16 m:px-14">
          <div className="prose-rich max-w-[46rem] text-body leading-[1.5] font-medium tracking-[-0.01em] m:ml-[13.8%]">{render(blocks.slice(lead), "b")}</div>
        </div>
      )}
    </div>
  );
}
