/**
 * @file media.ts
 * @description Owned media used by the editorial fixtures. Cloudinary assets
 * are the owner's uploads from the live site. Nothing here ships from public/,
 * so the fallback shows only media whose rights are the owner's.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { MediaAsset } from "../contracts";

const CLOUDINARY = "https://res.cloudinary.com/vmfn84y1/image/upload";

const image = (src: string, alt: string): MediaAsset => ({ kind: "image", src, alt, poster: null });

export const media = {
  /** Studio portrait on a violet backdrop, 9:16. */
  portraitViolet: image(
    `${CLOUDINARY}/v1795496588/chamathdilshan.dev/sections/footer/vpqhe9c3r064as5b6isb.png`,
    "Portrait of Chamath Dilshan in a black sweater",
  ),
  /** Seated studio portrait on a red backdrop, 9:16. */
  portraitSeated: image(
    `${CLOUDINARY}/v1793960364/chamathdilshan.dev/sections/home-about/dokatov5czkb1jn3o0ac-20.png`,
    "Chamath Dilshan seated on a stool in a white tracksuit",
  ),
  /** Arms-crossed studio portrait on a red backdrop, 16:9. */
  portraitStanding: image(
    `${CLOUDINARY}/v1793902790/chamathdilshan.dev/shared/hcc5l3yfawhijzq2vbsc-15.png`,
    "Chamath Dilshan standing with arms crossed",
  ),
  /** Head-and-shoulders portrait in violet light, 16:9. */
  portraitWide: image(
    `${CLOUDINARY}/v1794835565/chamathdilshan.dev/sections/page-about/vtqcw9oqsane2a4fo3zg.png`,
    "Chamath Dilshan in violet light",
  ),
  /** Painted night sky over a child on a rock, 9:16. */
  painting: image(
    `${CLOUDINARY}/v1793896190/chamathdilshan.dev/sections/page-contact/oksuf3zafheeofzmqh0s-11.jpg`,
    "",
  ),
  /** Developer at a desk facing walls of code, 16:9. */
  deskCode: image(
    `${CLOUDINARY}/v1793962302/chamathdilshan.dev/sections/home-services/a8dtysouzvmzfj4jwzhi-23.jpg`,
    "A developer at a desk facing walls of code",
  ),
  /** Developer silhouette in a violet workspace, 16:9. */
  deskNight: image(`${CLOUDINARY}/v1793962285/chamathdilshan.dev/sections/home-services/bys0xezdohbolrvwqlwl-22.jpg`, ""),
  /** Glass server blocks in a cloud, 16:9. */
  cloudBlocks: image(
    `${CLOUDINARY}/v1793962316/chamathdilshan.dev/sections/home-services/vpf0sgklfmks9glxabzs-24.jpg`,
    "Glass server blocks floating in a cloud",
  ),
  /** Studio portrait on a violet backdrop, 9:16; the home principles panel crops it to 4:5. */
  portraitStudio: image(
    `${CLOUDINARY}/v1793960992/chamathdilshan.dev/sections/home-services/ys254nmblhqryfb7wbom-21.png`,
    "",
  ),
} satisfies Record<string, MediaAsset>;
