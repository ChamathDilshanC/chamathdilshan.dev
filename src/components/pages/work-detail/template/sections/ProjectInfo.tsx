/**
 * @file ProjectInfo.tsx
 * @description Work case-study template — “Section 2 - Project Info” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { Words } from "@/components/framer/Words";
import { projectStatus } from "@/content/site";
import { type WorkProps, projectLink } from "../data";

/**
 * Work case-study template — “Section 2 - Project Info” section (all breakpoints).
 *
 * Faithful port of the original markup for every breakpoint (`ssr-variant`
 * wrappers are shown / hidden by `src/styles/framer/breakpoints.css`).
 * Class names are stable hashes styled by the global and per-route
 * stylesheets; `data-fx*` attributes are read by the effects runtime.
 *
 * @returns {React.JSX.Element} The rendered markup.
 * @example
 * <ProjectInfo />
 */
export function ProjectInfo({ project }: WorkProps): React.JSX.Element {
  return (
    <section className="framer-1e3gmma" data-framer-name="Section 2 - Project Info">
      <div className="framer-1iw290m" data-framer-name="Content">
        <div className="framer-175uoee" data-framer-name="Project Name">
          <div className="framer-1uy7iw1" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
              (Project)
            </p>
          </div>
          <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
            <div className="framer-1999bzi" data-framer-name="Project Name" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1999bzi">
              <h2 className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                <Words text={project.title} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
              </h2>
            </div>
          </div>
          <div className="ssr-variant hidden-1yhvz1a">
            <div className="framer-1999bzi" data-framer-name="Project Name" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1999bzi">
              <h2 className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                {project.title}
              </h2>
            </div>
          </div>
          <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
            <div className="framer-1eyhelb" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1eyhelb">
              <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                <Words text={project.summary} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
              </p>
            </div>
          </div>
          <div className="ssr-variant hidden-1yhvz1a">
            <div className="framer-1eyhelb" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1eyhelb">
              <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                {project.summary}
              </p>
            </div>
          </div>
        </div>
        <div className="framer-ksqfs7" data-framer-name="Overview">
          <div className="framer-t1s2ys" data-border="true" data-framer-name="Content">
            <div className="framer-17cxdjc" data-framer-name="Overview">
              <div className="ssr-variant hidden-10d7mb8">
                <div className="framer-9d6ta1" data-framer-name="Overview Headline" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-9d6ta1">
                  <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                    <Words text={project.audience || project.category} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  </h4>
                </div>
              </div>
              <div className="ssr-variant hidden-1yhvz1a hidden-oabn1r">
                <div className="framer-9d6ta1" data-framer-name="Overview Headline" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-9d6ta1">
                  <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                    {project.audience || project.category}
                  </h4>
                </div>
              </div>
            </div>
            <div className="ssr-variant">
              <a className="framer-1io16q3 framer-tlkbdz" data-framer-name="CTA" href={projectLink(project) ?? "#"} target="_blank" data-fx="framer-1io16q3">
                <div className="framer-2szii9">
                  <div className="framer-67j2vd" data-framer-name="Link Name" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                      LIVE PROJECT
                    </h5>
                  </div>
                  <div className="framer-rkppzr" data-framer-name="Arrow">
                    <div className="framer-bFwlH framer-1dh3q72" />
                    <div className="framer-bFwlH framer-17ar23m" />
                  </div>
                </div>
                <div className="framer-o3y0pb" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                  <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                    EXPLORE THE FULL EXPERIENCE
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div className="framer-bpif73" data-framer-name="Decoration">
          <div className="ssr-variant">
            <div className="framer-osixvm" data-framer-name="Lines">
              <div data-framer-background-image-wrapper="true" style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0","backgroundImage":"url(/patterns/line-vertical-black.svg)","backgroundRepeat":"repeat","backgroundPosition":"left top","border":"0","backgroundSize":"11px auto"}} />
            </div>
          </div>
        </div>
        <div className="framer-mx4ip6" data-framer-name="Project Details" style={{"willChange":"transform","opacity":"0","transform":"translateY(100px)"}} data-fx="framer-mx4ip6">
          <div className="framer-1rim5el" data-framer-name="Type of Work ">
            <div className="framer-yeaoiv" data-framer-name="Type of Work" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-v1zc9k" data-styles-preset="bJtpQ5zjx">
                <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                  {project.tech.slice(0, 4).join("\n")}
                </span>
              </p>
            </div>
            <div className="ssr-variant hidden-10d7mb8">
              <div className="framer-kxyme7-container">
                <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                  <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}} />
                </div>
              </div>
            </div>
            <div className="ssr-variant hidden-1yhvz1a hidden-oabn1r">
              <div className="framer-kxyme7-container">
                <div className="framer-rUASS framer-1djmaao framer-v-jkgpt5" data-framer-name="End" data-highlight="true" style={{"height":"100%","width":"100%"}}>
                  <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}} />
                </div>
              </div>
            </div>
            <div className="framer-1bdlpbm" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}}>
                {"STACK"}
              </p>
            </div>
          </div>
          <div className="framer-455mns" data-framer-name="Client">
            <div className="framer-ifz66y" data-framer-name="Client Name" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-v1zc9k" data-styles-preset="bJtpQ5zjx" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                {project.category}
              </p>
            </div>
            <div className="ssr-variant hidden-10d7mb8">
              <div className="framer-268io9-container">
                <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                  <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}} />
                </div>
              </div>
            </div>
            <div className="ssr-variant hidden-1yhvz1a hidden-oabn1r">
              <div className="framer-268io9-container">
                <div className="framer-rUASS framer-1djmaao framer-v-jkgpt5" data-framer-name="End" data-highlight="true" style={{"height":"100%","width":"100%"}}>
                  <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}} />
                </div>
              </div>
            </div>
            <div className="framer-zevz5s" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}}>
                {"CATEGORY"}
              </p>
            </div>
          </div>
          <div className="framer-191w05f" data-framer-name="Timeframe">
            <div className="framer-1yukhmh" data-framer-name="Timeframe" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-v1zc9k" data-styles-preset="bJtpQ5zjx" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                {projectStatus(project)}
              </p>
            </div>
            <div className="ssr-variant hidden-10d7mb8">
              <div className="framer-16b8nst-container">
                <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                  <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}} />
                </div>
              </div>
            </div>
            <div className="ssr-variant hidden-1yhvz1a hidden-oabn1r">
              <div className="framer-16b8nst-container">
                <div className="framer-rUASS framer-1djmaao framer-v-jkgpt5" data-framer-name="End" data-highlight="true" style={{"height":"100%","width":"100%"}}>
                  <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}} />
                </div>
              </div>
            </div>
            <div className="framer-8hmioc" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}}>
                {"STATUS"}
              </p>
            </div>
          </div>
          <div className="framer-7hl9is" data-framer-name="Date">
            <div className="framer-1ro7o81" data-framer-name="Released" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-v1zc9k" data-styles-preset="bJtpQ5zjx" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                <time dateTime={project.year}>
                  {project.year}
                </time>
              </p>
            </div>
            <div className="ssr-variant hidden-10d7mb8">
              <div className="framer-szi18y-container">
                <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                  <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}} />
                </div>
              </div>
            </div>
            <div className="ssr-variant hidden-1yhvz1a hidden-oabn1r">
              <div className="framer-szi18y-container">
                <div className="framer-rUASS framer-1djmaao framer-v-jkgpt5" data-framer-name="End" data-highlight="true" style={{"height":"100%","width":"100%"}}>
                  <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}} />
                </div>
              </div>
            </div>
            <div className="framer-1kex7ph" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}}>
                RELEASED
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
