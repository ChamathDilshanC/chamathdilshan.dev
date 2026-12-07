/**
 * @file CreativePhilosophyTablet.tsx
 * @description Creative Philosophy section — tablet layout (810px – 1199.98px).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-07
 */

import { Chars, Words } from "@/components/framer/Words";
import { getHomeData, toImage } from "@/content/site";
import { optimizedImage } from "@/lib/media";

/**
 * Creative Philosophy section — tablet layout (810px – 1199.98px).
 *
 * The markup is a faithful port of the original layout; class names are
 * stable hashes that map onto `src/styles/framer/framer.css`. Animated
 * elements are tagged with `data-fx*` attributes which the client-side
 * effects runtime (`src/lib/fx`) reads to drive motion.
 *
 * @returns {React.JSX.Element} The rendered markup.
 */
export async function CreativePhilosophyTablet(): Promise<React.JSX.Element> {
  const { profile, home } = await getHomeData();
  // The original's centre graphic is template art: show the owner's logo instead (CMS brand logo, else the bundled wordmark).
  const emblem = profile.brand.logo ? toImage(profile.brand.logo, profile.name) : { src: "/images/brand/logo.png", alt: profile.name };
  return (
    <section className="framer-ad2ijs" data-framer-name="Creative Philosophy">
      <div className="framer-1er9ttt" data-framer-name="Top">
        <div className="framer-tohoxv" data-framer-name="Text Blocks">
          <div className="framer-1xsemxw" data-framer-name="Left Text Block">
            <div className="framer-ygycx6" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-ygycx6">
              <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-alignment":"center"}}>
                <span style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} className="framer-text">
                  <Chars text={home.emblem.left.body} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(130px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </span>
                <br className="framer-text" />
                <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                  <Chars text={home.emblem.left.emphasis} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(130px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </span>
              </h4>
            </div>
          </div>
          <div className="framer-yhcxop" data-framer-name="Rabbit">
            <div className="framer-cpxzkh" data-framer-name="Graphic Static" style={{"willChange":"transform","opacity":"0","transform":"scale(0.4)"}} data-fx="framer-cpxzkh">
              <div style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0"}} data-framer-background-image-wrapper="true">
                {emblem.src ? <img loading="lazy" decoding="async" width="143" height="269" src={optimizedImage(emblem.src, 600)} alt={emblem.alt} style={{"display":"block","width":"100%","height":"100%","borderRadius":"inherit","cornerShape":"inherit","objectPosition":"center","objectFit":"contain"}} /> : null}
              </div>
            </div>
            <div className="framer-1ms0q0v-container" data-framer-name="Circular Text Animation" style={{"opacity":"0.6","transform":"none"}} data-fx="framer-1ms0q0v-container">
              <svg className="transform-origin-center-center" style={{"width":"100%","height":"100%","transformOrigin":"center"}} viewBox="0 0 100 100" overflow="visible">
                <path id="curve-wnxkz4" d="M 0 50 L 0 50 A 1 1 0 0 1 100 50 L 100 50 L 100 50 A 1 1 0 0 1 0 50 L 0 50" strokeWidth="none" fill="transparent" />
                <text>
                  <textPath href="#curve-wnxkz4" startOffset="0" dominantBaseline="central" style={{"letterSpacing":"0.03em","fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"20px","fontStyle":"normal","fontWeight":"600","lineHeight":"1em","fill":"var(--token-318b8694-5b1d-4208-812f-d098aa4fde1d, rgb(204, 204, 204))"}}>
                    {home.emblem.ring.toUpperCase()}
                  </textPath>
                </text>
              </svg>
            </div>
          </div>
          <div className="framer-1e8qwq0" data-framer-name="Right Text Block">
            <div className="framer-1dlfddg" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1dlfddg">
              <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-alignment":"center"}}>
                <span style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} className="framer-text">
                  <Chars text={home.emblem.right.body} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(-130px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </span>
                <br className="framer-text" />
                <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                  <Chars text={home.emblem.right.emphasis} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(-130px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </span>
              </h4>
            </div>
          </div>
        </div>
      </div>
      <div className="framer-1hplidj" data-framer-name="Bottom">
        <div className="framer-zhjd53" data-framer-name="Header">
          <svg className="framer-2kwrtv" data-framer-name="Large Text" data-framer-component-type="RichTextContainer" viewBox="0 0 976.8524736920634 200" style={{"willChange":"transform","opacity":"0","transform":"perspective(1200px) translateY(-223px)"}} data-fx="framer-2kwrtv">
            <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
              <p dir="auto" style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"200px","--framer-font-weight":"700","--framer-letter-spacing":"-0.07em","--framer-line-height":"100%","--framer-text-alignment":"center","--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-text-transform":"uppercase"}} className="framer-text">
                {home.emblem.word}
              </p>
            </foreignObject>
          </svg>
        </div>
        <div className="framer-1y4pub" data-framer-name="Signature">
          <div className="framer-1sflqex" data-framer-name="Content">
            <div className="framer-1qo1lc" data-framer-name="Tag">
              <div className="framer-SrkFn framer-1f23mh4" style={{"willChange":"transform","opacity":"1","transform":"translateX(800px) scale(0)"}} data-fx="framer-1f23mh4" />
              <div className="framer-n9gbq5-container" style={{"transform":"rotate(180deg)"}}>
                <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                  <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} />
                </div>
              </div>
              <div className="framer-pcxipt" data-framer-name="Name" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-pcxipt">
                <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  <Words text={home.emblem.caption} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(-330px) translateY(0px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="framer-jl3b00" data-framer-name="Features">
          <div className="framer-aacjq7" data-framer-name="Cards">
            <div className="framer-159j5v2-container" data-framer-name="Feature Card 1" style={{"willChange":"transform","opacity":"0","transform":"translateY(50px)"}} data-fx="framer-159j5v2-container">
              <div className="framer-cZWXG framer-kUAeW framer-18X1S framer-jpc8xd framer-v-jpc8xd" data-framer-name="Variant 1" style={{"width":"100%"}}>
                <div className="framer-r9ka3e" data-framer-name="Header">
                  <div className="framer-okgozh" data-framer-name="Content">
                    <div className="framer-8eH9W framer-4ljfwv" style={{"--3gcdfe":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                    <div className="framer-w2cbhn" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255)))"}}>
                        {(home.pillars[0]?.title ?? "").toUpperCase()}
                      </p>
                    </div>
                  </div>
                  <div className="framer-13pg5rv-container">
                    <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                      <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
                    </div>
                  </div>
                </div>
                <div className="framer-18z5g8u" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                  <p className="framer-text framer-styles-preset-xmagph" data-styles-preset="VwfBK25qp" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217)))"}}>
                    {home.pillars[0]?.body ?? ""}
                  </p>
                </div>
              </div>
            </div>
            <div className="framer-lgtrmf-container" data-framer-name="Feature Card 2" style={{"willChange":"transform","opacity":"0","transform":"translateY(50px)"}} data-fx="framer-lgtrmf-container">
              <div className="framer-cZWXG framer-kUAeW framer-18X1S framer-jpc8xd framer-v-jpc8xd" data-framer-name="Variant 1" style={{"width":"100%"}}>
                <div className="framer-r9ka3e" data-framer-name="Header">
                  <div className="framer-okgozh" data-framer-name="Content">
                    <div className="framer-9s6Sd framer-4ljfwv" style={{"--3gcdfe":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                    <div className="framer-w2cbhn" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255)))"}}>
                        {(home.pillars[1]?.title ?? "").toUpperCase()}
                      </p>
                    </div>
                  </div>
                  <div className="framer-13pg5rv-container">
                    <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                      <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
                    </div>
                  </div>
                </div>
                <div className="framer-18z5g8u" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                  <p className="framer-text framer-styles-preset-xmagph" data-styles-preset="VwfBK25qp" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217)))"}}>
                    {home.pillars[1]?.body ?? ""}
                  </p>
                </div>
              </div>
            </div>
            <div className="framer-g07xv8-container" data-framer-name="Feature Card 3" style={{"willChange":"transform","opacity":"0","transform":"translateY(50px)"}} data-fx="framer-g07xv8-container">
              <div className="framer-cZWXG framer-kUAeW framer-18X1S framer-jpc8xd framer-v-jpc8xd" data-framer-name="Variant 1" style={{"width":"100%"}}>
                <div className="framer-r9ka3e" data-framer-name="Header">
                  <div className="framer-okgozh" data-framer-name="Content">
                    <div className="framer-htuBC framer-4ljfwv" style={{"--3gcdfe":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                    <div className="framer-w2cbhn" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255)))"}}>
                        {(home.pillars[2]?.title ?? "").toUpperCase()}
                      </p>
                    </div>
                  </div>
                  <div className="framer-13pg5rv-container">
                    <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                      <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
                    </div>
                  </div>
                </div>
                <div className="framer-18z5g8u" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                  <p className="framer-text framer-styles-preset-xmagph" data-styles-preset="VwfBK25qp" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217)))"}}>
                    {home.pillars[2]?.body ?? ""}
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
