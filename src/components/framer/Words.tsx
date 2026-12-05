/**
 * @file Words.tsx
 * @description Word- and character-split text, rendered exactly as the ported
 *              markup wrote it by hand: one inline-block `<span>` per word (or
 *              per letter, inside a `nowrap` span per word) separated by spaces.
 *              The effects runtime (`text-reveal.ts`) animates those spans, so
 *              the text can come from the CMS without changing the motion.
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */

import { Fragment, type CSSProperties } from "react";

/** Props of {@link Words} and {@link Chars}. */
interface SplitTextProps {
  /** The text; runs of whitespace separate words. */
  text: string;
  /** Starting style of every token span (the effect's `enter` state). */
  style: CSSProperties;
}

/**
 * Splits text into one animated span per word.
 *
 * @param props - {@link SplitTextProps}.
 * @returns The word spans, separated by single spaces.
 * @example
 * <Words text="Code is a controlled experiment" style={{ display: "inline-block", opacity: "0.001" }} />
 */
export function Words({ text, style }: SplitTextProps): React.JSX.Element {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 ? " " : null}
          <span style={style}>{word}</span>
        </Fragment>
      ))}
    </>
  );
}

/**
 * Splits text into one animated span per character, keeping each word on one line.
 *
 * @param props - {@link SplitTextProps}.
 * @returns A `nowrap` span per word holding one span per letter.
 * @example
 * <Chars text="MAKING SOFTWARE" style={{ display: "inline-block", opacity: "0.001" }} />
 */
export function Chars({ text, style }: SplitTextProps): React.JSX.Element {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 ? " " : null}
          <span style={{ whiteSpace: "nowrap" }}>
            {Array.from(word).map((char, j) => (
              <span key={j} style={style}>
                {char}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </>
  );
}

/** The template's lime accent, used for highlighted words. */
const LIME: CSSProperties = {
  "--framer-text-color": "var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))",
} as CSSProperties;

/**
 * Word-split text where the CMS marks highlighted runs with `[[double
 * brackets]]`. Plain runs render as {@link Words}; highlighted runs are wrapped
 * in a lime `framer-text` span, as in the original descriptions.
 *
 * @param props - {@link SplitTextProps}, plus `markStyle` to override the lime accent.
 * @returns The word spans with highlighted runs wrapped.
 * @example
 * <Highlighted text="Interfaces that [[load fast]], everywhere." style={{ display: "inline-block" }} />
 */
export function Highlighted({ text, style, markStyle = LIME }: SplitTextProps & { markStyle?: CSSProperties }): React.JSX.Element {
  // Odd entries were inside [[…]].
  const parts = text.split(/\[\[|\]\]/);
  return (
    <>
      {parts.map((part, i) => {
        if (!part.trim()) return part && i > 0 ? <Fragment key={i}> </Fragment> : null;
        const words = <Words text={part} style={style} />;
        return (
          <Fragment key={i}>
            {i > 0 && /^\s/.test(part) ? " " : null}
            {i % 2 === 1 ? (
              <span style={markStyle} className="framer-text">
                {words}
              </span>
            ) : (
              words
            )}
            {i < parts.length - 1 && /\s$/.test(part) ? " " : null}
          </Fragment>
        );
      })}
    </>
  );
}
