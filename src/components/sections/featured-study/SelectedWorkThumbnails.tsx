/**
 * @file SelectedWorkThumbnails.tsx
 * @description The three Selected work thumbnails, shared by every layout:
 *              each shows a chosen project's picture, title, summary and a
 *              link to its case study, or a placeholder picture alone.
 * @author ChamathDilshanC
 * @created 2026-12-05
 * @lastModified 2026-12-05
 */

import Link from "next/link";
import type { ReactNode } from "react";
import type { SelectedWorkItem } from "@/content/site";
import { optimizedImage } from "@/lib/media";

/** Per-spot markup of the original: container class, image id and intrinsic size. */
const SPOTS = [
  { container: "framer-wil4o4-container", name: undefined, id: "zFJEJGUiR-yl3kqx", width: 1200, height: 1600 },
  { container: "framer-10ma7mi-container", name: "Mini Thumbnail 2", id: "wcdj68aot-yl3kqx", width: 1600, height: 2400 },
  { container: "framer-gwldp-container", name: "Mini Thumbnail 3", id: "kD5F4sXUm-yl3kqx", width: 2400, height: 2400 },
] as const;

interface Props {
  /** The three spots, from `selectedWork()`. */
  items: SelectedWorkItem[];
  /**
   * Phones: list the projects one under another, picture beside the words,
   * because three text columns do not fit 390 px. Used only when a project
   * fills a spot, so the placeholder row keeps the original look.
   */
  stack?: boolean;
}

/**
 * The thumbnail row of the Selected work section (server-rendered).
 *
 * A spot filled by a project becomes a prefetched link to `/work/[slug]` and
 * shows the title, a summary clamped to a few lines, and "View project", in
 * the section's small 12 px caption type (styles in `runtime.css`). Each spot
 * keeps the original's `data-fx` appear effect and its starting styles.
 *
 * @param props - See {@link Props}.
 * @returns The thumbnails block.
 */
export function SelectedWorkThumbnails({ items, stack = false }: Props): React.JSX.Element {
  const hasProjects = items.some((item) => item.href);
  return (
    <div className={`framer-19o7aj9${hasProjects ? " selected-work" : ""}${hasProjects && stack ? " selected-work--stack" : ""}`} data-framer-name="Thumbnails">
      {SPOTS.map((spot, index) => {
        const item = items[index];
        const body: ReactNode = (
          <div className="framer-iLlmb framer-T1Fbv framer-1gh65sb framer-v-1gh65sb" data-framer-name="Variant 1" style={{"willChange":"transform","opacity":"0","transform":"translateY(110px)"}} data-fx="framer-1gh65sb">
            <div className="framer-yl3kqx" data-framer-name="Image" id={spot.id} style={{"filter":"grayscale(1)","WebkitFilter":"grayscale(1)"}}>
              <div style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0"}} data-framer-background-image-wrapper="true">
                {/* eslint-disable-next-line @next/next/no-img-element -- Cloudinary sizes it (optimizedImage), as in the original markup */}
                <img loading="lazy" decoding="async" width={spot.width} height={spot.height} src={optimizedImage(item?.image.src ?? "", 1600) || undefined} alt="" style={{"display":"block","width":"100%","height":"100%","borderRadius":"inherit","cornerShape":"inherit","objectPosition":"center","objectFit":"cover"}} />
              </div>
            </div>
            <div className="framer-c2o2az" data-framer-name="Caption" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}}>
              <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                {(item?.title ?? "").toUpperCase()}
              </p>
            </div>
            {item?.href ? (
              <div className="selected-work__meta">
                {item.summary ? <p className="selected-work__summary">{item.summary}</p> : null}
                <span className="selected-work__link">
                  View project <span aria-hidden="true">↗</span>
                </span>
              </div>
            ) : null}
          </div>
        );
        return item?.href ? (
          <Link key={spot.id} href={item.href} prefetch className={`${spot.container} selected-work__spot`} data-framer-name={spot.name} aria-label={`${item.title}: view project`}>
            {body}
          </Link>
        ) : (
          <div key={spot.id} className={spot.container} data-framer-name={spot.name}>
            {body}
          </div>
        );
      })}
    </div>
  );
}
