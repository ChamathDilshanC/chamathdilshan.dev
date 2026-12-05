/**
 * @file ConceptDesktop.tsx
 * @description Concept section — desktop layout (>= 1200px).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { Media } from "@/components/media/Media";
import { Words } from "@/components/framer/Words";
import { getHomeData, toImage, toVideoSlot } from "@/content/site";

/**
 * Concept section — desktop layout (>= 1200px).
 *
 * The markup is a faithful port of the original layout; class names are
 * stable hashes that map onto `src/styles/framer/framer.css`. Animated
 * elements are tagged with `data-fx*` attributes which the client-side
 * effects runtime (`src/lib/fx`) reads to drive motion.
 *
 * @returns {React.JSX.Element} The rendered markup.
 */
export async function ConceptDesktop(): Promise<React.JSX.Element> {
  const { home } = await getHomeData();
  const panelTitle = home.principles.panelTitle.map((w) => w.toUpperCase());
  return (
    <section className="framer-ga6t36" data-framer-name="Concept">
      <div className="framer-1sw7248" data-framer-name="Content">
        <div className="framer-1ssp8jx" data-framer-name="Left">
          <div className="framer-16j4j03-container" data-framer-name="Image">
            <Media
              autoPlay={true}
              backgroundColor="var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"
              captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"24px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
              captionMaxWidth={250}
              controls={false}
              disableHover={true}
              hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
              image={toImage(home.principles.image, "")}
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
          <div className="framer-po1qj3" data-framer-name="Lines">
            <div data-framer-background-image-wrapper="true" style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0","backgroundImage":"url(/patterns/line-horizontal-white.svg)","backgroundRepeat":"repeat","backgroundPosition":"left top","border":"0","backgroundSize":"10px auto"}} />
          </div>
          <div className="framer-m5ndl" data-framer-name="Image Title">
            <div className="framer-10px4gr" data-framer-name="Title" style={{"opacity":"1","transform":"none"}} data-fx="framer-10px4gr">
              <div className="framer-1nxojs8">
                <div className="framer-1wp93w0" data-framer-name="Index" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                  <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" dir="auto" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                    {home.principles.eyebrow[0]}
                  </p>
                </div>
                <div className="framer-13nyn5d" />
                <div className="framer-14d37do" data-framer-name="Index" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                  <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" dir="auto" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                    {home.principles.eyebrow[1].toUpperCase()}
                  </p>
                </div>
              </div>
              <div className="framer-o4hl1n">
                <div className="framer-venrv6" data-framer-name="Revision" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                  <p className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" dir="auto" style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                    {home.principles.tag.toUpperCase()}
                  </p>
                </div>
              </div>
              <div className="framer-1eeb2yd" data-framer-name="Name" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1eeb2yd">
                <p className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" dir="auto" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                  <Words text={home.principles.title.join(" ").toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="framer-1qhztla" data-framer-name="Right">
          <div className="framer-pao8bi" data-framer-name="Content">
            <div className="framer-1you466" data-framer-name="Concept Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1you466">
              <p className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" dir="auto" style={{"--framer-text-alignment":"right","--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                <Words text={home.principles.panelStatement} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
              </p>
            </div>
            <div className="framer-1gnpar9" style={{"willChange":"transform","opacity":"1","transform":"translateY(120px)"}} data-fx="framer-1gnpar9">
              <div className="framer-s2ra9u" data-framer-name="Header">
                <div className="framer-wiqp5r" data-framer-name="Concept Title" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-wiqp5r">
                  <p className="framer-text framer-styles-preset-12opk28" data-styles-preset="obFvhl3P1" dir="auto" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                    <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                      <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}}>
                        {panelTitle[0]}
                      </span>
                      {" "}
                      <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                    </span>
                    <Words text={panelTitle.slice(1).join(" ")} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  </p>
                </div>
              </div>
              <div className="framer-13nkfsu" data-framer-name="Navigation and Description Container">
                <div className="framer-jrk3hd">
                  <div className="framer-1wnnze9">
                    <div className="framer-dtmka0" data-framer-name="Catalog 1" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                      <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" dir="auto" style={{"--framer-text-color":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}}>
                        {(home.principles.cards[0]?.label ?? "").toUpperCase()}
                      </p>
                    </div>
                    <div className="framer-vofD0 framer-1jfwnk1" />
                  </div>
                  <div className="framer-ndkwev-container">
                    <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                      <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
                    </div>
                  </div>
                  <div className="framer-16moum4" data-framer-name="Concept Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" dir="auto" style={{"--framer-text-color":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}}>
                      {home.principles.cards[0]?.text ?? ""}
                    </p>
                  </div>
                </div>
                <div className="framer-1vyd8i">
                  <div className="framer-1r2t730">
                    <div className="framer-16g2xdf" data-framer-name="Catalog 2" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                      <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" dir="auto" style={{"--framer-text-color":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}}>
                        {(home.principles.cards[1]?.label ?? "").toUpperCase()}
                      </p>
                    </div>
                    <div className="framer-vofD0 framer-1hye6sl" />
                  </div>
                  <div className="framer-18h0ne7-container">
                    <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                      <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
                    </div>
                  </div>
                  <div className="framer-14a9a8u" data-framer-name="Concept Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" dir="auto" style={{"--framer-text-color":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}}>
                      {home.principles.cards[1]?.text ?? ""}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="framer-1whkoey-container" data-framer-name="Video">
              <Media
                autoPlay={true}
                backgroundColor="var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"
                captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"24px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                captionMaxWidth={250}
                controls={false}
                disableHover={false}
                hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
                imageFilters={{"brightness":100,"grayscale":0}}
                loop={true}
                muted={true}
                objectFit="cover"
                overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
                playInCanvas={false}
                radius={0}
                reveal={{"direction":"split-v-2","enable":true,"replay":false,"start":"center","trigger":"inView"}}
                startTime={0}
                subtitle=""
                subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                subtitleMaxWidth={250}
                textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                transition={{"delay":0,"duration":1.6,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                variantId="default"
                videoSourceType="upload"
                videoUrl=""
                {...toVideoSlot(home.principles.panelVideo, home.principles.panelImage)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
