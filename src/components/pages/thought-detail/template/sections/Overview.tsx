/**
 * @file Overview.tsx
 * @description Thought article template — “Section 2 - Overview” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { Media } from "@/components/media/Media";
import { articleImage } from "@/content/site";
import type { ThoughtProps } from "../data";

/**
 * Thought article template — “Section 2 - Overview” section (all breakpoints).
 *
 * Faithful port of the original markup for every breakpoint (`ssr-variant`
 * wrappers are shown / hidden by `src/styles/framer/breakpoints.css`).
 * Class names are stable hashes styled by the global and per-route
 * stylesheets; `data-fx*` attributes are read by the effects runtime.
 *
 * @returns {React.JSX.Element} The rendered markup.
 * @example
 * <Overview />
 */
export function Overview({ article }: ThoughtProps): React.JSX.Element {
  return (
    <div className="framer-1kd0we9" data-framer-name="Section 2 - Overview">
      <div className="framer-143rf36-container" data-framer-name="Main Image" style={{"willChange":"transform","opacity":"1","transform":"scale(1.4)"}} data-fx="framer-143rf36-container">
        <Media
          autoPlay={true}
          backgroundColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
          captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"24px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
          captionMaxWidth={250}
          controls={false}
          disableHover={true}
          hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
          imageFilters={{"brightness":100,"grayscale":0}}
          loop={true}
          mediaType="image"
          muted={true}
          objectFit="cover"
          overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
          playInCanvas={true}
          radius={0}
          reveal={{"direction":"split-v","enable":true,"replay":false,"start":"top","trigger":"inView"}}
          startTime={0}
          subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
          subtitleMaxWidth={250}
          textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
          transition={{"delay":0,"duration":1.6,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
          variantId="default"
          videoSourceType="upload"
          videoUrl=""
          image={articleImage(article)}
          caption={article.title}
          subtitle={article.author.name}
        />
      </div>
      <div className="ssr-variant hidden-1wiy2vc hidden-ziyve2">
        <div className="framer-1f9r00p" data-framer-name="Overview" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"0","transform":"translateY(75px)"}} data-fx="framer-1f9r00p">
          <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA">
            <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
              {"Open your phone and everything competes for urgency. Notifications pulse. Content scrolls endlessly. News cycles reset every hour. Speed has quietly become our baseline condition.\n\nWhich makes slowness… revolutionary.\n\nAcross contemporary art, motion work, performance, photography, and installation design, creators are deliberately embracing pacing that resists modern tempo. Moments stretch. Sequences linger. Time becomes material.\n\nThis isn’t sentimental longing for the past. It’s a conscious cultural intervention."}
            </span>
          </h4>
        </div>
      </div>
      <div className="ssr-variant hidden-1guz46k">
        <div className="framer-1f9r00p" data-framer-name="Overview" data-framer-component-type="RichTextContainer" style={{"opacity":"1","transform":"none"}} data-fx="framer-1f9r00p">
          <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA">
            <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
              {"Open your phone and everything competes for urgency. Notifications pulse. Content scrolls endlessly. News cycles reset every hour. Speed has quietly become our baseline condition.\n\nWhich makes slowness… revolutionary.\n\nAcross contemporary art, motion work, performance, photography, and installation design, creators are deliberately embracing pacing that resists modern tempo. Moments stretch. Sequences linger. Time becomes material.\n\nThis isn’t sentimental longing for the past. It’s a conscious cultural intervention."}
            </span>
          </h4>
        </div>
      </div>
    </div>
  );
}
