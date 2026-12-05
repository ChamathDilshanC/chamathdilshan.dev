/**
 * @file ArtistStatementDesktop.tsx
 * @description Artist Statement section — desktop layout (>= 1200px).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { Media } from "@/components/media/Media";
import { Chars, Words } from "@/components/framer/Words";
import { getHomeData, toImage } from "@/content/site";

/**
 * Artist Statement section — desktop layout (>= 1200px).
 *
 * The markup is a faithful port of the original layout; class names are
 * stable hashes that map onto `src/styles/framer/framer.css`. Animated
 * elements are tagged with `data-fx*` attributes which the client-side
 * effects runtime (`src/lib/fx`) reads to drive motion.
 *
 * @returns {React.JSX.Element} The rendered markup.
 */
export async function ArtistStatementDesktop(): Promise<React.JSX.Element> {
  const { home } = await getHomeData();
  return (
    <section className="framer-coqk3h" data-framer-name="Artist Statement">
      <div className="framer-1x2lo9h" data-framer-name="Left">
        <div className="framer-1qxgxvq-container" data-framer-name="Image Top">
          <Media
            autoPlay={true}
            backgroundColor="var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"
            captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"24px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
            captionMaxWidth={250}
            controls={false}
            disableHover={true}
            hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
            image={toImage(home.unknown.image, "")}
            imageFilters={{"brightness":100,"grayscale":100}}
            loop={true}
            mediaType="image"
            muted={true}
            objectFit="cover"
            overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
            playInCanvas={true}
            radius={0}
            reveal={{"direction":"split-v","enable":true,"replay":false,"start":"center","trigger":"inView"}}
            startTime={0}
            subtitle=""
            subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
            subtitleMaxWidth={250}
            textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
            transition={{"delay":0,"duration":1.6,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
            variantId="default"
            videoSourceType="upload"
            videoUrl=""
          />
        </div>
        <div className="framer-t8bbjz-container" data-framer-name="Image Bottom">
          <Media
            autoPlay={true}
            backgroundColor="var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"
            captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"24px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
            captionMaxWidth={250}
            controls={false}
            disableHover={true}
            hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
            image={toImage(home.unknown.secondImage, "")}
            imageFilters={{"brightness":100,"grayscale":0}}
            loop={true}
            mediaType="image"
            muted={true}
            objectFit="cover"
            overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
            playInCanvas={true}
            radius={0}
            reveal={{"direction":"left","enable":false,"replay":false,"start":"center","trigger":"inView"}}
            startTime={0}
            subtitle=""
            subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
            subtitleMaxWidth={250}
            textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
            transition={{"delay":0,"duration":1.6,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
            variantId="default"
            videoSourceType="upload"
            videoUrl=""
          />
        </div>
        <div className="framer-12e6cvp" data-framer-name="Message 1">
          <div className="framer-u4nywi" data-framer-name="Message" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-u4nywi">
            <p className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" dir="auto" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
              <Words text={home.unknown.imageStatement.join(" ").toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
            </p>
          </div>
        </div>
        <div className="framer-1766enr" data-framer-name="Message 2">
          <div className="framer-wmj80s" data-framer-name="Message" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-wmj80s">
            <p className="framer-text framer-styles-preset-10mvyb6" data-styles-preset="qtEwElFg_" dir="auto" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
              <Words text={home.unknown.closingImageStatement.join(" ")} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(-110px) translateY(0px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
            </p>
          </div>
        </div>
        <div className="framer-1xz49jr" data-framer-name="Lines">
          <div data-framer-background-image-wrapper="true" style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0","backgroundImage":"url(/patterns/line-vertical-white.svg)","backgroundRepeat":"repeat","backgroundPosition":"left top","border":"0","backgroundSize":"10px auto"}} />
        </div>
        <div className="framer-17kmgcz" data-framer-name="Flashing Dot" style={{"opacity":"1","transform":"none"}} data-fx="framer-17kmgcz">
          <div data-framer-component-type="SVG" className="framer-17pl8yh" aria-hidden="true" style={{"imageRendering":"pixelated","flexShrink":"0"}}>
            <div className="svgContainer" style={{"width":"100%","height":"100%","aspectRatio":"inherit"}}>
              <svg style={{"width":"100%","height":"100%"}}>
                <use href="#svg61848797_380" />
              </svg>
            </div>
          </div>
        </div>
        <div className="framer-5o8q8k" data-framer-name="Features">
          <div className="framer-1d7ncol" data-framer-name="List" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1d7ncol">
            <p className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" dir="auto">
              <span style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}} className="framer-text">
                <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {(home.unknown.keywords[0] ?? "").toUpperCase()}
                </span>
              </span>
              <br className="framer-text" />
              <span style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}} className="framer-text">
                <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {(home.unknown.keywords[1] ?? "").toUpperCase()}
                </span>
              </span>
              <br className="framer-text" />
              <span style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}} className="framer-text">
                <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {(home.unknown.keywords[2] ?? "").toUpperCase()}
                </span>
              </span>
              <br className="framer-text" />
              <span style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}} className="framer-text">
                <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                  {(home.unknown.keywords[3] ?? "").toUpperCase()}
                </span>
              </span>
            </p>
          </div>
        </div>
      </div>
      <div className="framer-s1uvyk" data-framer-name="Right">
        <div className="framer-rt38li" data-framer-name="Top">
          <div className="framer-1wctkvy" data-framer-name="Headline">
            <div className="framer-1t515an" data-framer-name="Headline 1" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1t515an">
              <p className="framer-text framer-styles-preset-1oxe2wz" data-styles-preset="y3fVLexys" dir="auto" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}}>
                <Words text={home.unknown.titleTop.toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
              </p>
            </div>
            <svg className="framer-1jbsguh" data-framer-name="Headline 2" data-framer-component-type="RichTextContainer" viewBox="0 0 454.2 90" style={{"willChange":"transform","opacity":"0","transform":"rotateX(-180deg)"}} data-fx="framer-1jbsguh">
              <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
                <p dir="auto" style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"90px","--framer-font-weight":"700","--framer-letter-spacing":"-0.08em","--framer-line-height":"100%","--framer-text-alignment":"left","--framer-text-color":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))","--framer-text-transform":"uppercase"}} className="framer-text">
                  {home.unknown.titleBottom.toUpperCase()}
                </p>
              </foreignObject>
            </svg>
            <div className="framer-stk55d-container">
              <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
              </div>
            </div>
            <div className="framer-1i5fs8" data-framer-name="Subtitle">
              <div className="framer-obq4uh" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-obq4uh">
                <p className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" dir="auto" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                  <Chars text={home.unknown.intro} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  {" "}
                  <span style={{"whiteSpace":"nowrap"}} />
                </p>
              </div>
            </div>
          </div>
          <div className="framer-15ho2qn" data-framer-name="Footnote">
            <div className="framer-v3u7jg" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"0","transform":"rotateX(-180deg)"}} data-fx="framer-v3u7jg">
              <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" dir="auto" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                {home.unknown.mono}
              </p>
            </div>
          </div>
        </div>
        <div className="framer-dj84kx" data-framer-name="Bottom">
          <div className="framer-pgw127" data-framer-name="Image" style={{"willChange":"transform","opacity":"0","transform":"translateY(150px)"}} data-fx="framer-pgw127">
            <div className="framer-wm6d9y-container" data-framer-name="Image">
              <Media
                autoPlay={true}
                backgroundColor="var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"
                caption={home.unknown.image.alt}
                captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"16px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                captionMaxWidth={130}
                controls={false}
                disableHover={false}
                hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
                image={toImage(home.unknown.image, "")}
                imageFilters={{"brightness":100,"grayscale":100}}
                loop={true}
                mediaType="image"
                muted={true}
                objectFit="cover"
                overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
                playInCanvas={true}
                radius={0}
                reveal={{"direction":"split-v-2","enable":true,"replay":false,"start":"center","trigger":"inView"}}
                startTime={0}
                subtitle={home.unknown.titleBottom.toUpperCase()}
                subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"10px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                subtitleMaxWidth={150}
                textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                transition={{"delay":0,"duration":1.4,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                variantId="default"
                videoSourceType="upload"
                videoUrl=""
              />
            </div>
            <div className="framer-hguc8i" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-hguc8i">
              <p className="framer-text framer-styles-preset-10mvyb6" data-styles-preset="qtEwElFg_" dir="auto" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}}>
                <Chars text={home.unknown.closingStatement.join(" ").toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
              </p>
            </div>
            <div className="framer-1r9oo3m" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1r9oo3m">
              <p className="framer-text framer-styles-preset-xmagph" data-styles-preset="VwfBK25qp" dir="auto" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}}>
                <Words text={home.unknown.closingMono[0]} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                <br className="framer-text" />
                <Words text={home.unknown.closingMono[1]} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
