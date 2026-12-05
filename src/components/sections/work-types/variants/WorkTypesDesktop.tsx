/**
 * @file WorkTypesDesktop.tsx
 * @description Work Types section — desktop layout (>= 1200px).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { getHomeData } from "@/content/site";
import { Highlighted, Words } from "@/components/framer/Words";

/**
 * Work Types section — desktop layout (>= 1200px).
 *
 * The markup is a faithful port of the original layout; class names are
 * stable hashes that map onto `src/styles/framer/framer.css`. Animated
 * elements are tagged with `data-fx*` attributes which the client-side
 * effects runtime (`src/lib/fx`) reads to drive motion.
 *
 * @returns {React.JSX.Element} The rendered markup.
 */
export async function WorkTypesDesktop(): Promise<React.JSX.Element> {
  const { profile, home } = await getHomeData();
  return (
    <section className="framer-1je9nom" data-framer-name="Work Types">
      <div className="framer-q5umk" data-framer-name="Content">
        <div className="framer-1hk2ddq" data-framer-name="Top">
          <div className="framer-1mo849x" data-framer-name="Content">
            <div className="framer-zetunm" data-framer-name="Large Text" style={{"willChange":"transform","opacity":"0","transform":"translateY(-150px) scale(0.5)"}} data-fx="framer-zetunm">
              <svg className="framer-ewoneh" data-framer-name="Title" data-framer-component-type="RichTextContainer" viewBox="0 0 1164.969430546231 241" style={{"transform":"none"}}>
                <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
                  <p dir="auto" style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"241.45882370551107px","--framer-font-weight":"700","--framer-letter-spacing":"-0.08em","--framer-line-height":"100%","--framer-text-alignment":"left","--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))","--framer-text-transform":"uppercase"}} className="framer-text">
                    {home.archive.word}
                  </p>
                </foreignObject>
              </svg>
            </div>
            <div className="framer-1spo7rt" data-framer-name="Bottom">
              <div className="framer-1pia60y" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1pia60y">
                <p className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" dir="auto" style={{"--framer-text-alignment":"left"}}>
                  <span style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}} className="framer-text">
                    <Words text={home.archive.statement[0]} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  </span>
                  <br className="framer-text" />
                  <span style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}} className="framer-text">
                    <Words text={home.archive.statement[1]} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  </span>
                </p>
              </div>
            </div>
            <div className="framer-ifro5z" data-framer-name="Mini Text">
              <div className="framer-1vnrpj5" data-framer-name="Tag">
                <div className="framer-EJNez framer-1u7eo56" style={{"willChange":"transform","opacity":"1","transform":"translateY(60px)"}} data-fx="framer-1u7eo56" />
                <div className="framer-pm81i3" data-framer-name="Made in England Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-pm81i3">
                  <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                    <Words text={home.archive.storageLabel.toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  </p>
                </div>
                <div className="framer-eur99l-container">
                  <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":false}"}>
                    <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
                  </div>
                </div>
              </div>
              <div className="framer-zhzljf" data-framer-name="Made in England Text" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-zhzljf">
                <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                  <Words text={home.archive.storageAside.toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="framer-ngox9e" data-framer-name="Bottom">
          <div className="framer-19i882e" data-border="true" data-framer-name="Feature 01" style={{"willChange":"transform","opacity":"1","transform":"scale(0.8)"}} data-fx="framer-19i882e">
            <div className="framer-h3aulu-container">
              <div className="framer-EMArK framer-T1Fbv framer-U0lkC framer-SjGrE framer-1b9ehh4 framer-v-1b9ehh4" data-framer-name="Desktop" style={{"height":"100%","width":"100%"}}>
                <div className="framer-1j8osz1" data-framer-name="Top">
                  <div className="framer-sjvaol" data-framer-name="Title">
                    <div className="framer-t40f47" data-framer-name="Number">
                      <div className="framer-10dvkze" data-framer-name="Number" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-10dvkze">
                        <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173)))"}}>
                          <Words text={`MOD — ${home.disciplines[0]?.index ?? ""}/${profile.monogram}`} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                        </p>
                      </div>
                      <div className="framer-t3dz4u-container">
                        <div className="framer-lopx2 framer-a6xej7 framer-v-a6xej7" data-framer-name="From" data-highlight="true" tabIndex={0} data-fx-variant={"{\"component\":\"framer-lopx2\",\"visible\":\"framer-v-6x2tw0\",\"obscured\":\"framer-v-a6xej7\",\"threshold\":0.5,\"once\":true}"} />
                      </div>
                    </div>
                    <div className="framer-10bydx0" data-framer-name="Quote Number" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-10bydx0">
                      <p className="framer-text framer-styles-preset-10mvyb6" data-styles-preset="qtEwElFg_" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217)))"}}>
                        <Words text={(home.disciplines[0]?.title ?? "").toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                      </p>
                    </div>
                  </div>
                  <div className="framer-1orbpx9-container">
                    <div className="framer-hCom3 framer-113ehfv framer-v-113ehfv" data-framer-name="State 1">
                      <div className="framer-1fgoy25-container" data-framer-name="Line Marked" style={{"opacity":"1","transform":"none"}} data-fx="framer-1fgoy25-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                        </div>
                      </div>
                      <div className="framer-10yliy6-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                      <div className="framer-nhfdle-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                      <div className="framer-1ou31ik-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                      <div className="framer-ebjbpj-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="framer-rxfpne" data-framer-name="Marker">
                  <div className="framer-1hu0xoz" data-framer-name="/" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-1hu0xoz">
                    <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110)))"}}>
                      <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                        /
                      </span>
                    </p>
                  </div>
                  <div className="framer-ifhcd4" data-framer-name="/" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-ifhcd4">
                    <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110)))"}}>
                      <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                        /
                      </span>
                    </p>
                  </div>
                  <div className="framer-yqtvkz" data-framer-name="Number" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-yqtvkz">
                    <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242)))"}}>
                      <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                        001
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="framer-1ka1rk8" data-framer-name="Line">
              <div className="framer-1gu82dx-container">
                <div className="framer-6Hiio framer-1t1igws framer-v-1t1igws" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":false}"}>
                  <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(74, 74, 74))"}} />
                </div>
              </div>
              <div className="framer-1b160a5" data-framer-name="Description 1" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1b160a5">
                <p className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" dir="auto" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                  <Highlighted text={home.disciplines[0]?.description ?? ""} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </p>
              </div>
            </div>
          </div>
          <div className="framer-1rg7it0" data-border="true" data-framer-name="Feature 02" style={{"willChange":"transform","opacity":"1","transform":"scale(0.8)"}} data-fx="framer-1rg7it0">
            <div className="framer-1c907sz-container">
              <div className="framer-EMArK framer-T1Fbv framer-U0lkC framer-SjGrE framer-1b9ehh4 framer-v-1b9ehh4" data-framer-name="Desktop" style={{"height":"100%","width":"100%"}}>
                <div className="framer-1j8osz1" data-framer-name="Top">
                  <div className="framer-sjvaol" data-framer-name="Title">
                    <div className="framer-t40f47" data-framer-name="Number">
                      <div className="framer-10dvkze" data-framer-name="Number" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-10dvkze">
                        <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173)))"}}>
                          <Words text={`MOD — ${home.disciplines[1]?.index ?? ""}/${profile.monogram}`} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                        </p>
                      </div>
                      <div className="framer-t3dz4u-container">
                        <div className="framer-lopx2 framer-a6xej7 framer-v-a6xej7" data-framer-name="From" data-highlight="true" tabIndex={0} data-fx-variant={"{\"component\":\"framer-lopx2\",\"visible\":\"framer-v-6x2tw0\",\"obscured\":\"framer-v-a6xej7\",\"threshold\":0.5,\"once\":true}"} />
                      </div>
                    </div>
                    <div className="framer-10bydx0" data-framer-name="Quote Number" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-10bydx0">
                      <p className="framer-text framer-styles-preset-10mvyb6" data-styles-preset="qtEwElFg_" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217)))"}}>
                        <Words text={(home.disciplines[1]?.title ?? "").toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                      </p>
                    </div>
                  </div>
                  <div className="framer-1orbpx9-container">
                    <div className="framer-hCom3 framer-113ehfv framer-v-p55os3" data-framer-name="State 2">
                      <div className="framer-1fgoy25-container" data-framer-name="Line Marked" style={{"opacity":"1","transform":"none"}} data-fx="framer-1fgoy25-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                        </div>
                      </div>
                      <div className="framer-10yliy6-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                      <div className="framer-nhfdle-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                      <div className="framer-1ou31ik-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                      <div className="framer-ebjbpj-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="framer-rxfpne" data-framer-name="Marker">
                  <div className="framer-1hu0xoz" data-framer-name="/" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-1hu0xoz">
                    <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110)))"}}>
                      <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                        /
                      </span>
                    </p>
                  </div>
                  <div className="framer-ifhcd4" data-framer-name="/" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-ifhcd4">
                    <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110)))"}}>
                      <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                        /
                      </span>
                    </p>
                  </div>
                  <div className="framer-yqtvkz" data-framer-name="Number" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-yqtvkz">
                    <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242)))"}}>
                      <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                        002
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="framer-hpqnrn" data-framer-name="Line">
              <div className="framer-11h3cjh-container">
                <div className="framer-6Hiio framer-1t1igws framer-v-1t1igws" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":false}"}>
                  <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(74, 74, 74))"}} />
                </div>
              </div>
              <div className="framer-oing4d" data-framer-name="Description 2" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-oing4d">
                <p className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" dir="auto" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                  <Highlighted text={home.disciplines[1]?.description ?? ""} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </p>
              </div>
            </div>
          </div>
          <div className="framer-15rie8y" data-border="true" data-framer-name="Feature 03" style={{"willChange":"transform","opacity":"1","transform":"scale(0.8)"}} data-fx="framer-15rie8y">
            <div className="framer-1pupuzv-container">
              <div className="framer-EMArK framer-T1Fbv framer-U0lkC framer-SjGrE framer-1b9ehh4 framer-v-1b9ehh4" data-framer-name="Desktop" style={{"height":"100%","width":"100%"}}>
                <div className="framer-1j8osz1" data-framer-name="Top">
                  <div className="framer-sjvaol" data-framer-name="Title">
                    <div className="framer-t40f47" data-framer-name="Number">
                      <div className="framer-10dvkze" data-framer-name="Number" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-10dvkze">
                        <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173)))"}}>
                          <Words text={`MOD — ${home.disciplines[2]?.index ?? ""}/${profile.monogram}`} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                        </p>
                      </div>
                      <div className="framer-t3dz4u-container">
                        <div className="framer-lopx2 framer-a6xej7 framer-v-a6xej7" data-framer-name="From" data-highlight="true" tabIndex={0} data-fx-variant={"{\"component\":\"framer-lopx2\",\"visible\":\"framer-v-6x2tw0\",\"obscured\":\"framer-v-a6xej7\",\"threshold\":0.5,\"once\":true}"} />
                      </div>
                    </div>
                    <div className="framer-10bydx0" data-framer-name="Quote Number" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-10bydx0">
                      <p className="framer-text framer-styles-preset-10mvyb6" data-styles-preset="qtEwElFg_" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217)))"}}>
                        <Words text={(home.disciplines[2]?.title ?? "").toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                      </p>
                    </div>
                  </div>
                  <div className="framer-1orbpx9-container">
                    <div className="framer-hCom3 framer-113ehfv framer-v-t7fpxu" data-framer-name="State 3">
                      <div className="framer-1fgoy25-container" data-framer-name="Line Marked" style={{"opacity":"1","transform":"none"}} data-fx="framer-1fgoy25-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                        </div>
                      </div>
                      <div className="framer-10yliy6-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                      <div className="framer-nhfdle-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                      <div className="framer-1ou31ik-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                      <div className="framer-ebjbpj-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="framer-rxfpne" data-framer-name="Marker">
                  <div className="framer-1hu0xoz" data-framer-name="/" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-1hu0xoz">
                    <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110)))"}}>
                      <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                        /
                      </span>
                    </p>
                  </div>
                  <div className="framer-ifhcd4" data-framer-name="/" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-ifhcd4">
                    <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110)))"}}>
                      <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                        /
                      </span>
                    </p>
                  </div>
                  <div className="framer-yqtvkz" data-framer-name="Number" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-yqtvkz">
                    <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242)))"}}>
                      <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                        003
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="framer-29eyba" data-framer-name="Line">
              <div className="framer-x5z95q-container">
                <div className="framer-6Hiio framer-1t1igws framer-v-1t1igws" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":false}"}>
                  <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(74, 74, 74))"}} />
                </div>
              </div>
              <div className="framer-4vokpq" data-framer-name="Description 3" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-4vokpq">
                <p className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" dir="auto" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                  <Highlighted text={home.disciplines[2]?.description ?? ""} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </p>
              </div>
            </div>
          </div>
          <div className="framer-1fzzeng" data-border="true" data-framer-name="Feature 04" style={{"willChange":"transform","opacity":"1","transform":"scale(0.8)"}} data-fx="framer-1fzzeng">
            <div className="framer-d7lww0-container">
              <div className="framer-EMArK framer-T1Fbv framer-U0lkC framer-SjGrE framer-1b9ehh4 framer-v-1b9ehh4" data-framer-name="Desktop" style={{"height":"100%","width":"100%"}}>
                <div className="framer-1j8osz1" data-framer-name="Top">
                  <div className="framer-sjvaol" data-framer-name="Title">
                    <div className="framer-t40f47" data-framer-name="Number">
                      <div className="framer-10dvkze" data-framer-name="Number" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-10dvkze">
                        <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173)))"}}>
                          <Words text={`MOD — ${home.disciplines[3]?.index ?? ""}/${profile.monogram}`} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                        </p>
                      </div>
                      <div className="framer-t3dz4u-container">
                        <div className="framer-lopx2 framer-a6xej7 framer-v-a6xej7" data-framer-name="From" data-highlight="true" tabIndex={0} data-fx-variant={"{\"component\":\"framer-lopx2\",\"visible\":\"framer-v-6x2tw0\",\"obscured\":\"framer-v-a6xej7\",\"threshold\":0.5,\"once\":true}"} />
                      </div>
                    </div>
                    <div className="framer-10bydx0" data-framer-name="Quote Number" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-10bydx0">
                      <p className="framer-text framer-styles-preset-10mvyb6" data-styles-preset="qtEwElFg_" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217)))"}}>
                        <Words text={(home.disciplines[3]?.title ?? "").toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                      </p>
                    </div>
                  </div>
                  <div className="framer-1orbpx9-container">
                    <div className="framer-hCom3 framer-113ehfv framer-v-1ttjjiy" data-framer-name="State 4">
                      <div className="framer-1fgoy25-container" data-framer-name="Line Marked" style={{"opacity":"1","transform":"none"}} data-fx="framer-1fgoy25-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                        </div>
                      </div>
                      <div className="framer-10yliy6-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                      <div className="framer-nhfdle-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                      <div className="framer-1ou31ik-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                      <div className="framer-ebjbpj-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="framer-rxfpne" data-framer-name="Marker">
                  <div className="framer-1hu0xoz" data-framer-name="/" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-1hu0xoz">
                    <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110)))"}}>
                      <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                        /
                      </span>
                    </p>
                  </div>
                  <div className="framer-ifhcd4" data-framer-name="/" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-ifhcd4">
                    <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110)))"}}>
                      <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                        /
                      </span>
                    </p>
                  </div>
                  <div className="framer-yqtvkz" data-framer-name="Number" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-yqtvkz">
                    <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242)))"}}>
                      <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                        004
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="framer-vqzymm" data-framer-name="Line">
              <div className="framer-1s6g8y6-container">
                <div className="framer-6Hiio framer-1t1igws framer-v-1t1igws" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":false}"}>
                  <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(74, 74, 74))"}} />
                </div>
              </div>
              <div className="framer-ou6s50" data-framer-name="Description 4" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-ou6s50">
                <p className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" dir="auto" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                  <Highlighted text={home.disciplines[3]?.description ?? ""} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </p>
              </div>
            </div>
          </div>
          <div className="framer-4oty" data-border="true" data-framer-name="Feature 05" style={{"willChange":"transform","opacity":"1","transform":"scale(0.8)"}} data-fx="framer-4oty">
            <div className="framer-fwi69r-container">
              <div className="framer-EMArK framer-T1Fbv framer-U0lkC framer-SjGrE framer-1b9ehh4 framer-v-1b9ehh4" data-framer-name="Desktop" style={{"height":"100%","width":"100%"}}>
                <div className="framer-1j8osz1" data-framer-name="Top">
                  <div className="framer-sjvaol" data-framer-name="Title">
                    <div className="framer-t40f47" data-framer-name="Number">
                      <div className="framer-10dvkze" data-framer-name="Number" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-10dvkze">
                        <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173)))"}}>
                          <Words text={`MOD — ${home.disciplines[4]?.index ?? ""}/${profile.monogram}`} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                        </p>
                      </div>
                      <div className="framer-t3dz4u-container">
                        <div className="framer-lopx2 framer-a6xej7 framer-v-a6xej7" data-framer-name="From" data-highlight="true" tabIndex={0} data-fx-variant={"{\"component\":\"framer-lopx2\",\"visible\":\"framer-v-6x2tw0\",\"obscured\":\"framer-v-a6xej7\",\"threshold\":0.5,\"once\":true}"} />
                      </div>
                    </div>
                    <div className="framer-10bydx0" data-framer-name="Quote Number" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-10bydx0">
                      <p className="framer-text framer-styles-preset-10mvyb6" data-styles-preset="qtEwElFg_" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217)))"}}>
                        <Words text={(home.disciplines[4]?.title ?? "").toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                      </p>
                    </div>
                  </div>
                  <div className="framer-1orbpx9-container">
                    <div className="framer-hCom3 framer-113ehfv framer-v-1f2ajvb" data-framer-name="State 5">
                      <div className="framer-1fgoy25-container" data-framer-name="Line Marked" style={{"opacity":"1","transform":"none"}} data-fx="framer-1fgoy25-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                        </div>
                      </div>
                      <div className="framer-10yliy6-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                      <div className="framer-nhfdle-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                      <div className="framer-1ou31ik-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                      <div className="framer-ebjbpj-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="framer-rxfpne" data-framer-name="Marker">
                  <div className="framer-1hu0xoz" data-framer-name="/" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-1hu0xoz">
                    <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110)))"}}>
                      <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                        /
                      </span>
                    </p>
                  </div>
                  <div className="framer-ifhcd4" data-framer-name="/" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-ifhcd4">
                    <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110)))"}}>
                      <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                        /
                      </span>
                    </p>
                  </div>
                  <div className="framer-yqtvkz" data-framer-name="Number" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-yqtvkz">
                    <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242)))"}}>
                      <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                        005
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="framer-1cyfnto" data-framer-name="Line">
              <div className="framer-1chfik-container">
                <div className="framer-6Hiio framer-1t1igws framer-v-1t1igws" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":false}"}>
                  <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(74, 74, 74))"}} />
                </div>
              </div>
              <div className="framer-jyegpa" data-framer-name="Description 5" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-jyegpa">
                <p className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" dir="auto" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                  <Highlighted text={home.disciplines[4]?.description ?? ""} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
