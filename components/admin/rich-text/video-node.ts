/**
 * @file video-node.ts
 * @description The editor's block for a video from the media library.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
import { mergeAttributes, Node } from "@tiptap/core";

export const Video = Node.create({
  name: "video",
  group: "block",
  atom: true,
  draggable: true,
  addAttributes() {
    return { src: { default: null }, poster: { default: null }, alt: { default: "" }, width: { default: null }, height: { default: null } };
  },
  parseHTML() {
    // Only videos copied from this editor; foreign markup is not adopted.
    return [{ tag: "video[data-library]" }];
  },
  renderHTML({ HTMLAttributes }) {
    const { alt, ...attributes } = HTMLAttributes as Record<string, unknown>;
    return ["video", mergeAttributes(attributes, { "data-library": "", controls: "", preload: "metadata", "aria-label": (alt as string) || "Video" })];
  },
});
