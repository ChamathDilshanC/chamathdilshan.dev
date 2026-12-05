/**
 * @file MoreThoughts.tsx
 * @description Thought article template — “Section 5 - More Thoughts” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import Link from "next/link";
import { Media } from "@/components/media/Media";
import { Words } from "@/components/framer/Words";
import { articleImage } from "@/content/site";
import { formatArticleDate, readingLabel } from "@/content/posts";
import type { Article } from "@/content/contracts";
import type { ThoughtProps } from "../data";

/**
 * Thought article template — “Section 5 - More Thoughts” section (all breakpoints).
 *
 * Faithful port of the original markup for every breakpoint (`ssr-variant`
 * wrappers are shown / hidden by `src/styles/framer/breakpoints.css`).
 * Class names are stable hashes styled by the global and per-route
 * stylesheets; `data-fx*` attributes are read by the effects runtime.
 *
 * @returns {React.JSX.Element} The rendered markup.
 * @example
 * <MoreThoughts />
 */
export function MoreThoughts({ more }: ThoughtProps): React.JSX.Element {
  return (
    <section className="framer-coea6e" data-framer-name="Section 5 - More Thoughts">
      <section className="framer-opzm60" data-framer-name="Banner">
        <div className="framer-ri67bh" data-framer-name="Headline">
          <div className="ssr-variant hidden-1wiy2vc hidden-ziyve2">
            <svg className="framer-7yq13t" data-framer-name="Large Text" data-framer-component-type="RichTextContainer" viewBox="0 0 1620 200" style={{"willChange":"transform","opacity":"0","transform":"translateY(-139px)"}} data-fx="framer-7yq13t">
              <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
                <p dir="auto" style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"200px","--framer-font-weight":"700","--framer-letter-spacing":"-0.07em","--framer-line-height":"100%","--framer-text-alignment":"center","--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))","--framer-text-transform":"uppercase"}} className="framer-text">
                  MORE THOUGHTS
                </p>
              </foreignObject>
            </svg>
          </div>
          <div className="ssr-variant hidden-1guz46k">
            <svg className="framer-7yq13t" data-framer-name="Large Text" data-framer-component-type="RichTextContainer" viewBox="0 0 1620 200" style={{"opacity":"1","transform":"none"}} data-fx="framer-7yq13t">
              <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
                <p dir="auto" style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"200px","--framer-font-weight":"700","--framer-letter-spacing":"-0.07em","--framer-line-height":"100%","--framer-text-alignment":"center","--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))","--framer-text-transform":"uppercase"}} className="framer-text">
                  MORE THOUGHTS
                </p>
              </foreignObject>
            </svg>
          </div>
        </div>
        <div className="framer-9fi83q" data-framer-name="Lines">
          <div data-framer-background-image-wrapper="true" style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0","backgroundImage":"url(/patterns/line-vertical-black.svg)","backgroundRepeat":"repeat","backgroundPosition":"left top","border":"0","backgroundSize":"11px auto"}} />
        </div>
      </section>
      {more.slice(0, 4).map((a) => (
        <MoreThoughtCard key={a.slug} a={a} />
      ))}
    </section>
  );
}

/**
 * One card of the list, filled from the CMS (repeated for every item).
 *
 * @param props.a - The item shown.
 * @returns The card markup.
 */
function MoreThoughtCard({ a }: { a: Article }): React.JSX.Element {
  return (
    <Link className="framer-1h80wop framer-1506jkv" data-framer-name="Content (CMS)" href={`/thoughts/${a.slug}`} prefetch>
      <div className="framer-10tfqa0-container">
        <div className="ssr-variant hidden-1wiy2vc hidden-ziyve2">
          <div className="framer-xiC12 framer-SjGrE framer-hxJ1T framer-XYXoI framer-1wm7xwd framer-v-1wm7xwd" data-framer-name="Desktop" style={{"backgroundColor":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","width":"100%"}} data-fx-hover-variant="framer-xiC12">
            <div className="framer-12ne08m" data-framer-name="Right">
              <div className="framer-15chhxt-container" data-framer-name="Main Image">
                <Media
                  autoPlay={false}
                  backgroundColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                  captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"20px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                  captionMaxWidth={300}
                  controls={false}
                  disableHover={true}
                  hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
                  imageFilters={{"brightness":100,"grayscale":0}}
                  loop={true}
                  mediaType="image"
                  muted={true}
                  objectFit="cover"
                  overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
                  playInCanvas={false}
                  radius={0}
                  reveal={{"direction":"split-v","enable":true,"replay":false,"start":"center","trigger":"inView"}}
                  startTime={0}
                  subtitle="Inspiration"
                  subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                  subtitleMaxWidth={250}
                  textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                  transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                  variantId="default"
                  videoSourceType="upload"
                  videoUrl=""
                  image={articleImage(a)}
                  caption={a.author.name}
                />
              </div>
            </div>
            <div className="framer-hq931i" data-framer-name="Container">
              <div className="framer-12uhfr6" data-framer-name="Headline">
                <div className="framer-2gzcpu" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-2gzcpu">
                  <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74)))"}}>
                    <time dateTime={a.publishedAt}>
                      {formatArticleDate(a.publishedAt, "month")}
                    </time>
                  </p>
                </div>
                <div className="framer-jxz24f" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"--extracted-1eung3n":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-jxz24f">
                  <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--extracted-1eung3n, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                    <Words text={a.title} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  </h4>
                </div>
                <div className="framer-3ekfr7" data-framer-name="Reading time">
                  <div className="framer-kzqt4f" data-framer-name="label" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-kzqt4f">
                    <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--extracted-r6o4lv, var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173)))"}}>
                      <Words text="Reading Time" style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                    </p>
                  </div>
                  <div className="framer-1nhs37i" data-framer-name="Reading time" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-1nhs37i">
                    <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                      <Words text={readingLabel(a.readingMinutes)} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                    </p>
                  </div>
                </div>
              </div>
              <div className="framer-1lt57lk" data-framer-name="Project Info">
                <div className="framer-oszzmm" data-framer-name="Container">
                  <div className="framer-7ub0ce" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--extracted-r6o4lv, var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173)))"}}>
                      Written by
                    </p>
                  </div>
                  <div className="framer-kkmh9g" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-alignment":"right","--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                      {a.author.name}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <svg className="framer-S1bqu framer-ege8i0" role="presentation" viewBox="0 0 16 16" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
              <path d="M 0 5.079 L 13.786 5.079 M 8.862 10.158 L 13.786 5.079 L 8.862 0" fill="transparent" height="10.157894736842103px" id="LX0SPG8P2" stroke="var(--3gcdfe, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))" strokeDasharray="27.934078216552734 27.934078216552734" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.73" transform="translate(1 3)" width="13.785714285714278px" strokeDashoffset="27.90614413833618" />
            </svg>
          </div>
        </div>
        <div className="ssr-variant hidden-1guz46k hidden-ziyve2">
          <div className="framer-xiC12 framer-SjGrE framer-hxJ1T framer-XYXoI framer-1wm7xwd framer-v-7ktlzg" data-framer-name="Phone" style={{"backgroundColor":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","width":"100%"}} data-fx-hover-variant="framer-xiC12">
            <div className="framer-12ne08m" data-framer-name="Right">
              <div className="framer-15chhxt-container" data-framer-name="Main Image">
                <Media
                  autoPlay={false}
                  backgroundColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                  captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"20px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                  captionMaxWidth={300}
                  controls={false}
                  disableHover={true}
                  hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
                  imageFilters={{"brightness":100,"grayscale":0}}
                  loop={true}
                  mediaType="image"
                  muted={true}
                  objectFit="cover"
                  overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
                  playInCanvas={false}
                  radius={0}
                  reveal={{"direction":"split-v","enable":true,"replay":false,"start":"center","trigger":"inView"}}
                  startTime={0}
                  subtitle="Inspiration"
                  subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                  subtitleMaxWidth={250}
                  textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                  transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                  variantId="default"
                  videoSourceType="upload"
                  videoUrl=""
                  image={articleImage(a)}
                  caption={a.author.name}
                />
              </div>
            </div>
            <div className="framer-hq931i" data-framer-name="Container">
              <div className="framer-12uhfr6" data-framer-name="Headline">
                <div className="framer-2gzcpu" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-2gzcpu">
                  <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74)))"}}>
                    <time dateTime={a.publishedAt}>
                      {formatArticleDate(a.publishedAt, "month")}
                    </time>
                  </p>
                </div>
                <div className="framer-jxz24f" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"--extracted-1eung3n":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-jxz24f">
                  <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--extracted-1eung3n, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                    <Words text={a.title} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  </h4>
                </div>
                <div className="framer-3ekfr7" data-framer-name="Reading time">
                  <div className="framer-kzqt4f" data-framer-name="label" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-kzqt4f">
                    <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--extracted-r6o4lv, var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173)))"}}>
                      <Words text="Reading Time" style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                    </p>
                  </div>
                  <div className="framer-1nhs37i" data-framer-name="Reading time" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-1nhs37i">
                    <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                      <Words text={readingLabel(a.readingMinutes)} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <svg className="framer-S1bqu framer-ege8i0" role="presentation" viewBox="0 0 16 16" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
              <path d="M 0 5.079 L 13.786 5.079 M 8.862 10.158 L 13.786 5.079 L 8.862 0" fill="transparent" height="10.157894736842103px" id="LX0SPG8P2" stroke="var(--3gcdfe, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))" strokeDasharray="27.934078216552734 27.934078216552734" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.73" transform="translate(1 3)" width="13.785714285714278px" strokeDashoffset="27.90614413833618" />
            </svg>
          </div>
        </div>
        <div className="ssr-variant hidden-1wiy2vc hidden-1guz46k">
          <div className="framer-xiC12 framer-SjGrE framer-hxJ1T framer-XYXoI framer-1wm7xwd framer-v-xkywix" data-framer-name="Tablet" style={{"backgroundColor":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","width":"100%"}} data-fx-hover-variant="framer-xiC12">
            <div className="framer-12ne08m" data-framer-name="Right">
              <div className="framer-15chhxt-container" data-framer-name="Main Image">
                <Media
                  autoPlay={false}
                  backgroundColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                  captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"20px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                  captionMaxWidth={300}
                  controls={false}
                  disableHover={true}
                  hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
                  imageFilters={{"brightness":100,"grayscale":0}}
                  loop={true}
                  mediaType="image"
                  muted={true}
                  objectFit="cover"
                  overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
                  playInCanvas={false}
                  radius={0}
                  reveal={{"direction":"split-v","enable":true,"replay":false,"start":"center","trigger":"inView"}}
                  startTime={0}
                  subtitle="Inspiration"
                  subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                  subtitleMaxWidth={250}
                  textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                  transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                  variantId="default"
                  videoSourceType="upload"
                  videoUrl=""
                  image={articleImage(a)}
                  caption={a.author.name}
                />
              </div>
            </div>
            <div className="framer-hq931i" data-framer-name="Container">
              <div className="framer-12uhfr6" data-framer-name="Headline">
                <div className="framer-2gzcpu" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-2gzcpu">
                  <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74)))"}}>
                    <time dateTime={a.publishedAt}>
                      {formatArticleDate(a.publishedAt, "month")}
                    </time>
                  </p>
                </div>
                <div className="framer-jxz24f" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"--extracted-1eung3n":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-jxz24f">
                  <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--extracted-1eung3n, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                    <Words text={a.title} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  </h4>
                </div>
                <div className="framer-3ekfr7" data-framer-name="Reading time">
                  <div className="framer-kzqt4f" data-framer-name="label" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-kzqt4f">
                    <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--extracted-r6o4lv, var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173)))"}}>
                      <Words text="Reading Time" style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                    </p>
                  </div>
                  <div className="framer-1nhs37i" data-framer-name="Reading time" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-1nhs37i">
                    <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                      <Words text={readingLabel(a.readingMinutes)} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <svg className="framer-S1bqu framer-ege8i0" role="presentation" viewBox="0 0 16 16" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
              <path d="M 0 5.079 L 13.786 5.079 M 8.862 10.158 L 13.786 5.079 L 8.862 0" fill="transparent" height="10.157894736842103px" id="LX0SPG8P2" stroke="var(--3gcdfe, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))" strokeDasharray="27.934078216552734 27.934078216552734" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.73" transform="translate(1 3)" width="13.785714285714278px" strokeDashoffset="27.90614413833618" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}
