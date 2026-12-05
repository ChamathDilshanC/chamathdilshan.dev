/**
 * @file IntroDesktop.tsx
 * @description Intro section — desktop layout (>= 1200px).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { Media } from "@/components/media/Media";
import { Words } from "@/components/framer/Words";
import { getHomeData, sentences, toImage } from "@/content/site";

/**
 * Intro section — desktop layout (>= 1200px).
 *
 * The markup is a faithful port of the original layout; class names are
 * stable hashes that map onto `src/styles/framer/framer.css`. Animated
 * elements are tagged with `data-fx*` attributes which the client-side
 * effects runtime (`src/lib/fx`) reads to drive motion.
 *
 * @returns {React.JSX.Element} The rendered markup.
 */
export async function IntroDesktop(): Promise<React.JSX.Element> {
  const { home } = await getHomeData();
  const body = sentences(home.statement.body);
  return (
    <section className="framer-1d5s8kh" data-framer-name="Intro">
      <div className="framer-tbd9m3" data-framer-name="Content">
        <div className="framer-1uakkpo" data-framer-name="Top" style={{"willChange":"transform","opacity":"1","transform":"scale(0.8)"}} data-fx="framer-1uakkpo">
          <div className="framer-yb6ki7" data-framer-name="Image Container">
            <div className="framer-uuil7k-container" data-framer-name="Image">
              <Media
                autoPlay={true}
                backgroundColor="var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"
                caption="Release without restraint"
                captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"24px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                captionMaxWidth={250}
                controls={false}
                disableHover={false}
                hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
                image={toImage(home.statement.image, "")}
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
                subtitle="Photography"
                subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                subtitleMaxWidth={250}
                textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                transition={{"delay":0,"duration":1.6,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                variantId="default"
                videoSourceType="upload"
                videoUrl=""
              />
            </div>
            <div className="framer-2uda5i" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-2uda5i">
              <p className="framer-text framer-styles-preset-12opk28" data-styles-preset="obFvhl3P1" dir="auto" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                <Words text={home.statement.lead.toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
              </p>
            </div>
          </div>
          <div className="framer-1e8fc49" data-framer-name="Subtitle">
            <div className="framer-1h1ypl8" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1h1ypl8">
              <p className="framer-text framer-styles-preset-12opk28" data-styles-preset="obFvhl3P1" dir="auto" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                <Words text={home.statement.continuation.toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
              </p>
            </div>
          </div>
          <div className="framer-mhnttt">
            <div className="framer-sen5jf" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-sen5jf">
              <p className="framer-text framer-styles-preset-12opk28" data-styles-preset="obFvhl3P1" dir="auto" style={{"--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}}>
                <Words text={home.statement.callout} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
              </p>
            </div>
            <div className="framer-1a0w6xa" data-framer-name="Subtitle 2" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1a0w6xa">
              <p className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" dir="auto" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                <Words text={body[0]} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                <br className="framer-text" />
                <Words text={body[1]} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
