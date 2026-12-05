/**
 * @file variant-content.ts
 * @description Children that only exist in some variants of a smart
 *              component. The server markup holds the component in one
 *              variant; when the runtime switches it to a variant that
 *              renders extra elements (e.g. the Work Types arrow, whose "To"
 *              variant draws an "Arrow Right" icon), those elements are
 *              created here and removed again when the variant is left.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { drawStroke, iconTransition } from "./stroke-draw";

const SVG_NS = "http://www.w3.org/2000/svg";

/** Builds the content of a variant inside `root`; returns the inserted nodes. */
type ContentFactory = (root: HTMLElement) => Element[];

interface VariantContent {
  /** `data-framer-name` of the variant (mirrors the original markup). */
  name: string;
  /** Optional builder for elements present only in this variant. */
  build?: ContentFactory;
}

/** Total length of the arrow path, used for the stroke-draw effect. */
const ARROW_PATH_LENGTH = 27.934078216552734;

/**
 * Creates the "Arrow Right" icon and draws its stroke in
 * (transition registered for `framer-S1bqu` in `stroke-draw.ts`).
 *
 * @param {HTMLElement} root - Arrow component root.
 * @returns {Element[]} The inserted `<svg>`.
 */
const buildArrowRight: ContentFactory = (root) => {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "framer-S1bqu framer-1svbemu");
  svg.setAttribute("role", "presentation");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.style.setProperty("--3gcdfe", "var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))");

  const path = document.createElementNS(SVG_NS, "path");
  const attrs: Record<string, string> = {
    d: "M 0 5.079 L 13.786 5.079 M 8.862 10.158 L 13.786 5.079 L 8.862 0",
    fill: "transparent",
    stroke: "var(--3gcdfe, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))",
    "stroke-dasharray": `${ARROW_PATH_LENGTH} ${ARROW_PATH_LENGTH}`,
    "stroke-dashoffset": String(ARROW_PATH_LENGTH),
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "stroke-width": "0.73",
    transform: "translate(1 3)",
  };
  for (const [k, v] of Object.entries(attrs)) path.setAttribute(k, v);
  svg.appendChild(path);
  root.appendChild(svg);

  const transition = iconTransition(svg);
  if (transition) drawStroke(path, ARROW_PATH_LENGTH, transition);
  else path.setAttribute("stroke-dashoffset", "0");
  return [svg];
};

/** Component id → variant class → variant content. */
const REGISTRY: Record<string, Record<string, VariantContent>> = {
  "framer-lopx2": {
    "framer-v-a6xej7": { name: "From" },
    "framer-v-6x2tw0": { name: "To", build: buildArrowRight },
  },
};

/** Nodes inserted per component root, so they can be removed later. */
const inserted = new WeakMap<HTMLElement, Element[]>();

/**
 * Updates a component's variant-only children for its new variant.
 * Call it inside the DOM mutation of a variant switch so FLIP measures the
 * final layout.
 *
 * @param {HTMLElement} root - Component root element.
 * @param {string} component - Component id, e.g. `framer-lopx2`.
 * @param {string} variant - Variant class being switched to.
 * @returns {void}
 * @example
 * applyVariantContent(el, "framer-lopx2", "framer-v-6x2tw0"); // draws the arrow
 */
export function applyVariantContent(root: HTMLElement, component: string, variant: string): void {
  const entry = REGISTRY[component]?.[variant];
  if (!entry) return;
  inserted.get(root)?.forEach((n) => n.remove());
  inserted.delete(root);
  root.dataset.framerName = entry.name;
  if (entry.build) inserted.set(root, entry.build(root));
}
