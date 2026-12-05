/**
 * @file WorkList.tsx
 * @description Work index — “List” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import Link from "next/link";
import { Media } from "@/components/media/Media";
import { Words } from "@/components/framer/Words";
import type { Project } from "@/content/contracts";
import { projectImage, projectYears } from "@/content/site";

/**
 * Work index — “List” section (all breakpoints).
 *
 * Faithful port of the original markup for every breakpoint (`ssr-variant`
 * wrappers are shown / hidden by `src/styles/framer/breakpoints.css`).
 * Class names are stable hashes styled by the global and per-route
 * stylesheets; `data-fx*` attributes are read by the effects runtime.
 *
 * One row per published project (newest first), each linking to its case
 * study. Renders nothing while the CMS has no projects.
 *
 * @param props.projects - Published projects, in display order.
 * @returns {React.JSX.Element} The rendered markup.
 * @example
 * <WorkList projects={projects} />
 */
export function WorkList({ projects }: { projects: Project[] }): React.JSX.Element {
  return (
    <>
      {projects.map((p) => (
        <WorkCard key={p.slug} p={p} />
      ))}
    </>
  );
}

/**
 * One project row of the work index, for every breakpoint (the three
 * `ssr-variant` wrappers), filled from the CMS.
 *
 * @param props.p - The project shown.
 * @returns The row markup.
 */
function WorkCard({ p }: { p: Project }): React.JSX.Element {
  return (
    <>
        <div className="ssr-variant hidden-1bo8khc hidden-hm6o2c">
          <Link className="framer-1ddrdkc framer-1yf2d0" data-framer-name="Content (CMS)" href={`/work/${p.slug}`} data-fx="framer-1ddrdkc" prefetch>
            <div className="framer-10xcbxt-container">
              <div className="framer-Nq9qI framer-SjGrE framer-G6qzp framer-pFnP9 framer-e68eR framer-4o36um framer-v-4o36um" data-framer-name="Desktop" style={{"height":"100%","width":"100%"}}>
                <div className="framer-1stbap5" data-framer-name="Left">
                  <div className="framer-19uwqwr" data-framer-name="Lines">
                    <div data-framer-background-image-wrapper="true" style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0","backgroundImage":"url(/patterns/line-horizontal-graphite.svg)","backgroundRepeat":"repeat","backgroundPosition":"left top","border":"0","backgroundSize":"11px auto"}} />
                  </div>
                  <div className="framer-3a127f" data-framer-name="Container">
                    <div className="framer-ikdk1j" data-framer-name="Headline">
                      <div className="framer-ybrcic" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110)))"}}>
                          (Project)
                        </p>
                      </div>
                      <div className="framer-1atija7" data-framer-name="Project Name" data-framer-component-type="RichTextContainer" style={{"--extracted-1of0zx5":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-1atija7">
                        <h2 className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--extracted-1of0zx5, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                          <Words text={p.title} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                        </h2>
                      </div>
                      <div className="framer-1h57j2v" data-framer-name="Subtitle">
                        <div className="framer-fvuwwb" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-fvuwwb">
                          <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                            <Words text={p.summary} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="framer-1i15lyn" data-framer-name="Project Info">
                      <div className="framer-1dalfr8-container">
                        <div className="framer-6Hiio framer-1t1igws framer-v-1t1igws" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":true}"}>
                          <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} />
                        </div>
                      </div>
                      <div className="framer-18mc2bc" data-framer-name="Container">
                        <div className="framer-g1olle" data-framer-name="Type Of Work" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-g1olle">
                          <p className="framer-text framer-styles-preset-v1zc9k" data-styles-preset="bJtpQ5zjx">
                            <span className="framer-text" style={{"--framer-text-color":"var(--extracted-1w3ko1f, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                              <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                                {p.category}
                              </span>
                              {" "}
                              <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                                project
                              </span>
                            </span>
                          </p>
                        </div>
                        <div className="framer-psdq46" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-psdq46">
                          <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74)))"}}>
                            <time dateTime={projectYears(p)[1]}>
                              {p.year}
                            </time>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="framer-6or9eg" data-framer-name="Right" style={{"backgroundColor":"rgba(0, 0, 0, 0)"}}>
                  <div className="framer-14mpck0-container" data-framer-name="Hero Image" style={{"willChange":"transform","opacity":"1","transform":"scale(1.3)"}} data-fx="framer-14mpck0-container">
                    <Media
                      autoPlay={true}
                      backgroundColor="var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"
                      captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"20px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                      captionMaxWidth={300}
                      controls={false}
                      disableHover={false}
                      hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
                      imageFilters={{"brightness":100,"grayscale":0}}
                      loop={true}
                      muted={true}
                      objectFit="cover"
                      overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
                      playInCanvas={false}
                      radius={0}
                      reveal={{"direction":"split-v","enable":true,"replay":false,"start":"center","trigger":"inView"}}
                      startTime={0}
                      subtitle="Purpose"
                      subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                      subtitleMaxWidth={250}
                      textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                      transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                      variantId="default"
                      videoSourceType="upload"
                      videoUrl=""
                      mediaType="image"
                      image={projectImage(p)}
                      caption={p.purpose || p.summary}
                    />
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>
        <div className="ssr-variant hidden-hm6o2c hidden-1gqnpdj">
          <Link className="framer-1ddrdkc framer-1yf2d0" data-framer-name="Content (CMS)" href={`/work/${p.slug}`} data-fx="framer-1ddrdkc" prefetch>
            <div className="framer-10xcbxt-container">
              <div className="framer-Nq9qI framer-SjGrE framer-G6qzp framer-pFnP9 framer-e68eR framer-4o36um framer-v-1dawarm" data-framer-name="Phone" style={{"height":"100%","width":"100%"}}>
                <div className="framer-1stbap5" data-framer-name="Left">
                  <div className="framer-3a127f" data-framer-name="Container">
                    <div className="framer-ikdk1j" data-framer-name="Headline">
                      <div className="framer-ybrcic" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255)))"}}>
                          (Project)
                        </p>
                      </div>
                      <div className="framer-1atija7" data-framer-name="Project Name" data-framer-component-type="RichTextContainer" style={{"--extracted-1of0zx5":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-1atija7">
                        <h2 className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--extracted-1of0zx5, var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255)))"}}>
                          <Words text={p.title} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                        </h2>
                      </div>
                      <div className="framer-1h57j2v" data-framer-name="Subtitle">
                        <div className="framer-fvuwwb" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-fvuwwb">
                          <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255)))"}}>
                            <Words text={p.summary} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="framer-1i15lyn" data-framer-name="Project Info">
                      <div className="framer-1dalfr8-container">
                        <div className="framer-6Hiio framer-1t1igws framer-v-1t1igws" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":true}"}>
                          <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}} />
                        </div>
                      </div>
                      <div className="framer-18mc2bc" data-framer-name="Container">
                        <div className="framer-g1olle" data-framer-name="Type Of Work" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","--framer-paragraph-spacing":"0px","--extracted-3sq8v0":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--extracted-c9yw3e":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}} data-fx="framer-g1olle">
                          <p className="framer-text framer-styles-preset-v1zc9k" data-styles-preset="bJtpQ5zjx">
                            <span className="framer-text" style={{"--framer-text-color":"var(--extracted-1w3ko1f, var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255)))"}}>
                              <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                                {p.category}
                              </span>
                              {" "}
                              <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                                project
                              </span>
                            </span>
                          </p>
                        </div>
                        <div className="framer-psdq46" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-psdq46">
                          <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255)))"}}>
                            <time dateTime={projectYears(p)[1]}>
                              {p.year}
                            </time>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="framer-6or9eg" data-framer-name="Right" style={{"backgroundColor":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  <div className="framer-14mpck0-container" data-framer-name="Hero Image" style={{"willChange":"transform","opacity":"0.7","transform":"scale(1.3)"}} data-fx="framer-14mpck0-container">
                    <Media
                      autoPlay={true}
                      backgroundColor="var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"
                      captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"20px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                      captionMaxWidth={300}
                      controls={false}
                      disableHover={false}
                      hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
                      imageFilters={{"brightness":100,"grayscale":0}}
                      loop={true}
                      muted={true}
                      objectFit="cover"
                      overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
                      playInCanvas={false}
                      radius={0}
                      reveal={{"direction":"split-v","enable":true,"replay":false,"start":"center","trigger":"inView"}}
                      startTime={0}
                      subtitle="Purpose"
                      subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                      subtitleMaxWidth={250}
                      textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                      transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                      variantId="default"
                      videoSourceType="upload"
                      videoUrl=""
                      mediaType="image"
                      image={projectImage(p)}
                      caption={p.purpose || p.summary}
                    />
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>
        <div className="ssr-variant hidden-1bo8khc hidden-1gqnpdj">
          <Link className="framer-1ddrdkc framer-1yf2d0" data-framer-name="Content (CMS)" href={`/work/${p.slug}`} data-fx="framer-1ddrdkc" prefetch>
            <div className="framer-10xcbxt-container">
              <div className="framer-Nq9qI framer-SjGrE framer-G6qzp framer-pFnP9 framer-e68eR framer-4o36um framer-v-neoxop" data-framer-name="Tablet" style={{"height":"100%","width":"100%"}}>
                <div className="framer-1stbap5" data-framer-name="Left">
                  <div className="framer-19uwqwr" data-framer-name="Lines">
                    <div data-framer-background-image-wrapper="true" style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0","backgroundImage":"url(/patterns/line-horizontal-graphite.svg)","backgroundRepeat":"repeat","backgroundPosition":"left top","border":"0","backgroundSize":"11px auto"}} />
                  </div>
                  <div className="framer-3a127f" data-framer-name="Container">
                    <div className="framer-ikdk1j" data-framer-name="Headline">
                      <div className="framer-ybrcic" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110)))"}}>
                          (Project)
                        </p>
                      </div>
                      <div className="framer-1atija7" data-framer-name="Project Name" data-framer-component-type="RichTextContainer" style={{"--extracted-1of0zx5":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-1atija7">
                        <h2 className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--extracted-1of0zx5, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                          <Words text={p.title} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                        </h2>
                      </div>
                      <div className="framer-1h57j2v" data-framer-name="Subtitle">
                        <div className="framer-fvuwwb" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-fvuwwb">
                          <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                            <Words text={p.summary} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="framer-1i15lyn" data-framer-name="Project Info">
                      <div className="framer-1dalfr8-container">
                        <div className="framer-6Hiio framer-1t1igws framer-v-1t1igws" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":true}"}>
                          <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} />
                        </div>
                      </div>
                      <div className="framer-18mc2bc" data-framer-name="Container">
                        <div className="framer-g1olle" data-framer-name="Type Of Work" data-framer-component-type="RichTextContainer" style={{"--extracted-1w3ko1f":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-g1olle">
                          <p className="framer-text framer-styles-preset-v1zc9k" data-styles-preset="bJtpQ5zjx">
                            <span className="framer-text" style={{"--framer-text-color":"var(--extracted-1w3ko1f, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                              <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                                {p.category}
                              </span>
                              {" "}
                              <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                                project
                              </span>
                            </span>
                          </p>
                        </div>
                        <div className="framer-psdq46" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-psdq46">
                          <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74)))"}}>
                            <time dateTime={projectYears(p)[1]}>
                              {p.year}
                            </time>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="framer-6or9eg" data-framer-name="Right" style={{"backgroundColor":"rgba(0, 0, 0, 0)"}}>
                  <div className="framer-14mpck0-container" data-framer-name="Hero Image" style={{"willChange":"transform","opacity":"1","transform":"scale(1.3)"}} data-fx="framer-14mpck0-container">
                    <Media
                      autoPlay={true}
                      backgroundColor="var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"
                      captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"20px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                      captionMaxWidth={300}
                      controls={false}
                      disableHover={false}
                      hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
                      imageFilters={{"brightness":100,"grayscale":0}}
                      loop={true}
                      muted={true}
                      objectFit="cover"
                      overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
                      playInCanvas={false}
                      radius={0}
                      reveal={{"direction":"split-v","enable":true,"replay":false,"start":"center","trigger":"inView"}}
                      startTime={0}
                      subtitle="Purpose"
                      subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                      subtitleMaxWidth={250}
                      textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                      transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                      variantId="default"
                      videoSourceType="upload"
                      videoUrl=""
                      mediaType="image"
                      image={projectImage(p)}
                      caption={p.purpose || p.summary}
                    />
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>
    </>
  );
}
