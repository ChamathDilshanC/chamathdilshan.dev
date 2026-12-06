/**
 * @file ArticleBlocks.tsx
 * @description Renders an article's rich-text body (the admin editor's JSON
 *              tree) with the ported article typography: the template's
 *              heading and paragraph presets, plus plain elements for lists,
 *              quotes, code, tables and embeds (styled in runtime.css). Also
 *              splits a body into the template's slots: three text blocks
 *              around two large images.
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-06
 */

import type { ReactNode } from "react";
import type { MediaImage } from "@/components/media/Media";
import type { Article, RichNode } from "@/content/contracts";
import { optimizedImage, videoPoster, videoSrc } from "@/lib/media";
import { cleanDocument, richText, sectionsToDocument, youtubeId } from "@/lib/richtext";

/** Heading preset of the template's article ("Art That Refuses to Rush"). */
const H_SECTION = "framer-text framer-styles-preset-djcwi0";
/** Sub-heading / emphasis preset of the template's article. */
const H_SUB = "framer-text framer-styles-preset-179ygvw";
/**
 * Body paragraph preset of the template's article, plus `article-text`, which
 * `runtime.css` uses to set the Thoughts reading type (regular weight, open
 * leading, graphite gray) without touching the preset's other users.
 */
const P_BODY = "framer-text framer-styles-preset-v1zc9k article-text";

/** An article cut into the template's slots. */
export interface ArticleSlots {
  /** Up to three runs of text blocks, separated by the two large images. */
  text: [RichNode[], RichNode[], RichNode[]];
  /** The first two images of the article, shown full width. */
  images: [MediaImage | null, MediaImage | null];
}

/**
 * The article's body as a rich-text tree: the stored body, else its classic
 * sections converted.
 *
 * @param article - The article.
 * @returns Its top-level blocks.
 */
export function articleBlocks(article: Article): RichNode[] {
  const doc =
    cleanDocument(article.body) ??
    sectionsToDocument(
      article.sections.map((s) => ({
        title: s.title,
        paragraphs: s.paragraphs,
        images: s.images.map((i) => ({ url: i.src, alt: i.alt })),
        videos: s.videos.map((v) => ({ url: v.src, alt: v.alt, poster: v.poster ?? null })),
      })),
    );
  return doc?.content ?? [];
}

/**
 * Splits an article at its first two images: text, image, text, image, text.
 * Later images stay inline in the last text run.
 *
 * @param blocks - Top-level blocks of the body.
 * @returns The slots; empty runs and missing images are empty/null.
 * @example
 * splitArticle([p1, img1, p2]); // { text: [[p1], [p2], []], images: [{ src: … }, null] }
 */
export function splitArticle(blocks: RichNode[]): ArticleSlots {
  const text: [RichNode[], RichNode[], RichNode[]] = [[], [], []];
  const images: [MediaImage | null, MediaImage | null] = [null, null];
  let slot = 0;
  for (const block of blocks) {
    const src = typeof block.attrs?.src === "string" ? block.attrs.src : "";
    if (block.type === "image" && src && slot < 2) {
      images[slot] = { src, alt: typeof block.attrs?.alt === "string" ? block.attrs.alt : "" };
      slot += 1;
    } else {
      text[slot].push(block);
    }
  }
  return { text, images };
}

/**
 * Takes the article's opening paragraphs (those before its first heading,
 * image or other block) for the template's large "Overview" lead. The
 * original template sets the article's intro there; an article that opens
 * with a heading has no lead, and the Overview text is then left out.
 *
 * @param blocks - Top-level blocks of the body.
 * @returns The lead paragraphs and the blocks after them.
 * @example
 * splitLead([p1, h2, p2]); // { lead: [p1], rest: [h2, p2] }
 */
export function splitLead(blocks: RichNode[]): { lead: RichNode[]; rest: RichNode[] } {
  let end = 0;
  while (end < blocks.length && blocks[end]!.type === "paragraph") end += 1;
  return { lead: blocks.slice(0, end), rest: blocks.slice(end) };
}

/** Applies text marks (bold, italic, code, links…) to a text node. */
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
        <a className="framer-text" href={href} {...(/^https?:/i.test(href) ? { target: "_blank", rel: "noreferrer" } : {})}>
          {element}
        </a>
      );
    }
  }
  return <span key={key}>{element}</span>;
}

/** Renders rich-text nodes with the template's classes. */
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
        return (
          <p key={key} className={P_BODY}>
            {children()}
          </p>
        );
      case "heading":
        // Level 2 is a section title; deeper levels use the emphasis preset.
        return (number("level") ?? 2) <= 2 ? (
          <h4 key={key} className={H_SECTION}>
            {children()}
          </h4>
        ) : (
          <h6 key={key} className={H_SUB}>
            {children()}
          </h6>
        );
      case "blockquote":
        return (
          <h6 key={key} className={H_SUB}>
            {richText(node)}
          </h6>
        );
      case "bulletList":
        return (
          <ul key={key} className="framer-text article-list">
            {children()}
          </ul>
        );
      case "orderedList":
        return (
          <ol key={key} className="framer-text article-list" start={number("start") ?? 1}>
            {children()}
          </ol>
        );
      case "listItem":
        return (
          <li key={key} className={P_BODY}>
            {richText(node)}
          </li>
        );
      case "codeBlock":
        // Focusable so keyboard users can scroll long lines.
        return (
          <pre key={key} className="article-code" tabIndex={0} aria-label={`Code${string("language") ? ` (${string("language")})` : ""}`}>
            <code>{richText(node)}</code>
          </pre>
        );
      case "horizontalRule":
        return <hr key={key} className="article-rule" />;
      case "table":
        return (
          <div key={key} className="article-table" tabIndex={0} role="region" aria-label="Table">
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
            {richText(node)}
          </Tag>
        );
      }
      case "image":
        return string("src") ? (
          <figure key={key} className="article-figure">
            <img src={optimizedImage(string("src"), 1600)} alt={string("alt")} loading="lazy" decoding="async" />
            {string("title") ? <figcaption className={P_BODY}>{string("title")}</figcaption> : null}
          </figure>
        ) : null;
      case "video":
        return (
          <figure key={key} className="article-figure">
            <video
              controls
              playsInline
              preload="none"
              src={videoSrc(string("src"))}
              poster={string("poster") || videoPoster(string("src"))}
              aria-label={string("alt") || "Video"}
            />
          </figure>
        );
      case "youtube": {
        const id = youtubeId(string("src"));
        return id ? (
          <iframe
            key={key}
            className="article-embed"
            src={`https://www.youtube-nocookie.com/embed/${id}`}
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
 * Renders a run of article blocks.
 *
 * @param props.nodes - Top-level blocks to render.
 * @param props.id - Key prefix, unique within the page.
 * @returns The rendered blocks.
 */
export function ArticleBlocks({ nodes, id }: { nodes: RichNode[]; id: string }): React.JSX.Element {
  return <>{render(nodes, id)}</>;
}
