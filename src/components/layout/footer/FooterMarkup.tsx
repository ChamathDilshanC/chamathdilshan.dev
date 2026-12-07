/**
 * @file FooterMarkup.tsx
 * @description Site footer: name, contact details, large VERTICAL wordmark,
 *              copyright and the owner's "Built by" credit.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-08
 */

import Link from "next/link";
import { socialLinkProps } from "@/data/social";
import { getRepository } from "@/content/repositories";
/**
 * Site footer: name, contact details, large VERTICAL wordmark and copyright.
 *
 * The markup is a faithful port of the original layout; class names are
 * stable hashes that map onto `src/styles/framer/framer.css`. Animated
 * elements are tagged with `data-fx*` attributes which the client-side
 * effects runtime (`src/lib/fx`) reads to drive motion.
 *
 * The "Creator" credit (bottom right) names the site owner and links to
 * their GitHub profile from the CMS; "Built by <name>" keeps the length of
 * the original credit, so the layout doesn't shift.
 *
 * @returns {React.JSX.Element} The rendered markup.
 */
export async function FooterMarkup(): Promise<React.JSX.Element> {
  const profile = await getRepository().getProfile();
  return (
    <footer className="framer-g47wxu" data-framer-name="Footer">
      <div className="framer-1wmyckn" data-framer-appear-id="1wmyckn" data-framer-name="Lines" style={{"opacity":"1","transform":"translateY(-80px)"}}>
        <div data-framer-background-image-wrapper="true" style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0","backgroundImage":"url(/patterns/line-vertical-black.svg)","backgroundRepeat":"repeat","backgroundPosition":"left top","border":"0","backgroundSize":"16px auto"}} />
      </div>
      <div className="framer-1g0ozqk" data-framer-name="Top" style={{"willChange":"transform","opacity":"0","transform":"none"}} data-fx="framer-1g0ozqk">
        <div className="framer-1e89t9l" data-framer-name="Name">
          <div className="ssr-variant hidden-fqooh hidden-acnwf">
            <svg className="framer-1k1bd9g" data-framer-component-type="RichTextContainer" viewBox="0 0 2925.820980398803 368" style={{"willChange":"transform","opacity":"0","transform":"translateY(-131px)"}} data-fx="framer-1k1bd9g">
              <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
                <p style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"409.14351851851853px","--framer-font-weight":"700","--framer-letter-spacing":"-0.08em","--framer-line-height":"90%","--framer-text-alignment":"left","--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                  {profile.name}
                </p>
              </foreignObject>
            </svg>
          </div>
          <div className="ssr-variant hidden-1agdyil">
            <svg className="framer-1k1bd9g" data-framer-component-type="RichTextContainer" viewBox="0 0 2925.820980398803 368" style={{"opacity":"1","transform":"none"}} data-fx="framer-1k1bd9g">
              <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
                <p style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"409.14351851851853px","--framer-font-weight":"700","--framer-letter-spacing":"-0.08em","--framer-line-height":"90%","--framer-text-alignment":"left","--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                  {profile.name}
                </p>
              </foreignObject>
            </svg>
          </div>
        </div>
        <div className="framer-zkvrij" data-border="true" data-framer-name="Contact">
          <div className="framer-dsnmpd" data-framer-name="Content">
            <div className="framer-1037pzo" data-framer-name="Line">
              <div className="ssr-variant hidden-fqooh hidden-acnwf">
                <div className="framer-ecq0up-container">
                  <div className="framer-6Hiio framer-1t1igws framer-v-1t1igws" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":true}"}>
                    <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} />
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-1agdyil">
                <div className="framer-ecq0up-container">
                  <div className="framer-6Hiio framer-1t1igws framer-v-1b21jq" data-framer-name="End" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":true}"}>
                    <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} />
                  </div>
                </div>
              </div>
            </div>
            <div className="framer-1hiq2iv" data-framer-name="Container">
              <div className="ssr-variant hidden-fqooh hidden-acnwf">
                <div className="framer-wooal2" data-framer-name="Phone & Email" style={{"willChange":"transform","opacity":"0","transform":"translateY(60px)"}} data-fx="framer-wooal2">
                  <div className="framer-1ah330q-container" data-framer-name="Copy Phone to Clipboard">
                    <button type="button" id="lDiSjMUlx" aria-live="polite" aria-label="@ChamathDilshanC" style={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontWeight":"600","fontSize":"24px","lineHeight":"1em","display":"inline-flex","position":"relative","placeItems":"center","placeContent":"center","justifyContent":"left","whiteSpace":"nowrap","backgroundColor":"rgba(0, 102, 255, 0)","color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","borderRadius":"0px","padding":"0px","cursor":"pointer","userSelect":"none","letterSpacing":"-0.06em","WebkitTapHighlightColor":"rgba(0, 0, 0, 0)","border":"none","outline":"none","fontStyle":"normal","textAlign":"left"}}>
                      <span aria-hidden="true" style={{"position":"absolute","visibility":"hidden","whiteSpace":"nowrap","pointerEvents":"none"}}>
                        @ChamathDilshanC
                      </span>
                      <span style={{"position":"relative","display":"grid","placeItems":"center","justifyItems":"left"}}>
                        <span style={{"gridArea":"1 / 1","whiteSpace":"nowrap","opacity":"1"}}>
                          @ChamathDilshanC
                        </span>
                        <span aria-hidden="true" style={{"gridArea":"1 / 1","whiteSpace":"nowrap","opacity":"0"}}>
                          Handle copied!
                        </span>
                      </span>
                    </button>
                  </div>
                  <div className="framer-1aosyj5-container" data-framer-name="Copy Email to Clipboard">
                    <button type="button" id="K4mseU7k6" aria-live="polite" aria-label={profile.email} style={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontWeight":"600","fontSize":"16px","lineHeight":"1em","display":"inline-flex","position":"relative","placeItems":"center","placeContent":"center","justifyContent":"left","whiteSpace":"nowrap","backgroundColor":"rgba(0, 102, 255, 0)","color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","borderRadius":"0px","padding":"0px","cursor":"pointer","userSelect":"none","letterSpacing":"-0.04em","WebkitTapHighlightColor":"rgba(0, 0, 0, 0)","border":"none","outline":"none","fontStyle":"normal","textAlign":"left"}}>
                      <span aria-hidden="true" style={{"position":"absolute","visibility":"hidden","whiteSpace":"nowrap","pointerEvents":"none"}}>
                        {profile.email}
                      </span>
                      <span style={{"position":"relative","display":"grid","placeItems":"center","justifyItems":"left"}}>
                        <span style={{"gridArea":"1 / 1","whiteSpace":"nowrap","opacity":"1"}}>
                          {profile.email}
                        </span>
                        <span aria-hidden="true" style={{"gridArea":"1 / 1","whiteSpace":"nowrap","opacity":"0"}}>
                          Email copied!
                        </span>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-1agdyil">
                <div className="framer-wooal2" data-framer-name="Phone & Email" style={{"opacity":"1","transform":"none"}} data-fx="framer-wooal2">
                  <div className="framer-1ah330q-container" data-framer-name="Copy Phone to Clipboard">
                    <button type="button" id="lDiSjMUlx" aria-live="polite" aria-label="@ChamathDilshanC" style={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontWeight":"600","fontSize":"24px","lineHeight":"1em","display":"inline-flex","position":"relative","placeItems":"center","placeContent":"center","justifyContent":"left","whiteSpace":"nowrap","backgroundColor":"rgba(0, 102, 255, 0)","color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","borderRadius":"0px","padding":"0px","cursor":"pointer","userSelect":"none","letterSpacing":"-0.06em","WebkitTapHighlightColor":"rgba(0, 0, 0, 0)","border":"none","outline":"none","fontStyle":"normal","textAlign":"left"}}>
                      <span aria-hidden="true" style={{"position":"absolute","visibility":"hidden","whiteSpace":"nowrap","pointerEvents":"none"}}>
                        @ChamathDilshanC
                      </span>
                      <span style={{"position":"relative","display":"grid","placeItems":"center","justifyItems":"left"}}>
                        <span style={{"gridArea":"1 / 1","whiteSpace":"nowrap","opacity":"1"}}>
                          @ChamathDilshanC
                        </span>
                        <span aria-hidden="true" style={{"gridArea":"1 / 1","whiteSpace":"nowrap","opacity":"0"}}>
                          Handle copied!
                        </span>
                      </span>
                    </button>
                  </div>
                  <div className="framer-1aosyj5-container" data-framer-name="Copy Email to Clipboard">
                    <button type="button" id="K4mseU7k6" aria-live="polite" aria-label={profile.email} style={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontWeight":"600","fontSize":"16px","lineHeight":"1em","display":"inline-flex","position":"relative","placeItems":"center","placeContent":"center","justifyContent":"left","whiteSpace":"nowrap","backgroundColor":"rgba(0, 102, 255, 0)","color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","borderRadius":"0px","padding":"0px","cursor":"pointer","userSelect":"none","letterSpacing":"-0.04em","WebkitTapHighlightColor":"rgba(0, 0, 0, 0)","border":"none","outline":"none","fontStyle":"normal","textAlign":"left"}}>
                      <span aria-hidden="true" style={{"position":"absolute","visibility":"hidden","whiteSpace":"nowrap","pointerEvents":"none"}}>
                        {profile.email}
                      </span>
                      <span style={{"position":"relative","display":"grid","placeItems":"center","justifyItems":"left"}}>
                        <span style={{"gridArea":"1 / 1","whiteSpace":"nowrap","opacity":"1"}}>
                          {profile.email}
                        </span>
                        <span aria-hidden="true" style={{"gridArea":"1 / 1","whiteSpace":"nowrap","opacity":"0"}}>
                          Email copied!
                        </span>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-fqooh hidden-acnwf">
                <div className="framer-6ublu5" data-framer-name="Address" style={{"willChange":"transform","opacity":"0","transform":"translateY(60px)"}} data-fx="framer-6ublu5">
                  <div className="framer-1asqhi2" data-framer-name="Office" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <p className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                      BASED IN
                    </p>
                  </div>
                  <div className="framer-19xxtt7" data-framer-name="Address" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <p className="framer-text framer-styles-preset-xmagph" data-styles-preset="VwfBK25qp">
                      <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                        {profile.location}
                      </span>
                      <br className="framer-text" />
                      <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                        Working remotely
                      </span>
                      <br className="framer-text" />
                      <code className="framer-text">
                        <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                          with teams worldwide
                        </span>
                        <br className="framer-text" />
                      </code>
                      <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                        GMT +5:30
                      </span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-1agdyil">
                <div className="framer-6ublu5" data-framer-name="Address" style={{"opacity":"1","transform":"none"}} data-fx="framer-6ublu5">
                  <div className="framer-1asqhi2" data-framer-name="Office" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <p className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                      BASED IN
                    </p>
                  </div>
                  <div className="framer-19xxtt7" data-framer-name="Address" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <p className="framer-text framer-styles-preset-xmagph" data-styles-preset="VwfBK25qp">
                      <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                        {profile.location}
                      </span>
                      <br className="framer-text" />
                      <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                        Working remotely
                      </span>
                      <br className="framer-text" />
                      <code className="framer-text">
                        <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                          with teams worldwide
                        </span>
                        <br className="framer-text" />
                      </code>
                      <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                        GMT +5:30
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="framer-geg2ge" data-framer-name="Navigation">
            <div className="framer-18xwjzm" data-framer-name="Line">
              <div className="ssr-variant hidden-fqooh hidden-acnwf">
                <div className="framer-gn0tiu-container">
                  <div className="framer-6Hiio framer-1t1igws framer-v-1t1igws" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":true}"}>
                    <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} />
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-1agdyil">
                <div className="framer-gn0tiu-container">
                  <div className="framer-6Hiio framer-1t1igws framer-v-1b21jq" data-framer-name="End" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":true}"}>
                    <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} />
                  </div>
                </div>
              </div>
            </div>
            <div className="framer-8xnkz2" data-framer-name="Container">
              <div className="framer-1s6aksq" data-framer-name="Menu">
                <div className="ssr-variant hidden-fqooh hidden-acnwf">
                  <div className="framer-10178gn-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-10178gn-container">
                    <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" href="/" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          HOME
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          HOME
                        </p>
                      </div>
                      <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          HOME
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="ssr-variant hidden-1agdyil">
                  <div className="framer-10178gn-container" style={{"opacity":"1","transform":"none"}} data-fx="framer-10178gn-container">
                    <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" href="/" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          HOME
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          HOME
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="ssr-variant hidden-fqooh hidden-acnwf">
                  <div className="framer-1tjztsx-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-1tjztsx-container">
                    <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" href="/work" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          WORK
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          WORK
                        </p>
                      </div>
                      <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          WORK
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="ssr-variant hidden-1agdyil">
                  <div className="framer-1tjztsx-container" style={{"opacity":"1","transform":"none"}} data-fx="framer-1tjztsx-container">
                    <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" href="/work" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          WORK
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          WORK
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="ssr-variant hidden-fqooh hidden-acnwf">
                  <div className="framer-5ba36-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-5ba36-container">
                    <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" href="/#about-me" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          ABOUT
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          ABOUT
                        </p>
                      </div>
                      <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          ABOUT
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="ssr-variant hidden-1agdyil">
                  <div className="framer-5ba36-container" style={{"opacity":"1","transform":"none"}} data-fx="framer-5ba36-container">
                    <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" href="/#about-me" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          ABOUT
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          ABOUT
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="ssr-variant hidden-fqooh hidden-acnwf">
                  <div className="framer-1rqze5n-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-1rqze5n-container">
                    <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" href="/thoughts" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          THOUGHTS
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          THOUGHTS
                        </p>
                      </div>
                      <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          THOUGHTS
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="ssr-variant hidden-1agdyil">
                  <div className="framer-1rqze5n-container" style={{"opacity":"1","transform":"none"}} data-fx="framer-1rqze5n-container">
                    <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" href="/thoughts" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          THOUGHTS
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          THOUGHTS
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="ssr-variant hidden-fqooh hidden-acnwf">
                  <div className="framer-1rqze5n-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="footer-credentials-container">
                    <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" href="/credentials" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          CREDENTIALS
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          CREDENTIALS
                        </p>
                      </div>
                      <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          CREDENTIALS
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="ssr-variant hidden-1agdyil">
                  <div className="framer-1rqze5n-container" style={{"opacity":"1","transform":"none"}} data-fx="footer-credentials-container">
                    <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" href="/credentials" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          CREDENTIALS
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          CREDENTIALS
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="ssr-variant hidden-fqooh hidden-acnwf">
                  <div className="framer-kwnj7k-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-kwnj7k-container">
                    <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" href="/contact" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          CONTACT
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          CONTACT
                        </p>
                      </div>
                      <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          CONTACT
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="ssr-variant hidden-1agdyil">
                  <div className="framer-kwnj7k-container" style={{"opacity":"1","transform":"none"}} data-fx="framer-kwnj7k-container">
                    <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" href="/contact" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          CONTACT
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          CONTACT
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="ssr-variant hidden-fqooh hidden-acnwf">
                  <div className="framer-1b15l63-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-1b15l63-container">
                    <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" href="/privacy-policy" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          PRIVACY POLICY
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          PRIVACY POLICY
                        </p>
                      </div>
                      <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          PRIVACY POLICY
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="ssr-variant hidden-1agdyil">
                  <div className="framer-1b15l63-container" style={{"opacity":"1","transform":"none"}} data-fx="framer-1b15l63-container">
                    <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" href="/privacy-policy" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          PRIVACY POLICY
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          PRIVACY POLICY
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="ssr-variant hidden-fqooh hidden-acnwf">
                  <div className="framer-z5x5c2-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-z5x5c2-container">
                    <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" href="/terms-of-use" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          TERMS OF USE
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          TERMS OF USE
                        </p>
                      </div>
                      <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          TERMS OF USE
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="ssr-variant hidden-1agdyil">
                  <div className="framer-z5x5c2-container" style={{"opacity":"1","transform":"none"}} data-fx="framer-z5x5c2-container">
                    <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" href="/terms-of-use" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          TERMS OF USE
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          TERMS OF USE
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="framer-qj6ryw" data-framer-name="Social">
                <div className="ssr-variant hidden-fqooh hidden-acnwf">
                  <div className="framer-iqvq7m-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-iqvq7m-container">
                    <a className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" {...socialLinkProps("github", profile.socials)} tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          GITHUB
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          GITHUB
                        </p>
                      </div>
                      <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          GITHUB
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="ssr-variant hidden-1agdyil">
                  <div className="framer-iqvq7m-container" style={{"opacity":"1","transform":"none"}} data-fx="framer-iqvq7m-container">
                    <a className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" {...socialLinkProps("github", profile.socials)} tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          GITHUB
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          GITHUB
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="ssr-variant hidden-fqooh hidden-acnwf">
                  <div className="framer-iqvq7m-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-iqvq7m-container">
                    <a className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" {...socialLinkProps("vimeo", profile.socials)} tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          VIMEO
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          VIMEO
                        </p>
                      </div>
                      <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          VIMEO
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="ssr-variant hidden-1agdyil">
                  <div className="framer-iqvq7m-container" style={{"opacity":"1","transform":"none"}} data-fx="framer-iqvq7m-container">
                    <a className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" {...socialLinkProps("vimeo", profile.socials)} tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          VIMEO
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          VIMEO
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="ssr-variant hidden-fqooh hidden-acnwf">
                  <div className="framer-1a0p3lw-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-1a0p3lw-container">
                    <a className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" {...socialLinkProps("youtube", profile.socials)} tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          YOUTUBE
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          YOUTUBE
                        </p>
                      </div>
                      <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          YOUTUBE
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="ssr-variant hidden-1agdyil">
                  <div className="framer-1a0p3lw-container" style={{"opacity":"1","transform":"none"}} data-fx="framer-1a0p3lw-container">
                    <a className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" {...socialLinkProps("youtube", profile.socials)} tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          YOUTUBE
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          YOUTUBE
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="ssr-variant hidden-fqooh hidden-acnwf">
                  <div className="framer-13igkpr-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-13igkpr-container">
                    <a className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" {...socialLinkProps("instagram", profile.socials)} tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          INSTAGRAM
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          INSTAGRAM
                        </p>
                      </div>
                      <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          INSTAGRAM
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="ssr-variant hidden-1agdyil">
                  <div className="framer-13igkpr-container" style={{"opacity":"1","transform":"none"}} data-fx="framer-13igkpr-container">
                    <a className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" {...socialLinkProps("instagram", profile.socials)} tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          INSTAGRAM
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          INSTAGRAM
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="ssr-variant hidden-fqooh hidden-acnwf">
                  <div className="framer-1e9y5wi-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-1e9y5wi-container">
                    <a className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" {...socialLinkProps("x", profile.socials)} tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          X (Twitter)
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          X (Twitter)
                        </p>
                      </div>
                      <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          X (Twitter)
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="ssr-variant hidden-1agdyil">
                  <div className="framer-1e9y5wi-container" style={{"opacity":"1","transform":"none"}} data-fx="framer-1e9y5wi-container">
                    <a className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" {...socialLinkProps("x", profile.socials)} tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          X (Twitter)
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          X (Twitter)
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="ssr-variant hidden-fqooh hidden-acnwf">
                  <div className="framer-1yabvot-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-1yabvot-container">
                    <a className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" {...socialLinkProps("linkedin", profile.socials)} tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          LINKEDIN
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          LINKEDIN
                        </p>
                      </div>
                      <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          LINKEDIN
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="ssr-variant hidden-1agdyil">
                  <div className="framer-1yabvot-container" style={{"opacity":"1","transform":"none"}} data-fx="framer-1yabvot-container">
                    <a className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" {...socialLinkProps("linkedin", profile.socials)} tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          LINKEDIN
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          LINKEDIN
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="ssr-variant hidden-fqooh hidden-acnwf">
                  <div className="framer-1k7dhrd-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-1k7dhrd-container">
                    <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" href="/404" prefetch={false} tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          404
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          404
                        </p>
                      </div>
                      <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          404
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="ssr-variant hidden-1agdyil">
                  <div className="framer-1k7dhrd-container" style={{"opacity":"1","transform":"none"}} data-fx="framer-1k7dhrd-container">
                    <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" href="/404" prefetch={false} tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                      <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                      <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          404
                        </p>
                      </div>
                      <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                          404
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="framer-1wknc4z" data-framer-name="Bottom">
        <div className="framer-1c0kqur" data-framer-name="Large Text">
          <div className="ssr-variant hidden-fqooh hidden-acnwf">
            <svg className="framer-hzjire" data-framer-component-type="RichTextContainer" viewBox="0 0 1973.4614667978788 327" style={{"willChange":"transform","opacity":"0","transform":"translateY(210px)"}} data-fx="framer-hzjire">
              <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
                <p style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"409.14351851851853px","--framer-font-weight":"700","--framer-letter-spacing":"-0.08em","--framer-line-height":"0.8em","--framer-text-alignment":"left","--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                  {profile.wordmark.toUpperCase()}
                </p>
              </foreignObject>
            </svg>
          </div>
          <div className="ssr-variant hidden-1agdyil">
            <svg className="framer-hzjire" data-framer-component-type="RichTextContainer" viewBox="0 0 1973.4614667978788 327" style={{"opacity":"1","transform":"none"}} data-fx="framer-hzjire">
              <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
                <p style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"409.14351851851853px","--framer-font-weight":"700","--framer-letter-spacing":"-0.08em","--framer-line-height":"0.8em","--framer-text-alignment":"left","--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                  {profile.wordmark.toUpperCase()}
                </p>
              </foreignObject>
            </svg>
          </div>
        </div>
        <div className="framer-1gzmnfn" data-framer-name="Copyright">
          <div className="framer-1r9jke7" data-border="true" data-framer-name="Content">
            <div className="framer-1jasyw1" data-framer-name="Copyright">
              <div className="framer-1n4rgvz-container" data-framer-appear-id="1n4rgvz" style={{"opacity":"0.001","transform":"translateX(330px)"}}>
                <footer style={{"color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":"600","letterSpacing":"-0.03em","lineHeight":"1.3em","width":"max-content","position":"relative"}} role="contentinfo" aria-label="Copyright notice">
                  {`© ${new Date().getFullYear()} ${profile.name}. All work, all rights.`}
                </footer>
              </div>
            </div>
            <div className="ssr-variant hidden-fqooh">
              <div className="framer-111c5o8-container" style={{"transform":"translate(-50%, -50%)"}}>
                <div className="ssr-variant hidden-acnwf">
                  <a role="button" aria-label="Button" className="framer-SI9Nz framer-10gtjpf framer-v-10gtjpf framer-z8shlp" data-framer-name="Desktop" data-highlight="true" tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}}>
                    <svg className="framer-P6wnT framer-1k29spm" role="presentation" viewBox="0 0 16 16" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                      <path d="M 0 5.079 L 13.786 5.079 M 8.862 10.158 L 13.786 5.079 L 8.862 0" fill="transparent" height="10.157894736842103px" id="T12_Sii3G" stroke="var(--3gcdfe, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))" strokeDasharray="27.934078216552734 27.934078216552734" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.73" transform="translate(1 3) rotate(-90 6.893 5.079)" width="13.785714285714278px" strokeDashoffset="27.90614413833618" />
                    </svg>
                  </a>
                </div>
                <div className="ssr-variant hidden-1agdyil">
                  <a role="button" aria-label="Button" className="framer-SI9Nz framer-10gtjpf framer-v-sznv34 framer-z8shlp" data-framer-name="Phone" data-highlight="true" tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}}>
                    <svg className="framer-P6wnT framer-1k29spm" role="presentation" viewBox="0 0 16 16" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                      <path d="M 0 5.079 L 13.786 5.079 M 8.862 10.158 L 13.786 5.079 L 8.862 0" fill="transparent" height="10.157894736842103px" id="T12_Sii3G" stroke="var(--3gcdfe, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))" strokeDasharray="27.934078216552734 27.934078216552734" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.73" transform="translate(1 3) rotate(-90 6.893 5.079)" width="13.785714285714278px" strokeDashoffset="27.90614413833618" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            <div className="ssr-variant hidden-acnwf hidden-1agdyil">
              <div className="framer-111c5o8-container">
                <a role="button" aria-label="Button" className="framer-SI9Nz framer-10gtjpf framer-v-sznv34 framer-z8shlp" data-framer-name="Phone" data-highlight="true" tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}}>
                  <svg className="framer-P6wnT framer-1k29spm" role="presentation" viewBox="0 0 16 16" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                    <path d="M 0 5.079 L 13.786 5.079 M 8.862 10.158 L 13.786 5.079 L 8.862 0" fill="transparent" height="10.157894736842103px" id="T12_Sii3G" stroke="var(--3gcdfe, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))" strokeDasharray="27.934078216552734 27.934078216552734" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.73" transform="translate(1 3) rotate(-90 6.893 5.079)" width="13.785714285714278px" strokeDashoffset="27.90614413833618" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="framer-18zdr70" data-framer-name="Creator">
              <div className="framer-1d3mi44-container" data-framer-appear-id="1d3mi44" style={{"opacity":"0.001","transform":"translateX(-240px)"}}>
                <a {...socialLinkProps("github", profile.socials)} style={{"position":"relative","width":"100%","height":"100%","display":"flex","alignItems":"center","justifyContent":"flex-start","gap":"0","padding":"0px 0px","background":"rgba(255, 255, 255, 0)","color":"inherit","boxSizing":"border-box","overflow":"hidden","userSelect":"none","textDecoration":"none","cursor":"pointer","backgroundColor":"rgba(255, 255, 255, 0)"}} role="link" aria-label={`Built by ${profile.name}: GitHub profile (opens in a new tab)`}>
                  <p style={{"minWidth":"max-content","whiteSpace":"nowrap","margin":"0","fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":"600","letterSpacing":"-0.05em","lineHeight":"1","color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","display":"flex","alignItems":"center"}}>
                    {`Built by ${profile.name}`}
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
