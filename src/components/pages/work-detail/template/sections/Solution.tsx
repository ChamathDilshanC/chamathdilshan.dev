/**
 * @file Solution.tsx
 * @description Work case-study template — “Section 6 - Solution” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-06
 */

import { Media } from "@/components/media/Media";
import { Words } from "@/components/framer/Words";
import { galleryImage } from "@/content/site";
import { type WorkProps, galleryCaption, purposeText, solutionCopy } from "../data";
import { TechMarquee } from "../TechMarquee";
import { techLogos } from "@/lib/tech-icons";

/**
 * Work case-study template — “Section 6 - Solution” section (all breakpoints).
 *
 * Faithful port of the original markup for every breakpoint (`ssr-variant`
 * wrappers are shown / hidden by `src/styles/framer/breakpoints.css`).
 * Class names are stable hashes styled by the global and per-route
 * stylesheets; `data-fx*` attributes are read by the effects runtime.
 *
 * Headline and paragraph come from the architecture notes (`solutionCopy`);
 * the bottom of the left column shows the tech stack marquee.
 *
 * @param props.project - The project shown.
 * @param props.skills - The owner's skills, for their logos (optional).
 * @returns {React.JSX.Element} The rendered markup.
 * @example
 * <Solution project={project} more={more} testimonial={null} skills={skills} />
 */
export function Solution({ project, skills = [] }: WorkProps): React.JSX.Element {
  const [headline, body] = solutionCopy(project);
  const stack = techLogos(project.tech, skills);
  return (
    <section className="framer-1ua0qix" data-framer-name="Section 6 - Solution">
      <div className="framer-r1ikxn" data-framer-name="Image Gallery">
        <div className="framer-t20ta8">
          <div className="framer-1ninhue" data-framer-name="Left">
            <div className="framer-3l41r0" data-framer-name="Headline">
              <div className="framer-1rrjmi6" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                  (Solution)
                </p>
              </div>
              <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
                <div className="framer-1or7kiz" data-framer-name="Headline" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1or7kiz">
                  <h3 className="framer-text framer-styles-preset-10mvyb6" data-styles-preset="qtEwElFg_" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                    <Words text={headline} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  </h3>
                </div>
              </div>
              <div className="ssr-variant hidden-1yhvz1a">
                <div className="framer-1or7kiz" data-framer-name="Headline" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1or7kiz">
                  <h3 className="framer-text framer-styles-preset-10mvyb6" data-styles-preset="qtEwElFg_" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                    {headline}
                  </h3>
                </div>
              </div>
              <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
                <div className="framer-utuxb4" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-utuxb4">
                  <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                    <Words text={body} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  </p>
                </div>
              </div>
              <div className="ssr-variant hidden-1yhvz1a">
                <div className="framer-utuxb4" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-utuxb4">
                  <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                    {body}
                  </p>
                </div>
              </div>
            </div>
            <div className="framer-9i6enh" data-framer-name="Type of work">
              {/* The template's fixed "type of work" list is replaced by the
                  project's own stack (CMS: project → Tech). */}
              <TechMarquee items={stack} />
            </div>
          </div>
          <div className="framer-1m5fyhr" data-framer-name="Image 5">
            <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
              <div className="framer-i6z2qk-container" data-framer-name="Image 5" style={{"willChange":"transform","opacity":"1","transform":"scale(1.4)"}} data-fx="framer-i6z2qk-container">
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
                  reveal={{"direction":"top","enable":true,"replay":false,"start":"center","trigger":"inView"}}
                  startTime={0}
                  subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                  subtitleMaxWidth={250}
                  textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                  transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                  variantId="default"
                  videoSourceType="upload"
                  videoUrl=""
                  image={galleryImage(project, 4)}
                  caption={galleryCaption(project, 4)}
                  subtitle={project.title}
                />
              </div>
            </div>
            <div className="ssr-variant hidden-1yhvz1a">
              <div className="framer-i6z2qk-container" data-framer-name="Image 5" style={{"opacity":"1","transform":"none"}} data-fx="framer-i6z2qk-container">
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
                  reveal={{"direction":"top","enable":true,"replay":false,"start":"center","trigger":"inView"}}
                  startTime={0}
                  subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                  subtitleMaxWidth={250}
                  textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                  transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                  variantId="default"
                  videoSourceType="upload"
                  videoUrl=""
                  image={galleryImage(project, 4)}
                  caption={galleryCaption(project, 4)}
                  subtitle={project.title}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="framer-c4fpv5">
          <div className="framer-15eiuib" data-framer-name="Image 6">
            <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
              <div className="framer-1kpyhj4-container" data-framer-name="Image 6" style={{"willChange":"transform","opacity":"1","transform":"scale(1.4)"}} data-fx="framer-1kpyhj4-container">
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
                  reveal={{"direction":"top","enable":true,"replay":false,"start":"center","trigger":"inView"}}
                  startTime={0}
                  subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                  subtitleMaxWidth={250}
                  textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                  transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                  variantId="default"
                  videoSourceType="upload"
                  videoUrl=""
                  image={galleryImage(project, 5)}
                  caption={galleryCaption(project, 5)}
                  subtitle={project.title}
                />
              </div>
            </div>
            <div className="ssr-variant hidden-1yhvz1a">
              <div className="framer-1kpyhj4-container" data-framer-name="Image 6" style={{"opacity":"1","transform":"none"}} data-fx="framer-1kpyhj4-container">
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
                  reveal={{"direction":"top","enable":true,"replay":false,"start":"center","trigger":"inView"}}
                  startTime={0}
                  subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                  subtitleMaxWidth={250}
                  textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                  transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                  variantId="default"
                  videoSourceType="upload"
                  videoUrl=""
                  image={galleryImage(project, 5)}
                  caption={galleryCaption(project, 5)}
                  subtitle={project.title}
                />
              </div>
            </div>
          </div>
          <div className="framer-1463ztb" data-framer-name="Right">
            <div className="framer-rfdx91" data-framer-name="Content">
              <div className="framer-fxg0vr" data-framer-name="Headline">
                <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
                  <div className="framer-16gknxf" data-framer-name="Solution Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-16gknxf">
                    <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                      <Words text={project.features[2] ?? ""} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                    </h4>
                  </div>
                </div>
                <div className="ssr-variant hidden-1yhvz1a">
                  <div className="framer-16gknxf" data-framer-name="Solution Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-16gknxf">
                    <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                      {project.features[2] ?? ""}
                    </h4>
                  </div>
                </div>
              </div>
              <div className="framer-1tblo6s" data-framer-name="Inspiration">
                <div className="ssr-variant hidden-oabn1r hidden-10d7mb8">
                  <div className="framer-erevue" data-framer-name="Inspiration" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-erevue">
                    <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-alignment":"right","--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                      <Words text={purposeText(project)} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                    </h6>
                  </div>
                </div>
                <div className="ssr-variant hidden-1yhvz1a hidden-10d7mb8">
                  <div className="framer-erevue" data-framer-name="Inspiration" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-erevue">
                    <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-alignment":"right","--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                      {purposeText(project)}
                    </p>
                  </div>
                </div>
                <div className="ssr-variant hidden-1yhvz1a hidden-oabn1r">
                  <div className="framer-erevue" data-framer-name="Inspiration" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-erevue">
                    <h5 className="framer-text framer-styles-preset-1gt3mjf" data-styles-preset="y4e2R82UM" style={{"--framer-text-alignment":"right","--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                      {purposeText(project)}
                    </h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
