/**
 * @file HeroDesktop.tsx
 * @description Hero section — desktop layout (>= 1200px).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-07
 */

import { GrainEffect } from "@/components/effects/GrainEffect";
import { Media } from "@/components/media/Media";
import { Chars } from "@/components/framer/Words";
import { getHomeData, toImage } from "@/content/site";
import { preloadLayoutImage } from "@/lib/preload-image";

/**
 * Hero section — desktop layout (>= 1200px).
 *
 * The markup is a faithful port of the original layout; class names are
 * stable hashes that map onto `src/styles/framer/framer.css`. Animated
 * elements are tagged with `data-fx*` attributes which the client-side
 * effects runtime (`src/lib/fx`) reads to drive motion.
 *
 * @returns {React.JSX.Element} The rendered markup.
 */
export async function HeroDesktop(): Promise<React.JSX.Element> {
  const { profile, home } = await getHomeData();
  // The portrait is the largest paint: fetch it with the stylesheets, on desktop screens only.
  preloadLayoutImage(toImage(profile.portraits.hero).src, "desktop");
  return (
    <section className="framer-1ib275q" data-framer-name="Hero">
      <div className="framer-17e6i3a" data-framer-name="SEO H1 (hidden)" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
        <h1 dir="auto" style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-weight":"700","--framer-text-color":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a)"}} className="framer-text">
          {`${profile.name} — ${profile.role}`}
        </h1>
      </div>
      <div className="framer-1ylnq0o" data-framer-name="Headline Trigger" id="headline-trigger" />
      <div className="framer-13yhu7d-container" data-framer-appear-id="13yhu7d" data-framer-name="Hero Image" style={{"willChange":"transform","opacity":"0.001","transform":"scale(1.3)"}} data-fx="framer-13yhu7d-container">
        <Media
          autoPlay={true}
          backgroundColor="var(--token-88d5059b-bc5d-4e0a-ad79-b21e9a2c4948, rgb(0, 0, 0))"
          captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"24px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
          captionMaxWidth={250}
          controls={false}
          disableHover={true}
          hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
          // The owner's hero is usually a 4:5 portrait. Covering the whole screen
          // zoomed it in, so it fills the height and sits on the right, leaving
          // the left dark for the giant name, as in the template's landscape
          // photo. A wider photo is cropped from the left instead.
          image={{ ...toImage(profile.portraits.hero, `Portrait of ${profile.name}`), positionX: "right" }}
          imageFilters={{"brightness":100,"grayscale":0}}
          loop={true}
          mediaType="image"
          muted={true}
          objectFit="fit-height"
          overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
          playInCanvas={true}
          radius={0}
          reveal={{"direction":"right","enable":false,"replay":false,"start":"center","trigger":"inView"}}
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
      <div className="framer-1ldlmy1-container" data-framer-name="Grain Effect">
        <GrainEffect opacity={0.05} />
      </div>
      <svg className="framer-wzdd9m hidden-1qb745e hidden-1804j3v" data-framer-name="Explore Tag" data-framer-component-type="RichTextContainer" viewBox="0 0 1394.3657407407406 409" style={{"willChange":"transform","opacity":"0.06","transform":"none"}} data-fx="framer-wzdd9m">
        <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(0.9)" style={{"overflow":"visible","transformOrigin":"center center"}}>
          <p style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"409.14351851851853px","--framer-font-weight":"700","--framer-letter-spacing":"-0.04em","--framer-line-height":"1em","--framer-text-alignment":"center","--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}} className="framer-text">
            explore
          </p>
        </foreignObject>
      </svg>
      <div className="framer-1d050d4" data-framer-name="Row 1">
        <div className="framer-18xmyok hidden-1804j3v" data-framer-name="Headline 1">
          <svg className="framer-8i69wj" data-framer-appear-id="8i69wj" data-framer-name="Large Text 1" data-framer-component-type="RichTextContainer" viewBox="0 0 851.8842344418055 327" style={{"willChange":"transform","opacity":"1","transform":"translateX(1200px)"}} data-fx="framer-8i69wj">
            <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
              <p style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"409.14351851851853px","--framer-font-weight":"700","--framer-letter-spacing":"-0.08em","--framer-line-height":"0.8em","--framer-text-alignment":"left","--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} className="framer-text">
                {profile.heroLetters[0]}
              </p>
            </foreignObject>
          </svg>
        </div>
        <div className="framer-zkk6co hidden-1qb745e hidden-1804j3v" data-framer-name="spacer" />
        <div className="framer-oqaue3" data-framer-name="Message">
          <div className="framer-4d57d7" data-framer-name="Content">
            <div className="framer-1501hkt" data-framer-name="Lines">
              <svg className="framer-sqsk2g" data-framer-appear-id="sqsk2g" data-framer-name="Line 1" data-framer-component-type="RichTextContainer" viewBox="0 0 441.3502621568829 62" style={{"willChange":"transform","opacity":"1","transform":"translateX(-1000px)"}} data-fx="framer-sqsk2g">
                <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
                  <p style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"62.14660224118433px","--framer-font-weight":"700","--framer-letter-spacing":"-0.07em","--framer-line-height":"100%","--framer-text-alignment":"left","--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))","--framer-text-transform":"uppercase"}} className="framer-text">
                    {home.hero.slogan[0]}
                  </p>
                </foreignObject>
              </svg>
              <svg className="framer-1g1tfa" data-framer-appear-id="1g1tfa" data-framer-name="Line 2" data-framer-component-type="RichTextContainer" viewBox="0 0 443.0399872857387 72" style={{"willChange":"transform","opacity":"1","transform":"translateX(1200px)"}} data-fx="framer-1g1tfa">
                <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
                  <p style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"71.99981836769538px","--framer-font-weight":"700","--framer-letter-spacing":"-0.07em","--framer-line-height":"100%","--framer-text-alignment":"left","--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","--framer-text-transform":"uppercase"}} className="framer-text">
                    {home.hero.slogan[1]}
                  </p>
                </foreignObject>
              </svg>
              <svg className="framer-v9rp7p" data-framer-appear-id="v9rp7p" data-framer-name="Line 3" data-framer-component-type="RichTextContainer" viewBox="0 0 442.522327010964 50" style={{"willChange":"transform","opacity":"1","transform":"translateX(-1200px)"}} data-fx="framer-v9rp7p">
                <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
                  <p style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"50.31895729948508px","--framer-font-weight":"700","--framer-letter-spacing":"-0.07em","--framer-line-height":"100%","--framer-text-alignment":"left","--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","--framer-text-transform":"uppercase"}} className="framer-text">
                    {home.hero.slogan[2]}
                  </p>
                </foreignObject>
              </svg>
            </div>
            <div className="framer-1728rix" data-framer-name="Author" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-1728rix">
              <div className="framer-9beery-container" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-9beery-container">
                <div className="framer-6Hiio framer-1t1igws framer-v-1t1igws" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":true}"}>
                  <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                </div>
              </div>
              <div className="framer-15flkle" data-framer-name="Author ">
                <div className="framer-1ntx5sg" data-framer-name="Name" data-framer-component-type="RichTextContainer" style={{"justifyContent":"flex-end","transform":"none"}} data-fx="framer-1ntx5sg">
                  <p className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" dir="auto" style={{"--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}}>
                    <Chars text={profile.name} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  </p>
                </div>
                <div className="framer-uxjk5g" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"justifyContent":"flex-end","transform":"none"}} data-fx="framer-uxjk5g">
                  <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" dir="auto" style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                    <Chars text={profile.role.toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(5px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="framer-gitvi1" data-framer-name="Row 2">
        <div className="framer-1ccj5yi" data-framer-name="Decoration 1" style={{"opacity":"1","transform":"none"}} data-fx="framer-1ccj5yi">
          <div className="framer-67nzue" data-framer-name="Column 1">
            <div className="framer-5dhyg2">
              <div className="framer-15zvhoq" data-framer-appear-id="15zvhoq" data-framer-name="Line 2" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"1","transform":"translateY(110px)"}} data-fx="framer-15zvhoq">
                <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                  {home.hero.phases[0]?.number ?? ""}
                </p>
              </div>
            </div>
            <div className="framer-1fhpybl-container" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-1fhpybl-container">
              <div className="framer-6Hiio framer-1t1igws framer-v-1t1igws" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":true}"}>
                <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
              </div>
            </div>
            <div className="framer-1ailz7n" data-framer-name="Label">
              <div className="framer-1n0wmvv" data-framer-appear-id="1n0wmvv" data-framer-name="Line 1" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"1","transform":"translateX(-160px)"}} data-fx="framer-1n0wmvv">
                <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--token-318b8694-5b1d-4208-812f-d098aa4fde1d, rgb(204, 204, 204))"}}>
                  PHASE/
                  <span style={{"--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} className="framer-text">
                    {(home.hero.phases[0]?.label ?? "").toUpperCase()}
                  </span>
                </p>
              </div>
            </div>
            <div className="framer-fqd6eh" data-framer-appear-id="fqd6eh" data-framer-name="Lines" style={{"willChange":"transform","opacity":"1","transform":"translateX(240px)"}} data-fx="framer-fqd6eh">
              <div className="framer-1u3y9vb" data-framer-name="Line 1" style={{"opacity":"1","transform":"none"}} data-fx="framer-1u3y9vb" />
              <div className="framer-y9y1db" data-framer-name="Line 2" />
              <div className="framer-1jqz58g" data-framer-name="Line 2" />
              <div className="framer-11v9dk7" data-framer-name="Line 2" />
            </div>
          </div>
          <div className="framer-13ja5rw" data-framer-name="Column 2">
            <div className="framer-dbujc1">
              <div className="framer-1d8qyp9" data-framer-appear-id="1d8qyp9" data-framer-name="Line 2" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"1","transform":"translateY(110px)"}} data-fx="framer-1d8qyp9">
                <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                  {home.hero.phases[1]?.number ?? ""}
                </p>
              </div>
            </div>
            <div className="framer-1qpighl-container" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-1qpighl-container">
              <div className="framer-6Hiio framer-1t1igws framer-v-1t1igws" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":true}"}>
                <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
              </div>
            </div>
            <div className="framer-ujrbs3" data-framer-name="Label">
              <div className="framer-rzim3s" data-framer-appear-id="rzim3s" data-framer-name="Line 1" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"1","transform":"translateX(-160px)"}} data-fx="framer-rzim3s">
                <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--token-318b8694-5b1d-4208-812f-d098aa4fde1d, rgb(204, 204, 204))"}}>
                  PHASE/
                  <span style={{"--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} className="framer-text">
                    {(home.hero.phases[1]?.label ?? "").toUpperCase()}
                  </span>
                </p>
              </div>
            </div>
            <div className="framer-194tscx" data-framer-appear-id="194tscx" data-framer-name="Lines" style={{"willChange":"transform","opacity":"1","transform":"translateX(240px)"}} data-fx="framer-194tscx">
              <div className="framer-1ghygew" data-framer-name="Line 1" style={{"opacity":"1","transform":"none"}} data-fx="framer-1ghygew" />
              <div className="framer-14si0j1" data-framer-name="Line 2" />
              <div className="framer-n2ls1i" data-framer-name="Line 2" />
              <div className="framer-1o14dax" data-framer-name="Line 2" />
            </div>
          </div>
        </div>
        <div className="framer-1spb8r7 hidden-1804j3v" data-framer-name="Headline 2">
          <svg className="framer-fafui1" data-framer-appear-id="fafui1" data-framer-name="Large Text 2" data-framer-component-type="RichTextContainer" viewBox="0 0 384.3430179522899 327" style={{"willChange":"transform","opacity":"1","transform":"translateY(-500px)"}} data-fx="framer-fafui1">
            <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
              <p style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"409.14351851851853px","--framer-font-weight":"700","--framer-letter-spacing":"-0.08em","--framer-line-height":"0.8em","--framer-text-alignment":"center","--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} className="framer-text">
                {profile.heroLetters[1]}
              </p>
            </foreignObject>
          </svg>
        </div>
        <div className="framer-i7vuds" data-framer-name="Decoration 2" style={{"opacity":"1","transform":"none"}} data-fx="framer-i7vuds">
          <div className="framer-1pdzu6a" data-framer-name="Column 3">
            <div className="framer-1qsa8jw">
              <div className="framer-mg4vty" data-framer-appear-id="mg4vty" data-framer-name="Line" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"1","transform":"translateY(110px)"}} data-fx="framer-mg4vty">
                <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                  {home.hero.phases[2]?.number ?? ""}
                </p>
              </div>
            </div>
            <div className="framer-17qchln-container" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-17qchln-container">
              <div className="framer-6Hiio framer-1t1igws framer-v-1t1igws" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":true}"}>
                <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
              </div>
            </div>
            <div className="framer-48oir" data-framer-name="Label 3">
              <div className="framer-18vmy9g" data-framer-appear-id="18vmy9g" data-framer-name="Line 1" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"1","transform":"translateX(-160px)"}} data-fx="framer-18vmy9g">
                <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--token-318b8694-5b1d-4208-812f-d098aa4fde1d, rgb(204, 204, 204))"}}>
                  PHASE/
                  <span style={{"--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} className="framer-text">
                    {(home.hero.phases[2]?.label ?? "").toUpperCase()}
                  </span>
                </p>
              </div>
            </div>
            <div className="framer-1i84pq6" data-framer-appear-id="1i84pq6" data-framer-name="Lines" style={{"willChange":"transform","opacity":"1","transform":"translateX(240px)"}} data-fx="framer-1i84pq6">
              <div className="framer-1rnsyze" data-framer-name="Line 1" style={{"opacity":"1","transform":"none"}} data-fx="framer-1rnsyze" />
              <div className="framer-naq4a6" data-framer-name="Line 2" />
              <div className="framer-1p14l70" data-framer-name="Line 2" />
              <div className="framer-nyggiz" data-framer-name="Line 2" />
            </div>
          </div>
          <div className="framer-1knelpr" data-framer-name="Column 4">
            <div className="framer-4owgxw">
              <div className="framer-1toz8ht" data-framer-appear-id="1toz8ht" data-framer-name="Line 2" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"1","transform":"translateY(110px)"}} data-fx="framer-1toz8ht">
                <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                  {home.hero.phases[3]?.number ?? ""}
                </p>
              </div>
            </div>
            <div className="framer-emrr0q-container" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-emrr0q-container">
              <div className="framer-6Hiio framer-1t1igws framer-v-1t1igws" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":true}"}>
                <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
              </div>
            </div>
            <div className="framer-1upmcpw" data-framer-name="Label">
              <div className="framer-81hl4" data-framer-appear-id="81hl4" data-framer-name="Line" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"1","transform":"translateX(-160px)"}} data-fx="framer-81hl4">
                <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}}>
                  <span style={{"--framer-text-color":"var(--token-318b8694-5b1d-4208-812f-d098aa4fde1d, rgb(204, 204, 204))"}} className="framer-text">
                    PHASE/
                  </span>
                  {(home.hero.phases[3]?.label ?? "").toUpperCase()}
                </p>
              </div>
            </div>
            <div className="framer-l8kjau" data-framer-appear-id="l8kjau" data-framer-name="Lines" style={{"willChange":"transform","opacity":"1","transform":"translateX(240px)"}} data-fx="framer-l8kjau">
              <div className="framer-1aq2gyk" data-framer-name="Line 1" style={{"opacity":"1","transform":"none"}} data-fx="framer-1aq2gyk" />
              <div className="framer-z18cgi" data-framer-name="Line 2" />
              <div className="framer-1hs500i" data-framer-name="Line 2" />
              <div className="framer-hf05sm" data-framer-name="Line 2" />
            </div>
          </div>
        </div>
      </div>
      <div className="framer-19c10jn hidden-1804j3v" data-framer-name="Row 3">
        <div className="framer-1ylqahw">
          <div className="framer-1u8zrcf" data-framer-name="Kicker" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-1u8zrcf">
            <div className="framer-6pfaea" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-6pfaea">
              <div className="framer-djz8m8" data-framer-appear-id="djz8m8" data-framer-name="Start Year" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"1","transform":"translateY(120px)"}} data-fx="framer-djz8m8">
                <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                  {home.hero.indexLabel}
                </p>
              </div>
              <div className="framer-123q0bb" data-framer-appear-id="123q0bb" data-framer-name="End Year" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"1","transform":"translateY(110px)"}} data-fx="framer-123q0bb">
                <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}}>
                  {home.hero.year}
                </p>
              </div>
            </div>
          </div>
          <div className="framer-quijk2" data-framer-name="Headline 3">
            <div className="framer-1ogrfhq-container" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-1ogrfhq-container">
              <div className="framer-6Hiio framer-1t1igws framer-v-1t1igws" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":true}"}>
                <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
              </div>
            </div>
          </div>
          <div className="framer-43hlq0" data-framer-name="Skill List">
            <div className="framer-1jrknt0" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-1jrknt0">
              <p className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" dir="auto" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                <Chars text={(home.hero.disciplines[0] ?? "").toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(0px) scale(1) rotate(0deg) rotateX(0deg) rotateY(90deg) skewX(0deg) skewY(0deg)"}} />
              </p>
            </div>
            <div className="framer-1agnqjs" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-1agnqjs">
              <p className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" dir="auto" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                <Chars text={(home.hero.disciplines[1] ?? "").toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(0px) scale(1) rotate(0deg) rotateX(0deg) rotateY(90deg) skewX(0deg) skewY(0deg)"}} />
              </p>
            </div>
            <div className="framer-2wo071" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-2wo071">
              <p className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" dir="auto" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                <Chars text={(home.hero.disciplines[2] ?? "").toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(0px) scale(1) rotate(0deg) rotateX(0deg) rotateY(90deg) skewX(0deg) skewY(0deg)"}} />
              </p>
            </div>
            <div className="framer-wtmz7f" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-wtmz7f">
              <p className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" dir="auto" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                <Chars text={(home.hero.disciplines[3] ?? "").toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(0px) scale(1) rotate(0deg) rotateX(0deg) rotateY(90deg) skewX(0deg) skewY(0deg)"}} />
              </p>
            </div>
            <div className="framer-1lcx43v" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-1lcx43v">
              <p className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" dir="auto" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                <Chars text={(home.hero.disciplines[4] ?? "").toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(0px) scale(1) rotate(0deg) rotateX(0deg) rotateY(90deg) skewX(0deg) skewY(0deg)"}} />
              </p>
            </div>
          </div>
          <div className="framer-wwssww hidden-1qb745e" data-framer-name="spacer" />
        </div>
        <div className="framer-9a70yn" data-framer-name="Headline 3">
          <svg className="framer-h7qxhe" data-framer-appear-id="h7qxhe" data-framer-name="Large Text 3" data-framer-component-type="RichTextContainer" viewBox="0 0 808.7772361687058 327" style={{"willChange":"transform","opacity":"1","transform":"translateX(-1200px)"}} data-fx="framer-h7qxhe">
            <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
              <p style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"409.14351851851853px","--framer-font-weight":"700","--framer-letter-spacing":"-0.08em","--framer-line-height":"0.8em","--framer-text-alignment":"right","--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} className="framer-text">
                {profile.heroLetters[2]}
              </p>
            </foreignObject>
          </svg>
        </div>
      </div>
    </section>
  );
}
