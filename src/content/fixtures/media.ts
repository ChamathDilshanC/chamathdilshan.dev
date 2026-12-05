/**
 * @file media.ts
 * @description Media slots of the editorial fixtures. They are empty: the owner
 * uploads every image in the admin, and a missing image shows the block's
 * background colour instead.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { MediaAsset } from "../contracts";

const image = (src: string, alt: string): MediaAsset => ({ kind: "image", src, alt, poster: null });

export const media = {
  /** Studio portrait on a violet backdrop, 9:16. */
  portraitViolet: image("", "Portrait of Chamath Dilshan in a black sweater"),
  /** Seated studio portrait on a red backdrop, 9:16. */
  portraitSeated: image("", "Chamath Dilshan seated on a stool in a white tracksuit"),
  /** Arms-crossed studio portrait on a red backdrop, 16:9. */
  portraitStanding: image("", "Chamath Dilshan standing with arms crossed"),
  /** Head-and-shoulders portrait in violet light, 16:9. */
  portraitWide: image("", "Chamath Dilshan in violet light"),
  /** Painted night sky over a child on a rock, 9:16. */
  painting: image("", ""),
  /** Developer at a desk facing walls of code, 16:9. */
  deskCode: image("", "A developer at a desk facing walls of code"),
  /** Developer silhouette in a violet workspace, 16:9. */
  deskNight: image("", ""),
  /** Glass server blocks in a cloud, 16:9. */
  cloudBlocks: image("", "Glass server blocks floating in a cloud"),
  /** Studio portrait on a violet backdrop, 9:16; the home principles panel crops it to 4:5. */
  portraitStudio: image("", ""),
} satisfies Record<string, MediaAsset>;
