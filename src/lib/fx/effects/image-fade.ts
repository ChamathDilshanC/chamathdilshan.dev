/**
 * @file image-fade.ts
 * @description Client behaviour of the "auto-sized image" code component
 *              (used by the navigation / footer logo). The server markup
 *              renders a square, `opacity: 0` wrapper; once the image's
 *              aspect ratio is known the wrapper is resized to
 *              `round(height × aspect)` and faded in.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import type { Cleanup } from "../types";

/**
 * Whether an image's wrapper is waiting to be revealed
 * (inline `opacity: 0` combined with an opacity transition).
 *
 * @param {HTMLImageElement} img - Candidate image.
 * @returns {boolean} `true` when the parent should be sized and faded in.
 */
function isPending(img: HTMLImageElement): boolean {
  const s = img.parentElement?.style;
  return !!s && s.opacity === "0" && s.transition.includes("opacity");
}

/**
 * Reads the intrinsic aspect ratio of an SVG document from its
 * `width`/`height` attributes, falling back to the `viewBox`.
 *
 * @param {string} url - SVG URL.
 * @param {AbortSignal} signal - Aborts the request on cleanup.
 * @returns {Promise<number | null>} Width / height, or `null` when unknown.
 * @throws {DOMException} `AbortError` when the signal is aborted.
 */
async function svgAspect(url: string, signal: AbortSignal): Promise<number | null> {
  const res = await fetch(url, { signal });
  if (!res.ok) return null;
  const svg = new DOMParser().parseFromString(await res.text(), "image/svg+xml").querySelector("svg");
  if (!svg) return null;
  let w = parseFloat(svg.getAttribute("width") ?? "0");
  let h = parseFloat(svg.getAttribute("height") ?? "0");
  if (!w || !h) {
    const vb = svg.getAttribute("viewBox")?.trim().split(/[\s,]+/).map(Number);
    if (vb?.length === 4 && vb[2] > 0 && vb[3] > 0) [w, h] = [vb[2], vb[3]];
  }
  return w > 0 && h > 0 ? w / h : null;
}

/**
 * Sizes and reveals every pending image wrapper inside `root`.
 *
 * @param {ParentNode} root - Subtree to scan.
 * @returns {Cleanup} Removes pending listeners and aborts SVG requests.
 * @example
 * const stop = initImageFadeIn(document);
 */
export function initImageFadeIn(root: ParentNode): Cleanup {
  const controller = new AbortController();
  const listeners: Array<[HTMLImageElement, () => void]> = [];

  root.querySelectorAll<HTMLImageElement>("div > img").forEach((img) => {
    if (!isPending(img)) return;
    const wrapper = img.parentElement as HTMLElement;

    /** Applies the final width (when known) and fades the wrapper in. */
    const reveal = (aspect: number | null) => {
      const height = parseFloat(wrapper.style.height);
      if (aspect && height) wrapper.style.width = `${Math.round(height * aspect)}px`;
      wrapper.style.opacity = "1";
      wrapper.style.pointerEvents = "auto";
    };

    if (/\.svg(\?|$)/i.test(img.currentSrc || img.src)) {
      svgAspect(img.currentSrc || img.src, controller.signal)
        .then(reveal)
        .catch((e: unknown) => {
          if ((e as Error).name !== "AbortError") reveal(null);
        });
      return;
    }

    const onLoad = () => reveal(img.naturalHeight ? img.naturalWidth / img.naturalHeight : null);
    if (img.complete && img.naturalWidth > 0) onLoad();
    else {
      img.addEventListener("load", onLoad, { once: true });
      listeners.push([img, onLoad]);
    }
  });

  return () => {
    controller.abort();
    listeners.forEach(([img, fn]) => img.removeEventListener("load", fn));
  };
}
