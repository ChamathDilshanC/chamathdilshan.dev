/**
 * @file Achievements.tsx
 * @description Work case-study template — “Section 7 - Achievements” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { Words } from "@/components/framer/Words";
import { toImage } from "@/content/site";
import { type WorkProps } from "../data";
import { optimizedImage } from "@/lib/media";

/**
 * Work case-study template — “Section 7 - Achievements” section (all breakpoints).
 *
 * Faithful port of the original markup for every breakpoint (`ssr-variant`
 * wrappers are shown / hidden by `src/styles/framer/breakpoints.css`).
 * Class names are stable hashes styled by the global and per-route
 * stylesheets; `data-fx*` attributes are read by the effects runtime.
 *
 * @returns {React.JSX.Element} The rendered markup.
 * @example
 * <Achievements />
 */
export function Achievements({ project, testimonial }: WorkProps): React.JSX.Element {
  return (
    <section className="framer-c0w78r" data-framer-name="Section 7 - Achievements">
      <div className="framer-c52t89" data-framer-name="Content">
        <div className="framer-qkjr9x" data-framer-name="Header">
          <div className="framer-8qszvc" data-framer-name="Project Name">
            <div className="framer-1g47u1z" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                (Achievements)
              </p>
            </div>
            <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
              <div className="framer-1xc3hi7" data-framer-name="Headline" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1xc3hi7">
                <h3 className="framer-text framer-styles-preset-10mvyb6" data-styles-preset="qtEwElFg_" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  <Words text={`${project.title} in numbers.`.toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </h3>
              </div>
            </div>
            <div className="ssr-variant hidden-1yhvz1a">
              <div className="framer-1xc3hi7" data-framer-name="Headline" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1xc3hi7">
                <h3 className="framer-text framer-styles-preset-10mvyb6" data-styles-preset="qtEwElFg_" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  {`${project.title} in numbers.`.toUpperCase()}
                </h3>
              </div>
            </div>
            <div className="framer-1w91dx0" data-framer-name="Overview">
              <div className="framer-179fp03-container">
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
                <div className="framer-s8hheo" data-framer-name="Overview" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-s8hheo">
                  <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                    <Words text={project.audience ?? ""} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  </p>
                </div>
              </div>
              <div className="ssr-variant hidden-1yhvz1a">
                <div className="framer-s8hheo" data-framer-name="Overview" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-s8hheo">
                  <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                    {project.audience ?? ""}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="ssr-variant">
            <div className="framer-2g4s4y-container">
              <div className="framer-5XE3w framer-1dunb3h framer-v-1dunb3h" data-framer-name="image 1" data-highlight="true" style={{"height":"100%","width":"100%"}}>
                <div className="framer-192x5r6" data-framer-name="Image 1">
                  <div className="framer-1gfhox" data-framer-name="Image 1">
                    <div style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0"}} data-framer-background-image-wrapper="true">
                      <img loading="lazy" decoding="async" width="1800" height="1350" src={optimizedImage(toImage(project.cover, project.title).src, 1800) || undefined} alt="" style={{"display":"block","width":"100%","height":"100%","borderRadius":"inherit","cornerShape":"inherit","objectPosition":"center","objectFit":"cover"}} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="framer-1d88tnv" data-framer-name="Decoration">
          <div className="framer-qdblo2" data-framer-name="Lines">
            <div data-framer-background-image-wrapper="true" style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0","backgroundImage":"url(/patterns/line-vertical-black.svg)","backgroundRepeat":"repeat","backgroundPosition":"left top","border":"0","backgroundSize":"11px auto"}} />
          </div>
        </div>
        <div className="framer-caj8l" data-framer-name="Bottom">
          <div className="framer-1ujcy80" data-framer-name="Highlights">
            <div className="framer-byj3pp" data-framer-name="Testimonial">
              <div className="framer-1egpfix" data-framer-name="Title">
                <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
                  <div className="framer-61c2o7" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-61c2o7">
                    <h5 className="framer-text framer-styles-preset-86r5ot" data-styles-preset="vzUAlD8PO" style={{"--framer-text-color":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}}>
                      <Words text="Echoes From The Audience" style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                    </h5>
                  </div>
                </div>
                <div className="ssr-variant hidden-1yhvz1a">
                  <div className="framer-61c2o7" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-61c2o7">
                    <h5 className="framer-text framer-styles-preset-86r5ot" data-styles-preset="vzUAlD8PO" style={{"--framer-text-color":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}}>
                      Echoes From The Audience
                    </h5>
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-oabn1r">
                <div className="framer-rD88M framer-f9rpu3" style={{"willChange":"transform","opacity":"0","transform":"none"}} data-fx="framer-f9rpu3" />
              </div>
              <div className="ssr-variant hidden-1yhvz1a hidden-10d7mb8">
                <div className="framer-rD88M framer-f9rpu3" data-fx="framer-f9rpu3" />
              </div>
              <div className="framer-gnf15k" data-framer-name="Content">
                <div className="ssr-variant">
                  <div className="framer-adn6by">
                    <div style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0"}} data-framer-background-image-wrapper="true">
                    </div>
                  </div>
                </div>
                <div className="framer-13zporh-container">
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
                <div className="framer-1hqg0b6" data-framer-name="Quote">
                  <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
                    <div className="framer-3w3ynp" data-framer-name="Quote" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"0","transform":"translateY(50px)"}} data-fx="framer-3w3ynp">
                      <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                        {testimonial?.quote ?? ""}
                      </p>
                    </div>
                  </div>
                  <div className="ssr-variant hidden-1yhvz1a">
                    <div className="framer-3w3ynp" data-framer-name="Quote" data-framer-component-type="RichTextContainer" style={{"opacity":"1","transform":"none"}} data-fx="framer-3w3ynp">
                      <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                        {testimonial?.quote ?? ""}
                      </p>
                    </div>
                  </div>
                  <div className="framer-bw438f">
                    <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
                      <div className="framer-1w562f1" data-framer-name="Name" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1w562f1">
                        <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                          <Words text={testimonial?.name ?? ""} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                        </p>
                      </div>
                    </div>
                    <div className="ssr-variant hidden-1yhvz1a">
                      <div className="framer-1w562f1" data-framer-name="Name" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1w562f1">
                        <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                          {testimonial?.name ?? ""}
                        </p>
                      </div>
                    </div>
                    <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
                      <div className="framer-unj2pr" data-framer-name="Company" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-unj2pr">
                        <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                          <Words text={testimonial ? [testimonial.role, testimonial.company].filter(Boolean).join(", ") : ""} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                        </p>
                      </div>
                    </div>
                    <div className="ssr-variant hidden-1yhvz1a">
                      <div className="framer-unj2pr" data-framer-name="Company" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-unj2pr">
                        <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                          {testimonial ? [testimonial.role, testimonial.company].filter(Boolean).join(", ") : ""}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="framer-1u9v0aa hidden-oabn1r hidden-10d7mb8" data-framer-name="spacer" />
            <div className="ssr-variant hidden-10d7mb8">
              <div className="framer-1myr67a" data-framer-name="Achievements Details" style={{"willChange":"transform","opacity":"0","transform":"translateY(100px)"}} data-fx="framer-1myr67a">
                <div className="framer-18sbyna" data-framer-name="Highlight 1">
                  <div className="framer-fq6wgr" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                      {(project.results?.[0]?.label ?? "").toUpperCase()}
                    </h5>
                  </div>
                  <div className="ssr-variant">
                    <div className="framer-12cq0b5-container">
                      <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                        <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}} />
                      </div>
                    </div>
                  </div>
                  <div className="framer-8lk8uv" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                      {project.results?.[0]?.value ?? ""}
                    </p>
                  </div>
                </div>
                <div className="framer-bzkjd3" data-framer-name="Highlight 2">
                  <div className="framer-3yweoy" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                      {(project.results?.[1]?.label ?? "").toUpperCase()}
                    </h5>
                  </div>
                  <div className="ssr-variant">
                    <div className="framer-26f6i-container">
                      <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                        <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}} />
                      </div>
                    </div>
                  </div>
                  <div className="framer-1u0cf5m" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                      {project.results?.[1]?.value ?? ""}
                    </p>
                  </div>
                </div>
                <div className="framer-gfletk" data-framer-name="Highlight 3">
                  <div className="framer-1azuild" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                      {(project.results?.[2]?.label ?? "").toUpperCase()}
                    </h5>
                  </div>
                  <div className="ssr-variant">
                    <div className="framer-1r9mviv-container">
                      <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                        <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}} />
                      </div>
                    </div>
                  </div>
                  <div className="framer-zgdlta" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                      {project.results?.[2]?.value ?? ""}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="ssr-variant hidden-1yhvz1a hidden-oabn1r">
              <div className="framer-1myr67a" data-framer-name="Achievements Details" style={{"opacity":"1","transform":"none"}} data-fx="framer-1myr67a">
                <div className="framer-18sbyna" data-framer-name="Highlight 1">
                  <div className="framer-fq6wgr" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                      {(project.results?.[0]?.label ?? "").toUpperCase()}
                    </h5>
                  </div>
                  <div className="framer-12cq0b5-container">
                    <div className="framer-rUASS framer-1djmaao framer-v-jkgpt5" data-framer-name="End" data-highlight="true" style={{"height":"100%","width":"100%"}}>
                      <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}} />
                    </div>
                  </div>
                  <div className="framer-8lk8uv" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                      {project.results?.[0]?.value ?? ""}
                    </p>
                  </div>
                </div>
                <div className="framer-bzkjd3" data-framer-name="Highlight 2">
                  <div className="framer-3yweoy" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                      {(project.results?.[1]?.label ?? "").toUpperCase()}
                    </h5>
                  </div>
                  <div className="framer-26f6i-container">
                    <div className="framer-rUASS framer-1djmaao framer-v-jkgpt5" data-framer-name="End" data-highlight="true" style={{"height":"100%","width":"100%"}}>
                      <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}} />
                    </div>
                  </div>
                  <div className="framer-1u0cf5m" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                      {project.results?.[1]?.value ?? ""}
                    </p>
                  </div>
                </div>
                <div className="framer-gfletk" data-framer-name="Highlight 3">
                  <div className="framer-1azuild" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                      {(project.results?.[2]?.label ?? "").toUpperCase()}
                    </h5>
                  </div>
                  <div className="framer-1r9mviv-container">
                    <div className="framer-rUASS framer-1djmaao framer-v-jkgpt5" data-framer-name="End" data-highlight="true" style={{"height":"100%","width":"100%"}}>
                      <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}} />
                    </div>
                  </div>
                  <div className="framer-zgdlta" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                      {project.results?.[2]?.value ?? ""}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
