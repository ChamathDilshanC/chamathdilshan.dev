/**
 * @file ImageGalleryDesktop.tsx
 * @description Image Gallery section — desktop layout (>= 1200px).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { Media } from "@/components/media/Media";
import { getHomeData, orPlaceholder, projectImage, stackLabel } from "@/content/site";

/**
 * Image Gallery section — desktop layout (>= 1200px).
 *
 * The markup is a faithful port of the original layout; class names are
 * stable hashes that map onto `src/styles/framer/framer.css`. Animated
 * elements are tagged with `data-fx*` attributes which the client-side
 * effects runtime (`src/lib/fx`) reads to drive motion.
 *
 * @returns {React.JSX.Element} The rendered markup.
 */
export async function ImageGalleryDesktop(): Promise<React.JSX.Element> {
  const { home, gallery } = await getHomeData();
  const placeholders = home.gallery.placeholders ?? [];
  return (
    <section className="framer-ud9ern" data-framer-name="Image Gallery">
      <div className="framer-humczn" data-framer-name="Top" style={{"willChange":"transform","opacity":"1","transform":"scale(0.8)"}} data-fx="framer-humczn">
        <div className="framer-zq7epa" data-framer-name="Image 1" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-zq7epa">
          <div className="framer-uqndz3-container" data-framer-name="Image 1">
            <Media
              autoPlay={true}
              backgroundColor="var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"
              caption={gallery[0]?.title ?? ""}
              captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"16px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
              captionMaxWidth={130}
              controls={false}
              disableHover={false}
              hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
              image={orPlaceholder(projectImage(gallery[0]), placeholders[0])}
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
              subtitle={gallery[0]?.category ?? ""}
              subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"10px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
              subtitleMaxWidth={150}
              textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
              transition={{"delay":0,"duration":1.6,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
              variantId="default"
              videoSourceType="upload"
              videoUrl=""
            />
          </div>
          <div className="framer-e54bp6" data-framer-appear-id="e54bp6" data-framer-name="Image Caption" data-framer-component-type="RichTextContainer" style={{"opacity":"1","transform":"translateY(120px)"}}>
            <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--token-318b8694-5b1d-4208-812f-d098aa4fde1d, rgb(204, 204, 204))"}}>
              {stackLabel(gallery[0])}
            </p>
          </div>
        </div>
        <div className="framer-oeo651 hidden-1804j3v" />
        <div className="framer-3tsq2f" data-framer-name="Image 2" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-3tsq2f">
          <div className="framer-glby6q-container" data-framer-name="Image 2">
            <Media
              autoPlay={true}
              backgroundColor="var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"
              caption={gallery[1]?.title ?? ""}
              captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"16px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
              captionMaxWidth={130}
              controls={false}
              disableHover={false}
              hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
              image={orPlaceholder(projectImage(gallery[1]), placeholders[1])}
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
              subtitle={gallery[1]?.category ?? ""}
              subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"10px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
              subtitleMaxWidth={150}
              textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
              transition={{"delay":0,"duration":1.6,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
              variantId="default"
              videoSourceType="upload"
              videoUrl=""
            />
          </div>
          <div className="framer-1fr7uq8" data-framer-appear-id="1fr7uq8" data-framer-name="Image Caption" data-framer-component-type="RichTextContainer" style={{"opacity":"1","transform":"translateY(120px)"}}>
            <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--token-318b8694-5b1d-4208-812f-d098aa4fde1d, rgb(204, 204, 204))"}}>
              {stackLabel(gallery[1])}
            </p>
          </div>
        </div>
        <div className="framer-zvsad7 hidden-1804j3v" />
        <div className="framer-1pis486" data-framer-name="Image 3" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-1pis486">
          <div className="framer-1ms38zu-container" data-framer-name="Image 3">
            <Media
              autoPlay={true}
              backgroundColor="var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"
              caption={gallery[2]?.title ?? ""}
              captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"16px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
              captionMaxWidth={130}
              controls={false}
              disableHover={false}
              hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
              image={orPlaceholder(projectImage(gallery[2]), placeholders[2])}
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
              subtitle={gallery[2]?.category ?? ""}
              subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"10px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
              subtitleMaxWidth={150}
              textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
              transition={{"delay":0,"duration":1.6,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
              variantId="default"
              videoSourceType="upload"
              videoUrl=""
            />
          </div>
          <div className="framer-1q4afxz" data-framer-appear-id="1q4afxz" data-framer-name="Image Caption" data-framer-component-type="RichTextContainer" style={{"opacity":"1","transform":"translateY(120px)"}}>
            <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--token-318b8694-5b1d-4208-812f-d098aa4fde1d, rgb(204, 204, 204))"}}>
              {stackLabel(gallery[2])}
            </p>
          </div>
        </div>
      </div>
      <div className="framer-1xw5qn8" data-framer-name="Bottom" style={{"willChange":"transform","opacity":"1","transform":"scale(0.8)"}} data-fx="framer-1xw5qn8">
        <div className="framer-6041pe" data-framer-name="Image 4" style={{"willChange":"transform","opacity":"1","transform":"none"}}>
          <div className="framer-5vee88-container" data-framer-name="Image 4">
            <Media
              autoPlay={true}
              backgroundColor="var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"
              caption={gallery[3]?.title ?? ""}
              captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"16px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
              captionMaxWidth={130}
              controls={false}
              disableHover={false}
              hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
              image={orPlaceholder(projectImage(gallery[3]), placeholders[3])}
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
              subtitle={gallery[3]?.category ?? ""}
              subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"10px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
              subtitleMaxWidth={150}
              textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
              transition={{"delay":0,"duration":1.6,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
              variantId="default"
              videoSourceType="upload"
              videoUrl=""
            />
          </div>
          <div className="framer-zsxr0m" data-framer-appear-id="zsxr0m" data-framer-name="Image Caption" data-framer-component-type="RichTextContainer" style={{"opacity":"1","transform":"translateY(120px)"}}>
            <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--token-318b8694-5b1d-4208-812f-d098aa4fde1d, rgb(204, 204, 204))"}}>
              {stackLabel(gallery[3])}
            </p>
          </div>
        </div>
        <div className="framer-1sguo0d hidden-1804j3v" />
        <div className="framer-87hl11" data-framer-name="Image 5" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-87hl11">
          <div className="framer-t9f83j-container" data-framer-name="Image 5">
            <Media
              autoPlay={true}
              backgroundColor="var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"
              caption={gallery[4]?.title ?? ""}
              captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"16px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
              captionMaxWidth={130}
              controls={false}
              disableHover={false}
              hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
              image={orPlaceholder(projectImage(gallery[4]), placeholders[4])}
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
              subtitle={gallery[4]?.category ?? ""}
              subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"10px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
              subtitleMaxWidth={150}
              textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
              transition={{"delay":0,"duration":1.6,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
              variantId="default"
              videoSourceType="upload"
              videoUrl=""
            />
          </div>
          <div className="framer-1r9jas4" data-framer-appear-id="1r9jas4" data-framer-name="Image Caption" data-framer-component-type="RichTextContainer" style={{"opacity":"1","transform":"translateY(120px)"}}>
            <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--token-318b8694-5b1d-4208-812f-d098aa4fde1d, rgb(204, 204, 204))"}}>
              {stackLabel(gallery[4])}
            </p>
          </div>
        </div>
        <div className="framer-3imu95 hidden-1804j3v" />
        <div className="framer-1u167fs" data-framer-name="Image 6" style={{"willChange":"transform","opacity":"1","transform":"none"}} data-fx="framer-1u167fs">
          <div className="framer-fojz36-container" data-framer-name="Image 6">
            <Media
              autoPlay={true}
              backgroundColor="var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"
              caption={gallery[5]?.title ?? ""}
              captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"16px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
              captionMaxWidth={130}
              controls={false}
              disableHover={false}
              hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
              image={orPlaceholder(projectImage(gallery[5]), placeholders[5])}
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
              subtitle={gallery[5]?.category ?? ""}
              subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"10px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
              subtitleMaxWidth={150}
              textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
              transition={{"delay":0,"duration":1.6,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
              variantId="default"
              videoSourceType="upload"
              videoUrl=""
            />
          </div>
          <div className="framer-11adidl" data-framer-appear-id="11adidl" data-framer-name="Image Caption" data-framer-component-type="RichTextContainer" style={{"opacity":"1","transform":"translateY(120px)"}}>
            <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--token-318b8694-5b1d-4208-812f-d098aa4fde1d, rgb(204, 204, 204))"}}>
              {stackLabel(gallery[5])}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
