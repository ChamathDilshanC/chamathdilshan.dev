/**
 * @file MoreProjects.tsx
 * @description Work case-study template — “Section 10 - More Projects” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import Link from "next/link";
import { Media } from "@/components/media/Media";
import { Words } from "@/components/framer/Words";
import { projectImage } from "@/content/site";
import { type WorkProps } from "../data";
import type { Project } from "@/content/contracts";

/**
 * Work case-study template — “Section 10 - More Projects” section (all breakpoints).
 *
 * Faithful port of the original markup for every breakpoint (`ssr-variant`
 * wrappers are shown / hidden by `src/styles/framer/breakpoints.css`).
 * Class names are stable hashes styled by the global and per-route
 * stylesheets; `data-fx*` attributes are read by the effects runtime.
 *
 * @returns {React.JSX.Element} The rendered markup.
 * @example
 * <MoreProjects />
 */
export function MoreProjects({ more }: WorkProps): React.JSX.Element {
  return (
    <section className="framer-1h297lx" data-framer-name="Section 10 - More Projects">
      <div className="framer-686kwu" data-framer-name="Banner">
        <div className="framer-aadisk" data-framer-name="Headline">
          <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
            <svg className="framer-1gs0318" data-framer-name="Large Text" data-framer-component-type="RichTextContainer" viewBox="0 0 1538 200" style={{"willChange":"transform","opacity":"0","transform":"translateY(-139px)"}} data-fx="framer-1gs0318">
              <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
                <p dir="auto" style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"200px","--framer-font-weight":"700","--framer-letter-spacing":"-0.07em","--framer-line-height":"100%","--framer-text-alignment":"center","--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))","--framer-text-transform":"uppercase"}} className="framer-text">
                  MORE PROJECTS
                </p>
              </foreignObject>
            </svg>
          </div>
          <div className="ssr-variant hidden-1yhvz1a">
            <svg className="framer-1gs0318" data-framer-name="Large Text" data-framer-component-type="RichTextContainer" viewBox="0 0 1538 200" style={{"opacity":"1","transform":"none"}} data-fx="framer-1gs0318">
              <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
                <p dir="auto" style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"200px","--framer-font-weight":"700","--framer-letter-spacing":"-0.07em","--framer-line-height":"100%","--framer-text-alignment":"center","--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))","--framer-text-transform":"uppercase"}} className="framer-text">
                  MORE PROJECTS
                </p>
              </foreignObject>
            </svg>
          </div>
        </div>
        <div className="framer-1iqswp" data-framer-name="Lines">
          <div data-framer-background-image-wrapper="true" style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0","backgroundImage":"url(/patterns/line-vertical-black.svg)","backgroundRepeat":"repeat","backgroundPosition":"left top","border":"0","backgroundSize":"11px auto"}} />
        </div>
      </div>
      {more.slice(0, 4).map((p) => (
        <MoreProjectCard key={p.slug} p={p} />
      ))}
    </section>
  );
}

/**
 * One card of the list, filled from the CMS (repeated for every item).
 *
 * @param props.p - The item shown.
 * @returns The card markup.
 */
function MoreProjectCard({ p }: { p: Project }): React.JSX.Element {
  return (
    <Link className="framer-1opca6a framer-tlkbdz" data-framer-name="Content (CMS)" href={`/work/${p.slug}`} prefetch>
      <div className="ssr-variant hidden-10d7mb8">
        <div className="framer-1p63cfi-container">
          <div className="ssr-variant hidden-oabn1r">
            <div className="framer-SswRe framer-U0lkC framer-hxJ1T framer-pFnP9 framer-XYXoI framer-SjGrE framer-srp7zy framer-v-srp7zy" data-framer-name="Desktop" style={{"backgroundColor":"var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))","width":"100%"}} data-fx-hover-variant="framer-SswRe">
              <div className="framer-1mm1x15" data-framer-name="Right">
                <div className="framer-1e0aapd-container" data-framer-name="Hero Image">
                  <Media
                    autoPlay={false}
                    backgroundColor="var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"
                    captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"20px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                    captionMaxWidth={300}
                    controls={false}
                    disableHover={true}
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
                    subtitle={"Purpose"}
                    subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                    subtitleMaxWidth={250}
                    textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                    transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                    variantId="default"
                    videoSourceType="upload"
                    videoUrl=""
                    mediaType="image"
                    image={projectImage(p)}
                    caption="                    Drawn from motion studies where clarity fades and rhythm fractures. Meaning appears in the gaps between frames, where instability becomes structural."
                  />
                </div>
              </div>
              <div className="framer-3ymcub" data-framer-name="Container">
                <div className="framer-1inpp5m" data-framer-name="Headline">
                  <div className="framer-7uqscq" data-framer-name="Project Name" data-framer-component-type="RichTextContainer" style={{"--extracted-a0htzi":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-7uqscq">
                    <h3 className="framer-text framer-styles-preset-10mvyb6" data-styles-preset="qtEwElFg_" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--extracted-a0htzi, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                      <Words text={p.title} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                    </h3>
                  </div>
                  <div className="framer-1evkn5z" data-framer-name="Subtitle">
                    <div className="framer-1cr9msz" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-1cr9msz">
                      <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                        <Words text={p.summary} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                      </p>
                    </div>
                  </div>
                </div>
                <div className="framer-1i8uxr6" data-framer-name="Project Info">
                  <div className="framer-1dgomjm" data-framer-name="Container">
                    <div className="framer-h7y4vj" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                        {"Motion study\nVisual experiment\nSound-integrated sequence"}
                      </p>
                    </div>
                    <div className="framer-1ocl4a3-container">
                      <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                        <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
                      </div>
                    </div>
                    <div className="framer-n254en" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-n254en">
                      <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74)))"}}>
                        <time dateTime={p.year}>
                          {p.year}
                        </time>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <svg className="framer-S1bqu framer-tq0mwc" role="presentation" viewBox="0 0 16 16" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                <path d="M 0 5.079 L 13.786 5.079 M 8.862 10.158 L 13.786 5.079 L 8.862 0" fill="transparent" height="10.157894736842103px" id="LX0SPG8P2" stroke="var(--3gcdfe, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))" strokeDasharray="27.934078216552734 27.934078216552734" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.73" transform="translate(1 3)" width="13.785714285714278px" strokeDashoffset="27.90614413833618" />
              </svg>
            </div>
          </div>
          <div className="ssr-variant hidden-1yhvz1a">
            <div className="framer-SswRe framer-U0lkC framer-hxJ1T framer-pFnP9 framer-XYXoI framer-SjGrE framer-srp7zy framer-v-86vrul" data-framer-name="Tablet" style={{"backgroundColor":"var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))","width":"100%"}} data-fx-hover-variant="framer-SswRe">
              <div className="framer-1mm1x15" data-framer-name="Right">
                <div className="framer-1e0aapd-container" data-framer-name="Hero Image">
                  <Media
                    autoPlay={false}
                    backgroundColor="var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"
                    captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"20px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                    captionMaxWidth={300}
                    controls={false}
                    disableHover={true}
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
                    subtitle={"Purpose"}
                    subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                    subtitleMaxWidth={250}
                    textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                    transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                    variantId="default"
                    videoSourceType="upload"
                    videoUrl=""
                    mediaType="image"
                    image={projectImage(p)}
                    caption="                    Drawn from motion studies where clarity fades and rhythm fractures. Meaning appears in the gaps between frames, where instability becomes structural."
                  />
                </div>
              </div>
              <div className="framer-3ymcub" data-framer-name="Container">
                <div className="framer-1inpp5m" data-framer-name="Headline">
                  <div className="framer-7uqscq" data-framer-name="Project Name" data-framer-component-type="RichTextContainer" style={{"--extracted-a0htzi":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","--extracted-1eung3n":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}} data-fx="framer-7uqscq">
                    <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--extracted-1eung3n, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                      <Words text={p.title} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                    </h4>
                  </div>
                  <div className="framer-1evkn5z" data-framer-name="Subtitle">
                    <div className="framer-1cr9msz" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-1cr9msz">
                      <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                        <Words text={p.summary} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <svg className="framer-S1bqu framer-tq0mwc" role="presentation" viewBox="0 0 16 16" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                <path d="M 0 5.079 L 13.786 5.079 M 8.862 10.158 L 13.786 5.079 L 8.862 0" fill="transparent" height="10.157894736842103px" id="LX0SPG8P2" stroke="var(--3gcdfe, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))" strokeDasharray="27.934078216552734 27.934078216552734" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.73" transform="translate(1 3)" width="13.785714285714278px" strokeDashoffset="27.90614413833618" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="ssr-variant hidden-1yhvz1a hidden-oabn1r">
        <div className="framer-1p63cfi-container">
          <div className="framer-SswRe framer-U0lkC framer-hxJ1T framer-pFnP9 framer-XYXoI framer-SjGrE framer-srp7zy framer-v-7yw1h3" data-framer-name="Phone" style={{"backgroundColor":"var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))","width":"100%"}} data-fx-hover-variant="framer-SswRe">
            <div className="framer-1mm1x15" data-framer-name="Right">
              <div className="framer-1e0aapd-container" data-framer-name="Hero Image">
                <Media
                  autoPlay={false}
                  backgroundColor="var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"
                  captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"20px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                  captionMaxWidth={300}
                  controls={false}
                  disableHover={true}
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
                  subtitle={"Purpose"}
                  subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                  subtitleMaxWidth={250}
                  textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                  transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                  variantId="default"
                  videoSourceType="upload"
                  videoUrl=""
                  mediaType="image"
                  image={projectImage(p)}
                  caption="                    Drawn from motion studies where clarity fades and rhythm fractures. Meaning appears in the gaps between frames, where instability becomes structural."
                />
              </div>
            </div>
            <div className="framer-3ymcub" data-framer-name="Container">
              <div className="framer-1inpp5m" data-framer-name="Headline">
                <div className="framer-7uqscq" data-framer-name="Project Name" data-framer-component-type="RichTextContainer" style={{"--extracted-a0htzi":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","--extracted-1eung3n":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}} data-fx="framer-7uqscq">
                  <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--extracted-1eung3n, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                    <Words text={p.title} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  </h4>
                </div>
                <div className="framer-1evkn5z" data-framer-name="Subtitle">
                  <div className="framer-1cr9msz" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-1cr9msz">
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                      <Words text={p.summary} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <svg className="framer-S1bqu framer-tq0mwc" role="presentation" viewBox="0 0 16 16" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
              <path d="M 0 5.079 L 13.786 5.079 M 8.862 10.158 L 13.786 5.079 L 8.862 0" fill="transparent" height="10.157894736842103px" id="LX0SPG8P2" stroke="var(--3gcdfe, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))" strokeDasharray="27.934078216552734 27.934078216552734" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.73" transform="translate(1 3)" width="13.785714285714278px" strokeDashoffset="27.90614413833618" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}
