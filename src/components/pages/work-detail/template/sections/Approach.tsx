/**
 * @file Approach.tsx
 * @description Work case-study template — “Section 4 - Approach” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { Media } from "@/components/media/Media";
import { Words } from "@/components/framer/Words";
import { galleryImage } from "@/content/site";
import { type WorkProps, galleryCaption, sentences } from "../data";

/**
 * Work case-study template — “Section 4 - Approach” section (all breakpoints).
 *
 * Faithful port of the original markup for every breakpoint (`ssr-variant`
 * wrappers are shown / hidden by `src/styles/framer/breakpoints.css`).
 * Class names are stable hashes styled by the global and per-route
 * stylesheets; `data-fx*` attributes are read by the effects runtime.
 *
 * @returns {React.JSX.Element} The rendered markup.
 * @example
 * <Approach />
 */
export function Approach({ project }: WorkProps): React.JSX.Element {
  return (
    <section className="framer-dahnat" data-framer-name="Section 4 - Approach">
      <div className="framer-6l6a87" data-framer-name="Content">
        <div className="framer-1ngelp1" data-framer-name="Project Name">
          <div className="framer-1fymgkp">
            <div className="framer-1usxem8" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                (Approach)
              </p>
            </div>
            <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
              <div className="framer-8nptj8" data-framer-name="Approach Headline" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-8nptj8">
                <h3 className="framer-text framer-styles-preset-10mvyb6" data-styles-preset="qtEwElFg_" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  <Words text={sentences(project.approach)[0].toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </h3>
              </div>
            </div>
            <div className="ssr-variant hidden-1yhvz1a">
              <div className="framer-8nptj8" data-framer-name="Approach Headline" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-8nptj8">
                <h3 className="framer-text framer-styles-preset-10mvyb6" data-styles-preset="qtEwElFg_" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  {sentences(project.approach)[0].toUpperCase()}
                </h3>
              </div>
            </div>
            <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
              <div className="framer-ki7l3s" data-framer-name="Approach Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-ki7l3s">
                <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  <Words text={sentences(project.approach)[1]} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </p>
              </div>
            </div>
            <div className="ssr-variant hidden-1yhvz1a">
              <div className="framer-ki7l3s" data-framer-name="Approach Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-ki7l3s">
                <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  {sentences(project.approach)[1]}
                </p>
              </div>
            </div>
          </div>
          <div className="framer-6zqbat" data-border="true" data-framer-name="Approach Note">
            <div className="framer-qtZmh framer-mteonz" />
            <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
              <div className="framer-u17b1x" data-framer-name="Approach Note" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-u17b1x">
                <p className="framer-text framer-styles-preset-v1zc9k" data-styles-preset="bJtpQ5zjx" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                  <Words text={project.features[0] ?? ""} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </p>
              </div>
            </div>
            <div className="ssr-variant hidden-1yhvz1a">
              <div className="framer-u17b1x" data-framer-name="Approach Note" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-u17b1x">
                <p className="framer-text framer-styles-preset-v1zc9k" data-styles-preset="bJtpQ5zjx" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                  {project.features[0] ?? ""}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="framer-vft9co">
          <div className="framer-h6t4vn" data-framer-name="Thumbnail">
            <div className="framer-3panum" data-framer-name="Image 1">
              <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
                <div className="framer-1emsbgw-container" data-framer-name="Image 1" style={{"willChange":"transform","opacity":"1","transform":"scale(1.4)"}} data-fx="framer-1emsbgw-container">
                  <Media
                    autoPlay={true}
                    backgroundColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                    captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"32px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                    captionMaxWidth={250}
                    controls={false}
                    disableHover={false}
                    hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
                    imageFilters={{"brightness":100,"grayscale":0}}
                    loop={true}
                    mediaType="image"
                    muted={true}
                    objectFit="cover"
                    overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
                    playInCanvas={true}
                    radius={0}
                    reveal={{"direction":"split-v","enable":true,"replay":false,"start":"center","trigger":"inView"}}
                    startTime={0}
                    subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                    subtitleMaxWidth={250}
                    textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                    transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                    variantId="default"
                    videoSourceType="upload"
                    videoUrl=""
                    image={galleryImage(project, 0)}
                    caption={galleryCaption(project, 0)}
                    subtitle={project.title}
                  />
                </div>
              </div>
              <div className="ssr-variant hidden-1yhvz1a">
                <div className="framer-1emsbgw-container" data-framer-name="Image 1" style={{"opacity":"1","transform":"none"}} data-fx="framer-1emsbgw-container">
                  <Media
                    autoPlay={true}
                    backgroundColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                    captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"32px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                    captionMaxWidth={250}
                    controls={false}
                    disableHover={false}
                    hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
                    imageFilters={{"brightness":100,"grayscale":0}}
                    loop={true}
                    mediaType="image"
                    muted={true}
                    objectFit="cover"
                    overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
                    playInCanvas={true}
                    radius={0}
                    reveal={{"direction":"split-v","enable":true,"replay":false,"start":"center","trigger":"inView"}}
                    startTime={0}
                    subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                    subtitleMaxWidth={250}
                    textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                    transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                    variantId="default"
                    videoSourceType="upload"
                    videoUrl=""
                    image={galleryImage(project, 0)}
                    caption={galleryCaption(project, 0)}
                    subtitle={project.title}
                  />
                </div>
              </div>
            </div>
            <div className="framer-qmx8hy" data-framer-name="Thumbnail Caption">
              <div className="framer-8i4pq8-container">
                <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
                  <div className="framer-6Hiio framer-1t1igws framer-v-1t1igws" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":true}"}>
                    <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} />
                  </div>
                </div>
                <div className="ssr-variant hidden-1yhvz1a">
                  <div className="framer-6Hiio framer-1t1igws framer-v-1b21jq" data-framer-name="End" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":true}"}>
                    <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} />
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
                <div className="framer-kwh344" data-framer-name="Thumbnail Caption" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-kwh344">
                  <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                    <Words text={project.features[1] ?? ""} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  </p>
                </div>
              </div>
              <div className="ssr-variant hidden-1yhvz1a">
                <div className="framer-kwh344" data-framer-name="Thumbnail Caption" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-kwh344">
                  <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                    {project.features[1] ?? ""}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
