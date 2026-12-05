/**
 * @file FinalProduct.tsx
 * @description Work case-study template — “Section 8 - Final Product” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { Media } from "@/components/media/Media";
import { toImage } from "@/content/site";
import { type WorkProps, projectLink, purposeText, titleHalves } from "../data";

/**
 * Work case-study template — “Section 8 - Final Product” section (all breakpoints).
 *
 * Faithful port of the original markup for every breakpoint (`ssr-variant`
 * wrappers are shown / hidden by `src/styles/framer/breakpoints.css`).
 * Class names are stable hashes styled by the global and per-route
 * stylesheets; `data-fx*` attributes are read by the effects runtime.
 *
 * @returns {React.JSX.Element} The rendered markup.
 * @example
 * <FinalProduct />
 */
export function FinalProduct({ project }: WorkProps): React.JSX.Element {
  return (
    <section className="framer-913fcd" data-framer-name="Section 8 - Final Product">
      <div className="framer-rl6b6q-container" data-framer-name="Hero Image" style={{"willChange":"transform","opacity":"1","transform":"scale(1.4)"}} data-fx="framer-rl6b6q-container">
        <Media
          autoPlay={true}
          backgroundColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
          captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"24px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
          captionMaxWidth={250}
          controls={false}
          disableHover={false}
          hoverSettings={{"cursorDelay":true,"effect":"none"}}
          imageFilters={{"brightness":100,"grayscale":0}}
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
      <div className="ssr-variant hidden-10d7mb8">
        <div className="framer-1kui72r" data-framer-name="Headline" style={{"willChange":"transform","opacity":"1","transform":"translateY(280px)"}} data-fx="framer-1kui72r">
          <div className="framer-16up48v" data-framer-name="Headline">
            <div className="framer-7sih52" data-framer-name="Title Split 1">
              <div className="framer-tfd6av" data-framer-name="Title Split 1" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <p className="framer-text framer-styles-preset-k022db" data-styles-preset="eTTlThjV1" dir="auto" style={{"--framer-text-alignment":"start","--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                  {titleHalves(project.title)[0]}
                </p>
              </div>
            </div>
            <div className="framer-1pdz5dp" data-framer-name="Title Split 2">
              <div className="framer-f384ms" data-framer-name="Title Split 2" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <p className="framer-text framer-styles-preset-k022db" data-styles-preset="eTTlThjV1" dir="auto" style={{"--framer-text-alignment":"start","--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                  {titleHalves(project.title)[1]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="ssr-variant hidden-1yhvz1a hidden-oabn1r">
        <div className="framer-1kui72r" data-framer-name="Headline" style={{"opacity":"1","transform":"none"}} data-fx="framer-1kui72r">
          <div className="framer-16up48v" data-framer-name="Headline">
            <div className="framer-7sih52" data-framer-name="Title Split 1">
              <div className="framer-tfd6av" data-framer-name="Title Split 1" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <h2 className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" dir="auto" style={{"--framer-text-alignment":"start","--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                  {titleHalves(project.title)[0]}
                </h2>
              </div>
            </div>
            <div className="framer-1pdz5dp" data-framer-name="Title Split 2">
              <div className="framer-f384ms" data-framer-name="Title Split 2" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <h2 className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" dir="auto" style={{"--framer-text-alignment":"start","--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                  {titleHalves(project.title)[1]}
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="framer-1gpxcg0" data-framer-name="Top">
        <div className="framer-yr0uo5" data-framer-name="Label" />
        <div className="framer-1hj2nzv" data-framer-name="Content">
          <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
            <div className="framer-1ngrfww" data-framer-appear-id="1ngrfww" data-framer-name="Inspiration Caption" data-framer-component-type="RichTextContainer" style={{"opacity":"1","transform":"translateY(130px)"}}>
              <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                {purposeText(project)}
              </h4>
            </div>
          </div>
          <div className="ssr-variant hidden-1yhvz1a hidden-10d7mb8">
            <div className="framer-1ngrfww" data-framer-appear-id="1ngrfww" data-framer-name="Inspiration Caption" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                {purposeText(project)}
              </h4>
            </div>
          </div>
          <div className="ssr-variant hidden-1yhvz1a hidden-oabn1r">
            <div className="framer-1ngrfww" data-framer-appear-id="1ngrfww" data-framer-name="Inspiration Caption" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <h4 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                {purposeText(project)}
              </h4>
            </div>
          </div>
          <div className="framer-4s0oq2-container">
            <div className="ssr-variant hidden-10d7mb8">
              <a className="framer-IJspn framer-CrwLe framer-n1c9wr framer-v-n1c9wr framer-1j765a0" data-framer-name="Desktop" href={projectLink(project) ?? "#"} style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} data-fx-hover-variant="framer-IJspn">
                <div className="framer-103vqv9" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-noWpO2QmK-U2ThXrhzY)","--framer-paragraph-spacing":"0px","--variable-reference-noWpO2QmK-U2ThXrhzY":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))","opacity":"0","transform":"none"}}>
                  <p className="framer-text framer-styles-preset-86r5ot" data-styles-preset="vzUAlD8PO" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-noWpO2QmK-U2ThXrhzY))"}}>
                    Live Project
                  </p>
                </div>
                <div className="framer-11q2i0e" data-framer-name="Button Text 1" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-noWpO2QmK-U2ThXrhzY)","--framer-paragraph-spacing":"0px","--variable-reference-noWpO2QmK-U2ThXrhzY":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))","transform":"translateY(-50%)"}}>
                  <p className="framer-text framer-styles-preset-86r5ot" data-styles-preset="vzUAlD8PO" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-noWpO2QmK-U2ThXrhzY))"}}>
                    Live Project
                  </p>
                </div>
                <div className="framer-61emlz" data-framer-name="Button Text 2" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-noWpO2QmK-U2ThXrhzY)","--framer-paragraph-spacing":"0px","--variable-reference-noWpO2QmK-U2ThXrhzY":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))","transform":"translateY(-50%)"}}>
                  <p className="framer-text framer-styles-preset-86r5ot" data-styles-preset="vzUAlD8PO" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-noWpO2QmK-U2ThXrhzY))"}}>
                    Live Project
                  </p>
                </div>
                <div className="framer-2t0w3h" data-framer-name="Icons">
                  <div data-framer-name="Triangle 1" className="framer-bFwlH framer-2cbjmy" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))"}} />
                  <div data-framer-name="Triangle 2" className="framer-bFwlH framer-bus47g" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))"}} />
                  <div data-framer-name="Triangle 3" className="framer-bFwlH framer-9zh657" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))"}} />
                </div>
              </a>
            </div>
            <div className="ssr-variant hidden-1yhvz1a hidden-oabn1r">
              <a className="framer-IJspn framer-CrwLe framer-n1c9wr framer-v-17ocl68 framer-1j765a0" data-framer-name="Phone" href={projectLink(project) ?? "#"} style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} data-fx-hover-variant="framer-IJspn">
                <div className="framer-103vqv9" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-noWpO2QmK-U2ThXrhzY)","--framer-paragraph-spacing":"0px","--variable-reference-noWpO2QmK-U2ThXrhzY":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))","opacity":"0","transform":"none"}}>
                  <p className="framer-text framer-styles-preset-86r5ot" data-styles-preset="vzUAlD8PO" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-noWpO2QmK-U2ThXrhzY))"}}>
                    Live Project
                  </p>
                </div>
                <div className="framer-11q2i0e" data-framer-name="Button Text 1" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-noWpO2QmK-U2ThXrhzY)","--framer-paragraph-spacing":"0px","--variable-reference-noWpO2QmK-U2ThXrhzY":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))","transform":"translateY(-50%)"}}>
                  <p className="framer-text framer-styles-preset-86r5ot" data-styles-preset="vzUAlD8PO" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-noWpO2QmK-U2ThXrhzY))"}}>
                    Live Project
                  </p>
                </div>
                <div className="framer-61emlz" data-framer-name="Button Text 2" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-noWpO2QmK-U2ThXrhzY)","--framer-paragraph-spacing":"0px","--variable-reference-noWpO2QmK-U2ThXrhzY":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))","transform":"translateY(-50%)"}}>
                  <p className="framer-text framer-styles-preset-86r5ot" data-styles-preset="vzUAlD8PO" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-noWpO2QmK-U2ThXrhzY))"}}>
                    Live Project
                  </p>
                </div>
                <div className="framer-2t0w3h" data-framer-name="Icons">
                  <div data-framer-name="Triangle 1" className="framer-bFwlH framer-2cbjmy" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))"}} />
                  <div data-framer-name="Triangle 2" className="framer-bFwlH framer-bus47g" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))"}} />
                  <div data-framer-name="Triangle 3" className="framer-bFwlH framer-9zh657" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))"}} />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
