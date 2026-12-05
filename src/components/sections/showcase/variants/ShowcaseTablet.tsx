/**
 * @file ShowcaseTablet.tsx
 * @description Showcase section — tablet layout (810px – 1199.98px).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { Media } from "@/components/media/Media";
import { getHomeData, toImage } from "@/content/site";

/**
 * Showcase section — tablet layout (810px – 1199.98px).
 *
 * The markup is a faithful port of the original layout; class names are
 * stable hashes that map onto `src/styles/framer/framer.css`. Animated
 * elements are tagged with `data-fx*` attributes which the client-side
 * effects runtime (`src/lib/fx`) reads to drive motion.
 *
 * @returns {React.JSX.Element} The rendered markup.
 */
export async function ShowcaseTablet(): Promise<React.JSX.Element> {
  const { profile, home } = await getHomeData();
  // The play button opens the owner's YouTube channel (CMS profile socials); without one it leads to the work list.
  const channel = profile.socials.find((s) => s.network === "youtube")?.href ?? null;
  return (
    <section className="framer-368o6y" data-framer-name="Showcase">
      <div className="framer-1160z93">
        <div className="framer-1wkk0xa" data-framer-name="Left">
          <div className="framer-rf1qrn" data-framer-name="Author Quote" data-framer-component-type="RichTextContainer" style={{"transform":"perspective(700px) rotateY(8deg)"}}>
            <p className="framer-text framer-styles-preset-1oxe2wz" data-styles-preset="y3fVLexys" dir="auto" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
              {`${home.quote.text} ${home.quote.attribution}`}
            </p>
          </div>
        </div>
        <div className="framer-1q3zl0k" data-framer-name="Right">
          <div className="framer-1cqmoej-container" style={{"willChange":"transform","opacity":"1","transform":"translateY(-250px)"}} data-fx="framer-1cqmoej-container">
            <Media
              autoPlay={true}
              backgroundColor="var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"
              caption={`${profile.name}, ${profile.location}`}
              captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"16px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
              captionMaxWidth={250}
              controls={false}
              disableHover={true}
              hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
              image={toImage(profile.portraits.quote, `Portrait of ${profile.name}`)}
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
              subtitle={profile.name}
              subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":400,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
              subtitleMaxWidth={250}
              textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
              transition={{"delay":0,"duration":1.6,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
              variantId="default"
              videoSourceType="upload"
              videoUrl=""
            />
          </div>
          <div className="framer-1bricy4" data-framer-name="Broadcast Details" style={{"willChange":"transform","opacity":"0","transform":"translateY(112px)"}} data-fx="framer-1bricy4">
            <div className="framer-mlf0z3" data-framer-name="Button + Title">
              <div className="framer-1snt4jb-container">
                <a aria-label={channel ? "YouTube channel" : "Work"} className="framer-DbpBs framer-12zmyrm framer-v-1g4r7mr framer-2l7yhn" data-framer-name="Phone" href={channel ?? "/work"} {...(channel ? { target: "_blank", rel: "noreferrer" } : {})}>
                  <div data-framer-name="Play" className="framer-ruZwA framer-gljdj" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} />
                </a>
              </div>
              <div className="framer-1wdxklo" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <p className="framer-text framer-styles-preset-1gt3mjf" data-styles-preset="y4e2R82UM" dir="auto" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  {"A LOOK AT HOW I WORK "}
                </p>
              </div>
            </div>
            <div className="framer-1sk83nz-container">
              <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} />
              </div>
            </div>
            <div className="framer-1c9l8rh">
              <div className="framer-14obvjs" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  {"Chamath on breaking problems down, shipping in small slices, and shaping ideas into software. "}
                </p>
              </div>
              <div className="framer-pngr95" data-framer-name="Concept Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <p className="framer-text framer-styles-preset-xmagph" data-styles-preset="VwfBK25qp" dir="auto" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  From idea to production, one sprint at a time
                </p>
              </div>
              <div className="framer-142h0bn" data-framer-name="Info">
                <div className="framer-11u4ala" data-framer-name="Time" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                  <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                    {channel ? "On YouTube" : ""}
                  </p>
                </div>
                <div className="framer-18w1p3e">
                  <div className="framer-JO2b3 framer-1u8a3ts" />
                  <div className="framer-1x5x4kt" data-framer-name="Audio Format" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                      Engineering
                    </p>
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
