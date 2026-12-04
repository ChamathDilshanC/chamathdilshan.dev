/**
 * @file answer-text.tsx
 * @description Renders an assistant answer: paragraphs, simple lists and the
 * inline Markdown articles use. No HTML is parsed.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
import { inlineMarkdown } from "@/components/thoughts/inline-markdown";

const ITEM = /^\s*(?:[-*+]|\d{1,2}[.)])\s+/;

/** @param text - The answer so far. */
export function AnswerText({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/).filter((block) => block.trim());
  return (
    <div className="space-y-3">
      {blocks.map((block, index) => {
        const lines = block.split("\n").filter((line) => line.trim());
        const intro = lines.findIndex((line) => ITEM.test(line));
        if (intro === -1) return <p key={index}>{inlineMarkdown(lines.join(" "))}</p>;
        return (
          <div key={index} className="space-y-2">
            {intro > 0 && <p>{inlineMarkdown(lines.slice(0, intro).join(" "))}</p>}
            <ul className="list-disc space-y-1 pl-5">
              {lines.slice(intro).map((line, item) => (
                <li key={item}>{inlineMarkdown(line.replace(ITEM, ""))}</li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
