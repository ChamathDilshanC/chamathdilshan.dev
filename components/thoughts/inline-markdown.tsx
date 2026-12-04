/**
 * @file inline-markdown.tsx
 * @description Renders the inline Markdown writers use in article paragraphs
 * (bold, italic, code and links) as React elements. No HTML is ever parsed, and
 * only web, mail, site-relative and in-page links become anchors.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
import type { ReactNode } from "react";

const TOKEN = /(`[^`\n]+`)|(\*\*[^*\n]+\*\*)|(\*[^*\s](?:[^*\n]*[^*\s])?\*)|(\[[^\]\n]+\]\([^()\s]+\))/g;
const SAFE_HREF = /^(https?:\/\/|mailto:|\/(?!\/)|#)/i;

/**
 * @param text - One paragraph.
 * @returns Text and elements ready to render; unrecognised syntax stays as typed.
 * @example inlineMarkdown("See **this**")
 */
export function inlineMarkdown(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    const [token, code, strong, emphasis, link] = match;
    if (match.index > last) parts.push(text.slice(last, match.index));
    last = match.index + token.length;
    const key = match.index;
    if (code) parts.push(<code key={key} className="font-plex normal-case">{code.slice(1, -1)}</code>);
    else if (strong) parts.push(<strong key={key} className="font-bold">{strong.slice(2, -2)}</strong>);
    else if (emphasis) parts.push(<em key={key}>{emphasis.slice(1, -1)}</em>);
    else if (link) {
      const split = link.indexOf("](");
      const label = link.slice(1, split);
      const href = link.slice(split + 2, -1);
      if (!SAFE_HREF.test(href)) parts.push(label);
      else {
        const external = /^https?:/i.test(href);
        parts.push(
          <a key={key} href={href} className="underline underline-offset-4" {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
            {label}
          </a>,
        );
      }
    }
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
