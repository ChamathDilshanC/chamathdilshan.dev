/**
 * @file Challenge.tsx
 * @description Work case-study template — “Section 5 - Challenge” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { Media } from "@/components/media/Media";
import { Chars, Words } from "@/components/framer/Words";
import { galleryImage } from "@/content/site";
import { type WorkProps, galleryCaption, sentences } from "../data";

/**
 * Work case-study template — “Section 5 - Challenge” section (all breakpoints).
 *
 * Faithful port of the original markup for every breakpoint (`ssr-variant`
 * wrappers are shown / hidden by `src/styles/framer/breakpoints.css`).
 * Class names are stable hashes styled by the global and per-route
 * stylesheets; `data-fx*` attributes are read by the effects runtime.
 *
 * @returns {React.JSX.Element} The rendered markup.
 * @example
 * <Challenge />
 */
export function Challenge({ project }: WorkProps): React.JSX.Element {
  return (
    <section className="framer-1q79sx9" data-framer-name="Section 5 - Challenge">
      <div className="framer-n6jd52" data-framer-name="Content">
        <div className="framer-eun75" data-framer-name="Project Name">
          <div className="framer-rqipya">
            <div className="framer-qxmqb1" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                (Challenge)
              </p>
            </div>
            <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
              <div className="framer-o58vei" data-framer-name="Challenge Headline" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-o58vei">
                <h2 className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  <Chars text={sentences(project.challenge)[0].toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </h2>
              </div>
            </div>
            <div className="ssr-variant hidden-1yhvz1a">
              <div className="framer-o58vei" data-framer-name="Challenge Headline" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-o58vei">
                <h2 className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  {sentences(project.challenge)[0].toUpperCase()}
                </h2>
              </div>
            </div>
            <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
              <div className="framer-5q1nkk" data-framer-name="Challenge Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-5q1nkk">
                <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  <Words text={sentences(project.challenge)[1]} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </p>
              </div>
            </div>
            <div className="ssr-variant hidden-1yhvz1a">
              <div className="framer-5q1nkk" data-framer-name="Challenge Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-5q1nkk">
                <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  {sentences(project.challenge)[1]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="framer-rnj66p" data-framer-name="Image Gallery">
        <div className="framer-1eau035" data-framer-name="Image 2 Container">
          <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
            <div className="framer-194emjm-container" data-framer-name="Image 2" style={{"willChange":"transform","opacity":"1","transform":"scale(1.4)"}} data-fx="framer-194emjm-container">
              <Media
                autoPlay={true}
                backgroundColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"32px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                captionMaxWidth={250}
                controls={false}
                disableHover={false}
                hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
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
                subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                subtitleMaxWidth={250}
                textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                variantId="default"
                videoSourceType="upload"
                videoUrl=""
                image={galleryImage(project, 1)}
                caption={galleryCaption(project, 1)}
                subtitle={project.title}
              />
            </div>
          </div>
          <div className="ssr-variant hidden-1yhvz1a">
            <div className="framer-194emjm-container" data-framer-name="Image 2" style={{"opacity":"1","transform":"none"}} data-fx="framer-194emjm-container">
              <Media
                autoPlay={true}
                backgroundColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"32px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                captionMaxWidth={250}
                controls={false}
                disableHover={false}
                hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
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
                subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                subtitleMaxWidth={250}
                textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                variantId="default"
                videoSourceType="upload"
                videoUrl=""
                image={galleryImage(project, 1)}
                caption={galleryCaption(project, 1)}
                subtitle={project.title}
              />
            </div>
          </div>
        </div>
        <div className="framer-jbger9" data-framer-name="Image 3 Container">
          <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
            <div className="framer-1pu9qmh-container" data-framer-name="Image 3" style={{"willChange":"transform","opacity":"1","transform":"scale(1.4)"}} data-fx="framer-1pu9qmh-container">
              <Media
                autoPlay={true}
                backgroundColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"32px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                captionMaxWidth={250}
                controls={false}
                disableHover={false}
                hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
                imageFilters={{"brightness":100,"grayscale":0}}
                loop={true}
                mediaType="image"
                muted={true}
                objectFit="cover"
                overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
                playInCanvas={true}
                radius={0}
                reveal={{"direction":"split-v-2","enable":true,"replay":false,"start":"top","trigger":"inView"}}
                startTime={0}
                subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                subtitleMaxWidth={250}
                textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                transition={{"delay":0.2,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                variantId="default"
                videoSourceType="upload"
                videoUrl=""
                image={galleryImage(project, 2)}
                caption={galleryCaption(project, 2)}
                subtitle={project.title}
              />
            </div>
          </div>
          <div className="ssr-variant hidden-1yhvz1a">
            <div className="framer-1pu9qmh-container" data-framer-name="Image 3" style={{"opacity":"1","transform":"none"}} data-fx="framer-1pu9qmh-container">
              <Media
                autoPlay={true}
                backgroundColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"32px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                captionMaxWidth={250}
                controls={false}
                disableHover={false}
                hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
                imageFilters={{"brightness":100,"grayscale":0}}
                loop={true}
                mediaType="image"
                muted={true}
                objectFit="cover"
                overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
                playInCanvas={true}
                radius={0}
                reveal={{"direction":"split-v-2","enable":true,"replay":false,"start":"top","trigger":"inView"}}
                startTime={0}
                subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                subtitleMaxWidth={250}
                textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                transition={{"delay":0.2,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                variantId="default"
                videoSourceType="upload"
                videoUrl=""
                image={galleryImage(project, 2)}
                caption={galleryCaption(project, 2)}
                subtitle={project.title}
              />
            </div>
          </div>
        </div>
        <div className="framer-m84mim" data-framer-name="Image 4 Container">
          <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
            <div className="framer-6fvswp-container" data-framer-name="Image 4" style={{"willChange":"transform","opacity":"1","transform":"scale(1.4)"}} data-fx="framer-6fvswp-container">
              <Media
                autoPlay={true}
                backgroundColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"32px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                captionMaxWidth={250}
                controls={false}
                disableHover={false}
                hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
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
                subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                subtitleMaxWidth={250}
                textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                transition={{"delay":0.4,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                variantId="default"
                videoSourceType="upload"
                videoUrl=""
                image={galleryImage(project, 3)}
                caption={galleryCaption(project, 3)}
                subtitle={project.title}
              />
            </div>
          </div>
          <div className="ssr-variant hidden-1yhvz1a">
            <div className="framer-6fvswp-container" data-framer-name="Image 4" style={{"opacity":"1","transform":"none"}} data-fx="framer-6fvswp-container">
              <Media
                autoPlay={true}
                backgroundColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"32px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                captionMaxWidth={250}
                controls={false}
                disableHover={false}
                hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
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
                subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                subtitleMaxWidth={250}
                textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                transition={{"delay":0.4,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                variantId="default"
                videoSourceType="upload"
                videoUrl=""
                image={galleryImage(project, 3)}
                caption={galleryCaption(project, 3)}
                subtitle={project.title}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
