/**
 * @file reveal-text.tsx
 * @description Scroll-linked text reveals (reference motion 8.3 and 8.4).
 * Text is split on the server; the browser only updates one `--p` variable.
 * Screen readers get the plain sentence once (the split copy is hidden from
 * them), and without JavaScript or with reduced motion the text is simply
 * fully visible.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import { Fragment, type CSSProperties, type ElementType } from "react";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { parseAccents, stripAccents, toGraphemes, toWords } from "@/lib/text";
import { cn } from "@/lib/utils";

interface RevealProps {
  /** Copy to reveal; `[[words]]` render in the accent colour. */
  text: string;
  as?: ElementType;
  className?: string;
  /** Opacity before a unit is revealed (0..1). */
  floor?: number;
  start?: number;
  end?: number;
}

interface RevealCharsProps extends RevealProps {
  /**
   * Take `--p` from an ancestor ScrollProgress instead of measuring this
   * element (used when the text is pinned inside a taller scroll track).
   */
  driven?: boolean;
}

const vars = (values: Record<string, string | number>) => values as CSSProperties;

/** Word-by-word reveal: each word brightens from `floor` as the block scrolls through. */
export function RevealWords({ text, as = "p", className, floor = 0.16, start, end }: RevealProps) {
  const words = toWords(parseAccents(text));
  return (
    <ScrollProgress as={as} className={className} start={start} end={end} style={vars({ "--n": words.length, "--floor": floor })}>
      <span className="sr-only">{stripAccents(text)}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <Fragment key={index}>
            <span className={cn("reveal-unit", word.accent && "reveal-accent")} style={vars({ "--i": index })}>
              {word.text}
            </span>
            {index < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </ScrollProgress>
  );
}

/** Character-by-character reveal; words never break across lines. */
export function RevealChars({ text, as = "p", className, floor = 0.2, start, end, driven = false }: RevealCharsProps) {
  const plain = stripAccents(text);
  const words = plain.split(/\s+/).filter(Boolean);
  let index = 0;
  const total = toGraphemes(words.join("")).length;
  const style = vars({ "--n": total, "--floor": floor, "--lead": 18 });
  const Wrapper = driven ? as : ScrollProgress;
  const wrapperProps = driven ? { className, style } : { as, className, start, end, style };
  return (
    <Wrapper {...wrapperProps}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => (
          <Fragment key={wordIndex}>
            <span className="inline-block whitespace-nowrap">
              {toGraphemes(word).map((char) => (
                <span key={index} className="reveal-unit" style={vars({ "--i": index++ })}>
                  {char}
                </span>
              ))}
            </span>
            {wordIndex < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </Wrapper>
  );
}
