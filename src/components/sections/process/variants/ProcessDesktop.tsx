/**
 * @file ProcessDesktop.tsx
 * @description Process section — desktop layout (>= 1200px).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { Media } from "@/components/media/Media";
import { Chars } from "@/components/framer/Words";
import { getHomeData, toImage, toVideoSlot } from "@/content/site";

/**
 * Process section — desktop layout (>= 1200px).
 *
 * The markup is a faithful port of the original layout; class names are
 * stable hashes that map onto `src/styles/framer/framer.css`. Animated
 * elements are tagged with `data-fx*` attributes which the client-side
 * effects runtime (`src/lib/fx`) reads to drive motion.
 *
 * @returns {React.JSX.Element} The rendered markup.
 */
export async function ProcessDesktop(): Promise<React.JSX.Element> {
  const { home } = await getHomeData();
  // "Source — commit log": label, then the dimmed note after the dash.
  const source = home.settle.source.split(/\s+—\s+/);
  return (
    <section className="framer-lherku" data-framer-name="Process">
      <div className="framer-1pcf0c1" data-framer-name="Content">
        <div className="framer-zjoxo1" style={{"opacity":"1","transform":"none"}} data-fx="framer-zjoxo1">
          <div className="framer-1e61wiq" data-framer-name="Label">
            <div className="framer-1xg9jpk" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" dir="auto" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                {home.settle.tag.toUpperCase()}
              </p>
            </div>
          </div>
          <div className="framer-nt05wy">
            <svg className="framer-lisswl" data-framer-name="Title" data-framer-component-type="RichTextContainer" viewBox="0 0 1178.4 240" style={{"willChange":"transform","opacity":"0","transform":"translateY(160px)"}} data-fx="framer-lisswl">
              <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
                <h2 dir="auto" style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"120px","--framer-font-weight":"700","--framer-letter-spacing":"-0.07em","--framer-line-height":"100%","--framer-text-alignment":"center","--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","--framer-text-transform":"uppercase"}} className="framer-text">
                  {home.settle.title[0]}
                  <br className="framer-text" />
                  {home.settle.title[1]}
                </h2>
              </foreignObject>
            </svg>
            <div className="framer-1rh9yv4" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1rh9yv4">
              <p className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" dir="auto" style={{"--framer-text-alignment":"center","--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                <Chars text={home.settle.subline.join(" ")} style={{"display":"inline-block","opacity":"1","transform":"translateX(0px) translateY(70px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
              </p>
            </div>
          </div>
          <div className="framer-1p6p7zq" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" dir="auto" style={{"--framer-text-alignment":"center","--framer-text-color":"var(--token-318b8694-5b1d-4208-812f-d098aa4fde1d, rgb(204, 204, 204))"}}>
              <span style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}} className="framer-text">
                {(source[0] ?? "").toUpperCase()}
              </span>
              {source[1] ? ` — ${source[1].toUpperCase()}` : ""}
            </p>
          </div>
        </div>
        <div className="framer-10ft8wo" data-framer-name="Modules">
          <div className="framer-zisdlf-container" data-framer-name="Module Card 1" style={{"willChange":"transform","opacity":"0","transform":"translateY(102px)"}} data-fx="framer-zisdlf-container">
            <div className="framer-APKZw framer-pFnP9 framer-T1Fbv framer-to2klo framer-v-to2klo" data-framer-name="Desktop" style={{"width":"100%"}}>
              <div className="framer-12z4m73" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255)))"}}>
                  {(home.settle.modules[0]?.label ?? "").toUpperCase()}
                </p>
              </div>
              <div className="framer-2beldf">
                <div className="framer-xbpgc9-container">
                  <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                    <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                  </div>
                </div>
                <div className="framer-egh85m-container">
                  <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                    <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
                  </div>
                </div>
              </div>
              <div className="framer-1izhxfz" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217)))"}}>
                  {home.settle.modules[0]?.text ?? ""}
                </p>
              </div>
            </div>
          </div>
          <div className="framer-1evfnfn-container" data-framer-name="Module Card 2" style={{"willChange":"transform","opacity":"0","transform":"translateY(102px)"}} data-fx="framer-1evfnfn-container">
            <div className="framer-APKZw framer-pFnP9 framer-T1Fbv framer-to2klo framer-v-to2klo" data-framer-name="Desktop" style={{"width":"100%"}}>
              <div className="framer-12z4m73" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255)))"}}>
                  {(home.settle.modules[1]?.label ?? "").toUpperCase()}
                </p>
              </div>
              <div className="framer-2beldf">
                <div className="framer-xbpgc9-container">
                  <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                    <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                  </div>
                </div>
                <div className="framer-egh85m-container">
                  <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                    <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
                  </div>
                </div>
              </div>
              <div className="framer-1izhxfz" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217)))"}}>
                  {home.settle.modules[1]?.text ?? ""}
                </p>
              </div>
            </div>
          </div>
          <div className="framer-1y1p2ip-container" data-framer-name="Module Card 3" style={{"willChange":"transform","opacity":"0","transform":"translateY(102px)"}} data-fx="framer-1y1p2ip-container">
            <div className="framer-APKZw framer-pFnP9 framer-T1Fbv framer-to2klo framer-v-to2klo" data-framer-name="Desktop" style={{"width":"100%"}}>
              <div className="framer-12z4m73" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255)))"}}>
                  {(home.settle.modules[2]?.label ?? "").toUpperCase()}
                </p>
              </div>
              <div className="framer-2beldf">
                <div className="framer-xbpgc9-container">
                  <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                    <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                  </div>
                </div>
                <div className="framer-egh85m-container">
                  <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                    <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
                  </div>
                </div>
              </div>
              <div className="framer-1izhxfz" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217)))"}}>
                  {home.settle.modules[2]?.text ?? ""}
                </p>
              </div>
            </div>
          </div>
          <div className="framer-1t61jeh-container" data-framer-name="Module Card 4" style={{"willChange":"transform","opacity":"0","transform":"translateY(102px)"}} data-fx="framer-1t61jeh-container">
            <div className="framer-APKZw framer-pFnP9 framer-T1Fbv framer-to2klo framer-v-to2klo" data-framer-name="Desktop" style={{"width":"100%"}}>
              <div className="framer-12z4m73" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255)))"}}>
                  {(home.settle.modules[3]?.label ?? "").toUpperCase()}
                </p>
              </div>
              <div className="framer-2beldf">
                <div className="framer-xbpgc9-container">
                  <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                    <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                  </div>
                </div>
                <div className="framer-egh85m-container">
                  <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                    <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
                  </div>
                </div>
              </div>
              <div className="framer-1izhxfz" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217)))"}}>
                  {home.settle.modules[3]?.text ?? ""}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="framer-uxqu4v-container" data-framer-name="BG Image">
        <Media
          autoPlay={true}
          backgroundColor="var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"
          captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"24px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
          captionMaxWidth={250}
          controls={false}
          disableHover={true}
          hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
          image={toImage(home.settle.image, "")}
          imageFilters={{"brightness":100,"grayscale":0}}
          loop={true}
          mediaType="image"
          muted={true}
          objectFit="cover"
          overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
          playInCanvas={true}
          radius={0}
          reveal={{"direction":"bottom","enable":false,"replay":false,"start":"center","trigger":"inView"}}
          startTime={0}
          subtitle=""
          subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
          subtitleMaxWidth={250}
          textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
          transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
          variantId="default"
          videoSourceType="upload"
          videoUrl=""
        />
      </div>
      <div className="framer-1yfq0ng-container hidden-1qb745e hidden-1804j3v" data-framer-name="Video Overlay" style={{"willChange":"transform","opacity":"0","transform":"none"}} data-fx="framer-1yfq0ng-container">
        <Media
          autoPlay={true}
          backgroundColor="var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"
          captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"24px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
          captionMaxWidth={250}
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
          reveal={{"direction":"bottom","enable":false,"replay":false,"start":"center","trigger":"inView"}}
          startTime={0}
          subtitle=""
          subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
          subtitleMaxWidth={250}
          textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
          transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
          variantId="default"
          videoSourceType="upload"
          videoUrl=""
          {...toVideoSlot(home.settle.video, home.settle.image)}
        />
      </div>
    </section>
  );
}
