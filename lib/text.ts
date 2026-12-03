/**
 * @file text.ts
 * @description Text splitting used by the reveal and roll effects. Splitting
 * happens on the server so the browser receives finished markup and never
 * measures or rewrites text at runtime.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */

/** A run of text with an optional accent flag. */
export interface TextSegment {
  text: string;
  accent: boolean;
}

/**
 * Parses `[[accent]]` markup used in editorial copy.
 *
 * @example parseAccents("load [[fast]] now") →
 *   [{text:"load ",accent:false},{text:"fast",accent:true},{text:" now",accent:false}]
 */
export function parseAccents(value: string): TextSegment[] {
  const segments: TextSegment[] = [];
  const pattern = /\[\[(.+?)\]\]/g;
  let cursor = 0;
  for (let match = pattern.exec(value); match; match = pattern.exec(value)) {
    if (match.index > cursor) segments.push({ text: value.slice(cursor, match.index), accent: false });
    segments.push({ text: match[1] ?? "", accent: true });
    cursor = match.index + match[0].length;
  }
  if (cursor < value.length) segments.push({ text: value.slice(cursor), accent: false });
  return segments;
}

/** Removes `[[ ]]` markup, for accessible labels and metadata. */
export function stripAccents(value: string): string {
  return value.replace(/\[\[(.+?)\]\]/g, "$1");
}

/** A word with the accent flag of the segment it came from. */
export interface Word {
  text: string;
  accent: boolean;
}

/** Splits segments into words, keeping each word's accent flag. */
export function toWords(segments: readonly TextSegment[]): Word[] {
  return segments.flatMap((segment) =>
    segment.text
      .split(/\s+/)
      .filter(Boolean)
      .map((text) => ({ text, accent: segment.accent })),
  );
}

/**
 * Splits a string into user-perceived characters (grapheme clusters), so
 * emoji and combined marks are never cut in half.
 */
export function toGraphemes(value: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
    return Array.from(segmenter.segment(value), (part) => part.segment);
  }
  return Array.from(value);
}

/**
 * First sentence of a paragraph, for one-line taglines.
 *
 * @example firstSentence("Fast. Small.") → "Fast."
 */
export function firstSentence(value: string): string {
  const match = /^.+?[.!?](?=\s|$)/.exec(value.trim());
  return match ? match[0] : value.trim();
}

/** Everything after the first sentence (empty when there is only one). */
export function afterFirstSentence(value: string): string {
  return value.trim().slice(firstSentence(value).length).trim();
}

/**
 * Display title for giant headings: drops a " - subtitle" suffix, which the
 * project's category already states ("VibeNet - Real-Time Chat Ecosystem"
 * → "VibeNet"). The full title stays in metadata and accessible names.
 */
export function shortTitle(title: string): string {
  return title.split(/\s+[-–—]\s+/)[0]?.trim() || title;
}

/**
 * Splits a heading into two balanced lines by word count, for the two-tone
 * titles ("UNSTABLE / SEQUENCE"). A single word stays on the first line.
 */
export function splitLines(value: string): [string, string] {
  const words = value.split(/\s+/).filter(Boolean);
  if (words.length < 2) return [value, ""];
  const cut = Math.ceil(words.length / 2);
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

/**
 * Adds a break opportunity after each slash, so compound labels such as
 * "JavaScript/TypeScript" wrap at the slash on narrow columns instead of
 * overflowing or splitting mid-word.
 */
export function breakAfterSlashes(value: string): string {
  return value.replaceAll("/", "/\u200B");
}
