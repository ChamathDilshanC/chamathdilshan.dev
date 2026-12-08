/**
 * @file scroll-text-reveal.ts
 * @description Port of the original "TextReveal" code override (SplitType +
 *              GSAP ScrollTrigger) used on the Showcase author quote. Every
 *              paragraph is split into `div.word > div.char`; characters
 *              start at opacity 0.1 and light up one after another while the
 *              block scrolls from "top 90%" to "bottom 50%" of the viewport,
 *              scrubbed directly by the scroll position. Positions are those
 *              of the page's normal flow, as ScrollTrigger measures them, so
 *              a sticky (pinned) section does not freeze the reveal.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-08
 */

import { cancelFrame, frame } from "motion";
import { documentTop, isRendered, onScrollFrame } from "../observe";
import type { Cleanup } from "../types";

/**
 * Elements carrying the TextReveal override in the original site: the home
 * page Showcase quote and the case-study "Overview" introduction.
 */
const TARGETS = [".framer-rf1qrn", ".framer-gbjr4d"];

/** Opacity of a character that has not been revealed yet. */
const DIM = 0.1;

/**
 * GSAP's default `power1.out` ease (the override passes an unknown ease
 * name, so GSAP falls back to its default).
 *
 * @param {number} t - Linear progress 0–1.
 * @returns {number} Eased progress.
 */
const power1Out = (t: number): number => 1 - (1 - t) * (1 - t);

/** Where the reveal starts and ends, in scroll positions (px). */
interface Range {
  start: number;
  end: number;
}

/**
 * Nearest ancestor (or the element itself) with `position: sticky`.
 *
 * @param {HTMLElement} el - Element to start from.
 * @returns {HTMLElement | null} The sticky box, or `null`.
 */
function stickyAncestor(el: HTMLElement): HTMLElement | null {
  for (let node: HTMLElement | null = el; node && node !== document.body; node = node.parentElement) {
    if (getComputedStyle(node).position === "sticky") return node;
  }
  return null;
}

/**
 * Scroll range of the reveal, measured in the page's normal flow.
 *
 * `offsetTop` of a stuck sticky box reports where it is pinned, which moves
 * with every scrolled pixel: measured that way, the element seems to travel
 * along with the scroll and the reveal freezes part-way (the case-study
 * introduction sits in a sticky section). The sticky box is therefore made
 * `position: relative` for the measurement, which puts it back in its flow
 * position (sticky and relative boxes share that place and their containing
 * block), and restored at once, before anything is painted.
 *
 * The reveal ends when the bottom of the text reaches the middle of the
 * viewport (`bottom 50%`), or, inside a sticky section, earlier if the page
 * below starts to slide over the pinned section first: a long introduction
 * would otherwise light its last lines up under the next section.
 *
 * @param {HTMLElement} el - The text container.
 * @param {HTMLElement | null} sticky - Its sticky ancestor, if any.
 * @returns {Range} Start and end scroll positions.
 */
function measure(el: HTMLElement, sticky: HTMLElement | null): Range {
  const vh = window.innerHeight;
  const inline = sticky?.style.position ?? "";
  if (sticky) sticky.style.position = "relative";
  const top = documentTop(el);
  const covered = sticky ? documentTop(sticky) + sticky.offsetHeight - vh : Infinity;
  if (sticky) sticky.style.position = inline;
  const start = top - vh * 0.9; // "top 90%"
  const end = Math.min(top + el.offsetHeight - vh * 0.5, covered); // "bottom 50%"
  return { start, end: Math.max(end, start + 1) };
}

/**
 * Splits the text of `p` into word and character `div`s, the way SplitType
 * does with `types: "words,chars"` (spaces stay as text nodes).
 *
 * @param {HTMLElement} p - Paragraph to split.
 * @returns {{ chars: HTMLElement[]; revert: () => void }} Character
 *          elements in reading order and a function restoring the original nodes.
 */
function splitChars(p: HTMLElement): { chars: HTMLElement[]; revert: () => void } {
  const original = Array.from(p.childNodes);
  const chars: HTMLElement[] = [];
  const fragment = document.createDocumentFragment();

  const splitText = (text: string, into: Node) => {
    for (const part of text.split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        into.appendChild(document.createTextNode(part));
        continue;
      }
      const word = document.createElement("div");
      word.className = "word";
      word.style.display = "inline-block";
      word.style.whiteSpace = "nowrap";
      for (const ch of Array.from(part)) {
        const c = document.createElement("div");
        c.className = "char";
        c.style.display = "inline-block";
        c.textContent = ch;
        word.appendChild(c);
        chars.push(c);
      }
      into.appendChild(word);
    }
  };

  for (const node of original) {
    if (node.nodeType === Node.TEXT_NODE) splitText(node.textContent ?? "", fragment);
    else if (node instanceof HTMLElement) {
      // Inline markup (e.g. <span>, <strong>): split its text in place.
      const clone = node.cloneNode(false) as HTMLElement;
      splitText(node.textContent ?? "", clone);
      fragment.appendChild(clone);
    }
  }
  p.replaceChildren(fragment);
  return { chars, revert: () => p.replaceChildren(...original) };
}

/**
 * Attaches the scrubbed character reveal to one element.
 *
 * @param {HTMLElement} el - Trigger element (the text container).
 * @returns {Cleanup} Stops listening and restores the original text nodes.
 */
function attach(el: HTMLElement): Cleanup {
  const splits = Array.from(el.querySelectorAll<HTMLElement>("h1, h2, h3, h4, h5, h6, p")).map(splitChars);
  const chars = splits.flatMap((s) => s.chars);
  chars.forEach((c) => (c.style.opacity = String(DIM)));
  // Last opacity written per character: only the few characters inside the
  // moving window change from one frame to the next.
  const shown = chars.map(() => DIM);
  let progress = 0;
  let written = -1;
  const sticky = stickyAncestor(el);
  // Measured again only when the layout may have changed (resize, images or
  // fonts changing the page height), never on plain scroll frames.
  let range: Range | null = null;
  let layoutKey = "";

  // Writes run in the render step, after every scroll effect has measured in
  // the read step, so these style changes never force the next effect's
  // measurement into a fresh layout (layout thrashing while scrolling).
  const write = () => {
    if (progress === written) return;
    written = progress;
    // Sequential timeline: each character owns an equal slice of the scroll.
    const t = progress * chars.length;
    chars.forEach((c, i) => {
      const local = Math.min(1, Math.max(0, t - i));
      const opacity = Math.round((DIM + (1 - DIM) * power1Out(local)) * 1000) / 1000;
      if (opacity === shown[i]) return;
      shown[i] = opacity;
      c.style.opacity = String(opacity);
    });
  };

  const stop = onScrollFrame((scrollY) => {
    const key = `${window.innerWidth}x${window.innerHeight}:${document.documentElement.scrollHeight}`;
    if (!range || key !== layoutKey) {
      range = measure(el, sticky);
      layoutKey = key;
    }
    progress = Math.min(1, Math.max(0, (scrollY - range.start) / (range.end - range.start)));
    if (progress !== written) frame.render(write);
  });

  return () => {
    stop();
    cancelFrame(write);
    splits.forEach((s) => s.revert());
  };
}

/**
 * Initialises the scroll text reveal for every rendered target in `root`.
 *
 * @param {ParentNode} root - Subtree to scan.
 * @param {boolean} reduced - Reduced motion: leave the text untouched.
 * @returns {Cleanup} Detaches every instance.
 * @example
 * const stop = initScrollTextReveal(document, false);
 */
export function initScrollTextReveal(root: ParentNode, reduced: boolean): Cleanup {
  if (reduced) return () => undefined;
  const cleanups = Array.from(root.querySelectorAll<HTMLElement>(TARGETS.join(",")))
    .filter(isRendered)
    .map(attach);
  return () => cleanups.forEach((c) => c());
}
