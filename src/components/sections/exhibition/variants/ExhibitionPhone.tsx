/**
 * @file ExhibitionPhone.tsx
 * @description Exhibition section — phone layout (<= 809.98px).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import Link from "next/link";
import { Media } from "@/components/media/Media";
import { getHomeData, orPlaceholder, orPlaceholderMedia, projectStatus, projectYears, toImage, toMedia } from "@/content/site";

/**
 * Exhibition section — phone layout (<= 809.98px).
 *
 * The markup is a faithful port of the original layout; class names are
 * stable hashes that map onto `src/styles/framer/framer.css`. Animated
 * elements are tagged with `data-fx*` attributes which the client-side
 * effects runtime (`src/lib/fx`) reads to drive motion.
 *
 * @returns {React.JSX.Element} The rendered markup.
 */
export async function ExhibitionPhone(): Promise<React.JSX.Element> {
  const { profile, home, spotlight } = await getHomeData();
  const placeholders = home.spotlight.placeholders ?? [];
  const years = projectYears(spotlight);
  return (
    <section className="framer-1v9h8mu" data-framer-name="Exhibition">
      <div className="framer-1me240o" data-framer-name="Content">
        <div className="framer-1jnhpzz" data-framer-name="Top">
          <div className="framer-s8emar-container" data-framer-name="Image">
            <Media
              autoPlay={true}
              backgroundColor="var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"
              caption={spotlight?.title ?? ""}
              captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"24px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1em","textAlign":"left"}}
              captionMaxWidth={250}
              controls={false}
              disableHover={true}
              hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
              image={orPlaceholder(toImage(spotlight?.cover, spotlight?.title), placeholders[0])}
              imageFilters={{"brightness":100,"grayscale":50}}
              loop={true}
              mediaType="image"
              muted={true}
              objectFit="cover"
              overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
              playInCanvas={true}
              radius={0}
              reveal={{"direction":"split-v","enable":true,"replay":false,"start":"top","trigger":"inView"}}
              startTime={0}
              subtitle={`by ${profile.name}`}
              subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":400,"letterSpacing":"-0.04em","lineHeight":"1em","textAlign":"left"}}
              subtitleMaxWidth={250}
              textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
              transition={{"delay":0,"duration":1.6,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
              variantId="default"
              videoSourceType="upload"
              videoUrl=""
            />
          </div>
          <div className="framer-1b5ffew" data-framer-name="Right ">
            <div className="framer-uz6f5u" data-framer-name="Project Info" style={{"willChange":"transform","opacity":"0","transform":"translateY(27px)"}} data-fx="framer-uz6f5u">
              <div className="framer-1wczkgi" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <p className="framer-text framer-styles-preset-12opk28" data-styles-preset="obFvhl3P1" dir="auto" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  {`${spotlight?.title ?? ""} `}
                </p>
              </div>
              <div className="framer-qr14t0-container">
                <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                  <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
                </div>
              </div>
              <div className="framer-74oez6" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <p className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" dir="auto" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                  {spotlight?.summary ?? ""}
                </p>
              </div>
            </div>
            <div className="framer-10adw8z" data-framer-name="Bottom">
              <div className="framer-nbnb6e">
                <div className="framer-c67gxr">
                  <div className="framer-cp2mlv" data-framer-name="Time" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" dir="auto" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                      <strong className="framer-text">
                        {projectStatus(spotlight)}
                      </strong>
                    </p>
                  </div>
                  <div className="framer-1nvjset" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <p className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" dir="auto" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                      {home.spotlight.label[0]}
                    </p>
                  </div>
                </div>
                <div className="framer-169nqq8" data-framer-name="Location" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                  <p className="framer-text framer-styles-preset-xmagph" data-styles-preset="VwfBK25qp" dir="auto" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                    {`Built in ${profile.location}`}
                  </p>
                </div>
              </div>
              <div className="framer-1i611fk-container">
                <Link className="framer-IJspn framer-CrwLe framer-n1c9wr framer-v-17ocl68 framer-1j765a0" data-framer-name="Phone" href={spotlight ? `/work/${spotlight.slug}` : "/work"} prefetch style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} data-fx-hover-variant="framer-IJspn">
                  <div className="framer-103vqv9" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-noWpO2QmK-U2ThXrhzY)","--framer-paragraph-spacing":"0px","--variable-reference-noWpO2QmK-U2ThXrhzY":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-86r5ot" data-styles-preset="vzUAlD8PO" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-noWpO2QmK-U2ThXrhzY))"}}>
                      SHOWROOM
                    </p>
                  </div>
                  <div className="framer-11q2i0e" data-framer-name="Button Text 1" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-noWpO2QmK-U2ThXrhzY)","--framer-paragraph-spacing":"0px","--variable-reference-noWpO2QmK-U2ThXrhzY":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"translateY(-50%)"}}>
                    <p className="framer-text framer-styles-preset-86r5ot" data-styles-preset="vzUAlD8PO" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-noWpO2QmK-U2ThXrhzY))"}}>
                      SHOWROOM
                    </p>
                  </div>
                  <div className="framer-61emlz" data-framer-name="Button Text 2" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-noWpO2QmK-U2ThXrhzY)","--framer-paragraph-spacing":"0px","--variable-reference-noWpO2QmK-U2ThXrhzY":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"translateY(-50%)"}}>
                    <p className="framer-text framer-styles-preset-86r5ot" data-styles-preset="vzUAlD8PO" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-noWpO2QmK-U2ThXrhzY))"}}>
                      SHOWROOM
                    </p>
                  </div>
                  <div className="framer-2t0w3h" data-framer-name="Icons">
                    <div data-framer-name="Triangle 1" className="framer-bFwlH framer-2cbjmy" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} />
                    <div data-framer-name="Triangle 2" className="framer-bFwlH framer-bus47g" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} />
                    <div data-framer-name="Triangle 3" className="framer-bFwlH framer-9zh657" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="framer-1e2gesb" data-framer-name="Bottom">
        <div className="framer-434fa8" data-framer-name="Content">
          <div className="framer-19h8ftk" data-framer-name="Number">
            <div className="framer-hjlk48" data-framer-name="Lines">
              <div data-framer-background-image-wrapper="true" style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0","backgroundImage":"url(/patterns/line-horizontal-graphite.svg)","backgroundRepeat":"repeat","backgroundPosition":"left top","border":"0","backgroundSize":"7px auto"}} />
            </div>
          </div>
          <div className="framer-1cnts2j" data-framer-name="Title" style={{"willChange":"transform","opacity":"1","transform":"translateY(102px)"}} data-fx="framer-1cnts2j">
            <div className="framer-1svby2m" data-framer-name="Kicker" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" dir="auto" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                  {`${home.spotlight.code} `}
                </span>
                <span style={{"--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} className="framer-text">
                  {"/ "}
                </span>
                {home.spotlight.label[1].toUpperCase()}
              </p>
            </div>
            <div className="framer-14291d3" data-framer-name="Titles">
              <div className="framer-16g3tto" data-framer-name="Title 1" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <p className="framer-text framer-styles-preset-1oxe2wz" data-styles-preset="y3fVLexys" dir="auto" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  {home.spotlight.heading[0].toUpperCase()}
                  <span style={{"--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} className="framer-text">
                    /
                  </span>
                </p>
              </div>
              <div className="framer-1lnkr2p" data-framer-name="Title 2" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <p className="framer-text framer-styles-preset-1oxe2wz" data-styles-preset="y3fVLexys" dir="auto" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  <span style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}} className="framer-text">
                    {home.spotlight.heading[1].toUpperCase()}
                  </span>
                  {""}
                </p>
              </div>
            </div>
            <div className="framer-gdq7o4" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                {spotlight?.introduction || spotlight?.summary || ""}
              </p>
            </div>
            <div className="framer-1i5jr93" data-framer-name="Date Range">
              <div className="framer-heqkmx" data-framer-name="Year 1" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <p className="framer-text framer-styles-preset-1gt3mjf" data-styles-preset="y4e2R82UM" style={{"--framer-text-color":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}}>
                  {years[0]}
                </p>
              </div>
              <div className="framer-12g6lm0-container" data-framer-name="Divider">
                <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                  <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
                </div>
              </div>
              <div className="framer-ssmvxk" data-framer-name="Year 2" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <p className="framer-text framer-styles-preset-1gt3mjf" data-styles-preset="y4e2R82UM" style={{"--framer-text-color":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}}>
                  {years[1]}
                </p>
              </div>
            </div>
          </div>
          <div className="framer-11bkjdr">
            <div className="framer-vofD0 framer-y9thlj" />
            <div className="framer-6apl77" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                  {`${profile.monogram} `}
                </span>
                {(spotlight?.category ?? "").toUpperCase()}
              </p>
            </div>
          </div>
          <div className="framer-1z0tcnz" data-framer-name="Video">
            <div className="framer-1n2evh7-container" data-framer-name="Video">
              {/* Autoplays muted, like desktop. The original template is tap-to-play with controls on this breakpoint; the owner wants motion on mobile too. */}
              <Media
                autoPlay={true}
                backgroundColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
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
                reveal={{"direction":"bottom","enable":true,"replay":false,"start":"top","trigger":"inView"}}
                startTime={0}
                subtitle=""
                subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                subtitleMaxWidth={250}
                textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                transition={{"delay":0,"duration":1.4,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                variantId="default"
                videoSourceType="upload"
                videoUrl=""
                {...orPlaceholderMedia(toMedia(spotlight?.gallery[0] ?? spotlight?.cover), placeholders[1])}
              />
            </div>
          </div>
          <div className="framer-ys6mzs" data-framer-name="Bottom">
            <div className="framer-1qhk3q4" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" dir="auto" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}}>
                {` ${(spotlight?.title ?? "").toUpperCase()}`}
              </p>
            </div>
            <svg className="framer-14qyxzc" data-framer-name="Project Code" data-framer-component-type="RichTextContainer" viewBox="0 0 510.2032431589615 200" style={{"opacity":"1","transform":"none"}} data-fx="framer-14qyxzc">
              <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
                <p dir="auto" style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"200px","--framer-font-weight":"700","--framer-letter-spacing":"-0.08em","--framer-line-height":"100%","--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-text-transform":"uppercase"}} className="framer-text">
                  {home.spotlight.code}
                </p>
              </foreignObject>
            </svg>
            <div className="framer-n3ywze" data-framer-name="Project Details">
              <div className="framer-1v6r9bi" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto">
                  <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                    {(spotlight?.tech[0] ?? "").toUpperCase()}
                  </span>
                  <br className="framer-text" />
                  <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                    {(spotlight?.tech[1] ?? "").toUpperCase()}
                  </span>
                  <br className="framer-text" />
                  <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                    {(spotlight?.tech[2] ?? "").toUpperCase()}
                  </span>
                  <br className="framer-text" />
                  <span style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} className="framer-text">
                    {(spotlight?.tech[3] ?? "").toUpperCase()}
                  </span>
                </p>
              </div>
              <div className="framer-1fao50h" data-framer-name="Label">
                <div className="framer-v0z8dy" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                  <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                    {`${profile.monogram} — ${spotlight?.year ?? ""}`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
