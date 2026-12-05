/**
 * @file FeaturedStudyDesktop.tsx
 * @description Featured Study section — desktop layout (>= 1200px).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { Media } from "@/components/media/Media";
import { Chars, Words } from "@/components/framer/Words";
import { galleryImage, getHomeData, orPlaceholder, projectImage, sentences, toImage } from "@/content/site";
import { optimizedImage } from "@/lib/media";

/**
 * Featured Study section — desktop layout (>= 1200px).
 *
 * The markup is a faithful port of the original layout; class names are
 * stable hashes that map onto `src/styles/framer/framer.css`. Animated
 * elements are tagged with `data-fx*` attributes which the client-side
 * effects runtime (`src/lib/fx`) reads to drive motion.
 *
 * @returns {React.JSX.Element} The rendered markup.
 */
export async function FeaturedStudyDesktop(): Promise<React.JSX.Element> {
  const { home, selected } = await getHomeData();
  const placeholders = home.selectedWork.placeholders ?? [];
  const body = sentences(home.selectedWork.body).map((s) => s.toUpperCase());
  return (
    <section className="framer-osy6z0" data-framer-name="Featured Study">
      <div className="framer-u78b9h" data-framer-name="Left">
        <div className="framer-14e3dc6" data-framer-name="Lines">
          <div data-framer-background-image-wrapper="true" style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0","backgroundImage":"url(/patterns/line-horizontal-graphite.svg)","backgroundRepeat":"repeat","backgroundPosition":"left top","border":"0","backgroundSize":"10px auto"}} />
        </div>
        <div className="framer-h6g5xg" data-framer-name="Container">
          <div className="framer-mc2rk7" data-framer-name="Headline">
            <div className="framer-rwugxv" data-framer-name="Artist Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-rwugxv">
              <h2 className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                <Chars text={home.selectedWork.title.join(" ").toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(20px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
              </h2>
            </div>
            <div className="framer-1w9khie" data-framer-name="Mini Text">
              <div className="framer-1m3ctp9" data-framer-name="Made in England Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  {home.selectedWork.label[0].toUpperCase()}
                </p>
              </div>
              <div className="framer-1kfbtyy" data-framer-name="Made in England Text" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" dir="auto" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  {home.selectedWork.label[1].toUpperCase()}
                </p>
              </div>
            </div>
          </div>
          <div className="framer-11a6afa">
            <div className="framer-1pu9n5q-container">
              <div className="framer-6Hiio framer-1t1igws framer-v-1t1igws" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":true}"}>
                <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} />
              </div>
            </div>
            <div className="framer-ezoafm" data-framer-name="Container">
              <div className="framer-xy9vo6" data-framer-name="Editorial Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-xy9vo6">
                <p className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" dir="auto" style={{"--framer-text-alignment":"left"}}>
                  <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                    <Words text={home.selectedWork.statement[0].toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  </span>
                  <br className="framer-text" />
                  <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                    <Words text={home.selectedWork.statement[1].toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                    {" "}
                    <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  </span>
                </p>
              </div>
              <div className="framer-1pkzad" data-framer-name="Editorial Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1pkzad">
                <p className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" dir="auto" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}}>
                  <Words text={body[0]} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  {" "}
                  <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  {" "}
                  <Words text={body[1]} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  {" "}
                  <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="framer-19o7aj9" data-framer-name="Thumbnails">
          <div className="framer-wil4o4-container">
            <div className="framer-iLlmb framer-T1Fbv framer-1gh65sb framer-v-1gh65sb" data-framer-name="Variant 1" style={{"willChange":"transform","opacity":"0","transform":"translateY(110px)"}} data-fx="framer-1gh65sb">
              <div className="framer-yl3kqx" data-framer-name="Image" id="zFJEJGUiR-yl3kqx" style={{"filter":"grayscale(1)","WebkitFilter":"grayscale(1)"}}>
                <div style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0"}} data-framer-background-image-wrapper="true">
                  <img loading="lazy" decoding="async" width="1200" height="1600" src={optimizedImage(orPlaceholder(projectImage(selected[0]), placeholders[0]).src, 1600) || undefined} alt="" style={{"display":"block","width":"100%","height":"100%","borderRadius":"inherit","cornerShape":"inherit","objectPosition":"center","objectFit":"cover"}} />
                </div>
              </div>
              <div className="framer-c2o2az" data-framer-name="Caption" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                  {(selected[0]?.title ?? "").toUpperCase()}
                </p>
              </div>
            </div>
          </div>
          <div className="framer-10ma7mi-container" data-framer-name="Mini Thumbnail 2">
            <div className="framer-iLlmb framer-T1Fbv framer-1gh65sb framer-v-1gh65sb" data-framer-name="Variant 1" style={{"willChange":"transform","opacity":"0","transform":"translateY(110px)"}} data-fx="framer-1gh65sb">
              <div className="framer-yl3kqx" data-framer-name="Image" id="wcdj68aot-yl3kqx" style={{"filter":"grayscale(1)","WebkitFilter":"grayscale(1)"}}>
                <div style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0"}} data-framer-background-image-wrapper="true">
                  <img loading="lazy" decoding="async" width="1600" height="2400" src={optimizedImage(orPlaceholder(projectImage(selected[1]), placeholders[1]).src, 1600) || undefined} alt="" style={{"display":"block","width":"100%","height":"100%","borderRadius":"inherit","cornerShape":"inherit","objectPosition":"center","objectFit":"cover"}} />
                </div>
              </div>
              <div className="framer-c2o2az" data-framer-name="Caption" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                  {(selected[1]?.title ?? "").toUpperCase()}
                </p>
              </div>
            </div>
          </div>
          <div className="framer-gwldp-container" data-framer-name="Mini Thumbnail 3">
            <div className="framer-iLlmb framer-T1Fbv framer-1gh65sb framer-v-1gh65sb" data-framer-name="Variant 1" style={{"willChange":"transform","opacity":"0","transform":"translateY(110px)"}} data-fx="framer-1gh65sb">
              <div className="framer-yl3kqx" data-framer-name="Image" id="kD5F4sXUm-yl3kqx" style={{"filter":"grayscale(1)","WebkitFilter":"grayscale(1)"}}>
                <div style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0"}} data-framer-background-image-wrapper="true">
                  <img loading="lazy" decoding="async" width="2400" height="2400" src={optimizedImage(orPlaceholder(projectImage(selected[2]), placeholders[2]).src, 1600) || undefined} alt="" style={{"display":"block","width":"100%","height":"100%","borderRadius":"inherit","cornerShape":"inherit","objectPosition":"center","objectFit":"cover"}} />
                </div>
              </div>
              <div className="framer-c2o2az" data-framer-name="Caption" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                  {(selected[2]?.title ?? "").toUpperCase()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="framer-bw736a" data-framer-name="Right">
        <div className="framer-bnsp7t" data-framer-name="Image Top">
          <div className="framer-tyqysr-container" data-framer-name="Image Top" style={{"willChange":"transform","opacity":"1","transform":"translateY(-200px)"}} data-fx="framer-tyqysr-container">
            <Media
              autoPlay={true}
              backgroundColor="var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"
              captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"24px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
              captionMaxWidth={250}
              controls={false}
              disableHover={true}
              hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
              image={orPlaceholder(toImage(selected[0]?.cover, selected[0]?.title), placeholders[3])}
              imageFilters={{"brightness":100,"grayscale":0}}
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
        </div>
        <div className="framer-os8ps5" data-framer-name="Image Bottom">
          <div className="framer-nu0g2t-container" data-framer-name="Image Bottom" style={{"willChange":"transform","opacity":"1","transform":"translateY(200px)"}} data-fx="framer-nu0g2t-container">
            <Media
              autoPlay={true}
              backgroundColor="var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"
              captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"24px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
              captionMaxWidth={250}
              controls={false}
              disableHover={true}
              hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
              image={orPlaceholder(galleryImage(selected[0], 0), placeholders[4])}
              imageFilters={{"brightness":100,"grayscale":0}}
              loop={true}
              mediaType="image"
              muted={true}
              objectFit="cover"
              overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
              playInCanvas={true}
              radius={0}
              reveal={{"direction":"split-v","enable":true,"replay":false,"start":"top","trigger":"inView"}}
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
        </div>
        <div className="framer-1fglqqm">
          <div className="framer-12dsu0d" data-framer-name="Connected Text" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-12dsu0d">
            <p className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" style={{"--framer-text-alignment":"center","--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
              <Chars text={selected[0]?.category ? `[${selected[0].category.toUpperCase()}]` : ""} style={{"display":"inline-block","opacity":"0.001","filter":"blur(10px)","transform":"translateX(0px) translateY(0px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
