/**
 * @file Hero.tsx
 * @description Work case-study template — “Section 1 - Hero” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { Media } from "@/components/media/Media";
import { Words } from "@/components/framer/Words";
import { toImage } from "@/content/site";
import { type WorkProps, purposeText, titleHalves } from "../data";

/**
 * Work case-study template — “Section 1 - Hero” section (all breakpoints).
 *
 * Faithful port of the original markup for every breakpoint (`ssr-variant`
 * wrappers are shown / hidden by `src/styles/framer/breakpoints.css`).
 * Class names are stable hashes styled by the global and per-route
 * stylesheets; `data-fx*` attributes are read by the effects runtime.
 *
 * @returns {React.JSX.Element} The rendered markup.
 * @example
 * <Hero />
 */
export function Hero({ project }: WorkProps): React.JSX.Element {
  return (
    <section className="framer-hiusi8" data-framer-name="Section 1 - Hero">
      <div className="framer-17xor86" data-framer-name="SEO H1 (hidden)" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
        <h1 className="framer-text framer-styles-preset-15p5pto" data-styles-preset="PA4H2TVwk" dir="auto">
          {project.title}
        </h1>
      </div>
      <div className="framer-167xtl7-container" data-framer-name="Hero Image" style={{"willChange":"transform","opacity":"1","transform":"scale(1.4)"}} data-fx="framer-167xtl7-container">
        <Media
          autoPlay={true}
          backgroundColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
          captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"24px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
          captionMaxWidth={250}
          controls={false}
          disableHover={false}
          hoverSettings={{"cursorDelay":true,"effect":"none"}}
          imageFilters={{"brightness":80,"grayscale":0}}
          loop={true}
          muted={true}
          objectFit="cover"
          overlay={{"blendMode":"normal","blur":0,"color":"rgba(0, 0, 0, 0)"}}
          playInCanvas={false}
          radius={0}
          reveal={{"direction":"split-v","enable":true,"replay":false,"start":"top","trigger":"inView"}}
          startTime={0}
          subtitle=""
          subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
          subtitleMaxWidth={250}
          textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
          transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
          variantId="default"
          videoSourceType="upload"
          videoUrl=""
          mediaType="image"
          image={toImage(project.cover, project.title)}
        />
      </div>
      <div className="framer-13wqupo" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
        <p className="framer-text framer-styles-preset-k022db" data-styles-preset="eTTlThjV1" dir="auto" style={{"--framer-text-alignment":"start","--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
          <time dateTime={project.year}>
            {project.year}
          </time>
        </p>
      </div>
      <div className="framer-6s1t78" data-framer-name="Top" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-6s1t78">
        <div className="framer-4d3isf hidden-10d7mb8" data-framer-name="spacer" />
        <div className="framer-1h5ixtw" data-framer-name="Top">
          <div className="framer-1w9iarr" data-framer-appear-id="1w9iarr" style={{"opacity":"1","transform":"translateX(-90px)"}}>
            <div className="framer-1dyd7wg" data-framer-name="Index" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}}>
                INDX
              </p>
            </div>
            <div className="framer-lfmdup" />
          </div>
          <div className="framer-1t2jsh7" data-framer-name="Concept Title" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1t2jsh7">
            <p className="framer-text framer-styles-preset-v1zc9k" data-styles-preset="bJtpQ5zjx" style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
              <Words text={project.summary} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(100px) translateY(0px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
            </p>
          </div>
        </div>
        <div className="framer-1hdczzo hidden-10d7mb8" data-framer-name="spacer" />
        <div className="framer-8htgsb" />
      </div>
      <div className="framer-1n5oyta" data-framer-name="Headline">
        <div className="framer-c8g113 hidden-oabn1r hidden-10d7mb8" data-framer-name="spacer" />
        <div className="framer-1ou64r2" data-framer-name="Headline">
          <div className="framer-1r2d0xi" data-framer-name="Title Split 1">
            <div className="framer-kub98s" data-framer-appear-id="kub98s" data-framer-name="Title Split 1" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"1","transform":"translateX(-1200px)"}} data-fx="framer-kub98s">
              <p className="framer-text framer-styles-preset-k022db" data-styles-preset="eTTlThjV1" dir="auto" style={{"--framer-text-alignment":"start","--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                {titleHalves(project.title)[0]}
              </p>
            </div>
          </div>
          <div className="framer-6s3mte" data-framer-name="Title Split 2">
            <div className="framer-10y80sl" data-framer-appear-id="10y80sl" data-framer-name="Title Split 2" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"1","transform":"translateX(1200px)"}} data-fx="framer-10y80sl">
              <p className="framer-text framer-styles-preset-k022db" data-styles-preset="eTTlThjV1" dir="auto" style={{"--framer-text-alignment":"start","--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}}>
                {titleHalves(project.title)[1]}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="framer-ccu7x1" data-framer-name="Bottom" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-ccu7x1">
        <div className="framer-1jbuxt6" data-framer-name="Label">
          <div className="framer-9i8gv3" data-framer-appear-id="9i8gv3" data-framer-name="Inspiration " data-framer-component-type="RichTextContainer" style={{"opacity":"1","transform":"translateY(-20px)"}}>
            <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
              {"Purpose"}
            </p>
          </div>
        </div>
        <div className="framer-2dszvf" data-framer-name="Content">
          <div className="framer-1rwkwan" data-framer-appear-id="1rwkwan" data-framer-name="Inspiration Caption" data-framer-component-type="RichTextContainer" style={{"opacity":"1","transform":"translateY(200px)"}}>
            <h5 className="framer-text framer-styles-preset-86r5ot" data-styles-preset="vzUAlD8PO" style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
              {purposeText(project)}
            </h5>
          </div>
        </div>
        <div className="framer-1y53wp3" data-framer-appear-id="1y53wp3" data-framer-name="Released" data-framer-component-type="RichTextContainer" style={{"opacity":"1","transform":"translateY(-20px)"}}>
          <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
            Released
          </p>
        </div>
      </div>
    </section>
  );
}
