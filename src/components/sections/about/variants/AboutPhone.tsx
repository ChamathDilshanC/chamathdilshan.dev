/**
 * @file AboutPhone.tsx
 * @description About section — phone layout (<= 809.98px).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-07
 */

import Link from "next/link";
import { GlitchImage } from "@/components/effects/GlitchImage";
import { socialLinkProps } from "@/data/social";
import { Chars } from "@/components/framer/Words";
import { getHomeData, sentences, toImage } from "@/content/site";
import { optimizedImage } from "@/lib/media";

/**
 * About section — phone layout (<= 809.98px).
 *
 * The markup is a faithful port of the original layout; class names are
 * stable hashes that map onto `src/styles/framer/framer.css`. Animated
 * elements are tagged with `data-fx*` attributes which the client-side
 * effects runtime (`src/lib/fx`) reads to drive motion.
 *
 * @returns {React.JSX.Element} The rendered markup.
 */
export async function AboutPhone(): Promise<React.JSX.Element> {
  const { profile, home } = await getHomeData();
  const statement = sentences(home.about.statement);
  // CMS signature, else the bundled one (public/images/brand/signature.svg).
  const signature = profile.brand.signature ? toImage(profile.brand.signature, `${profile.name} signature`) : { src: "/images/brand/signature.svg", alt: `${profile.name} signature` };
  return (
    <section className="framer-tunvv5" data-framer-name="About" id="about-me">
      <div className="framer-1y3wh4w" data-framer-name="Content">
        <div className="framer-1m8vn7x" data-framer-name="Block 1">
          <div className="framer-1br26ou" data-framer-name="Header" style={{"opacity":"1","transform":"none"}} data-fx="framer-1br26ou">
            <div className="framer-c5uq80" data-framer-name="Content">
              <svg className="framer-kd4quq" data-framer-name="Intro Text" data-framer-component-type="RichTextContainer" viewBox="0 0 60.56 32" style={{"transform":"none"}}>
                <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
                  <p dir="auto" style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"32px","--framer-font-weight":"700","--framer-letter-spacing":"-0.08em","--framer-line-height":"100%","--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))","--framer-text-transform":"uppercase"}} className="framer-text">
                    {home.about.greeting}
                  </p>
                </foreignObject>
              </svg>
              <svg className="framer-1mieko6" data-framer-name="Author Name" data-framer-component-type="RichTextContainer" viewBox="0 0 211.59969216231616 24" style={{"transform":"none"}}>
                <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
                  <p dir="auto" style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"24px","--framer-font-weight":"700","--framer-letter-spacing":"-0.08em","--framer-line-height":"100%","--framer-text-alignment":"left","--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))","--framer-text-transform":"uppercase"}} className="framer-text">
                    {profile.name}
                  </p>
                </foreignObject>
              </svg>
            </div>
            <div className="framer-121tygp-container" data-framer-name="Divider">
              <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}} />
              </div>
            </div>
            <svg className="framer-18j46dj" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" viewBox="0 0 457.1300690331585 32" style={{"transform":"none"}}>
              <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
                <p className="framer-text framer-styles-preset-xmagph" data-styles-preset="VwfBK25qp" dir="auto" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                  {home.about.tagline}
                </p>
              </foreignObject>
            </svg>
            <div className="framer-kpmnl9" data-framer-name="Signature">
              <div className="framer-fuo7et" data-framer-name="Signo" style={{"height":"auto","aspectRatio":"3.892857142857143"}}>
                <div style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0"}} data-framer-background-image-wrapper="true">
                  <img loading="lazy" decoding="async" width="109" height="28" src={optimizedImage(signature.src, 400)} alt={signature.alt} style={{"display":"block","width":"100%","height":"100%","borderRadius":"inherit","cornerShape":"inherit","objectPosition":"center","objectFit":"cover"}} />
                </div>
              </div>
              <div className="framer-i5ly5t" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"justifyContent":"flex-end","transform":"none"}} data-fx="framer-i5ly5t">
                <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-color":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}}>
                  <Chars text={profile.role} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(20px) translateY(0px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </p>
              </div>
            </div>
          </div>
          <div className="framer-1kdgruc hidden-1qb745e" data-framer-name="spacer" />
          <div className="framer-ugvb58" data-framer-name="Quote" style={{"opacity":"1","transform":"none"}} data-fx="framer-ugvb58">
            <div className="framer-1a1cs34" data-framer-name="Quote" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-1gt3mjf" data-styles-preset="y4e2R82UM" dir="auto" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}}>
                {`${home.about.maxim.text} `}
              </p>
            </div>
            <div className="framer-6iy7so" data-framer-name="Author" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-318b8694-5b1d-4208-812f-d098aa4fde1d, rgb(204, 204, 204))"}}>
                <em className="framer-text">
                  {home.about.maxim.attribution}
                </em>
              </p>
            </div>
          </div>
        </div>
        <div className="framer-1xr7y7u" data-framer-name="Block 2">
          <div className="framer-fk22ni" data-framer-name="Image w Glitch effect" style={{"opacity":"1","transform":"none"}} data-fx="framer-fk22ni">
            <div className="framer-119645w-container">
              <GlitchImage
                backgroundColor="var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"
                chromaticAberration={{"enabled":true,"intensity":15}}
                colorInversion={{"enabled":true}}
                datamoshing={{"displacement":20,"enabled":false}}
                enableEffects={true}
                hoverFadeDuration={0.4}
                image={toImage(profile.portraits.about, `Portrait of ${profile.name}`)}
                intensity={5}
                overflow={false}
                pause={{"max":2500,"min":200}}
                preview={false}
                scanLines={{"enabled":true,"interference":false}}
                segmenting={{"count":6,"enabled":true,"hueSwitch":false,"maxHeight":15,"minHeight":2,"speed":15}}
                speed={60}
                tearing={{"displacement":20,"enabled":false}}
                tilt={{"enabled":false}}
              />
            </div>
          </div>
          <div className="framer-ra3x0g hidden-1qb745e" data-framer-name="spacer" />
          <div className="framer-1fdntbj" data-framer-name="Content" style={{"willChange":"transform","opacity":"0","transform":"translateY(62px)"}} data-fx="framer-1fdntbj">
            <div className="framer-bbcn98" data-framer-name="Profile">
              <div className="framer-1sie59g" data-framer-name="Summary" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <p className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" dir="auto" style={{"--framer-text-color":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}}>
                  <span style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}} className="framer-text">
                    {home.about.practice.lead}
                  </span>
                  {` ${home.about.practice.dim}`}
                </p>
              </div>
              <div className="framer-1djf6hy" data-framer-name="Subtitle">
                <div className="framer-6xuoxy" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                  <p className="framer-text framer-styles-preset-v1zc9k" data-styles-preset="bJtpQ5zjx" style={{"--framer-text-color":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}}>
                    {home.about.practice.note}
                  </p>
                </div>
              </div>
            </div>
            <div className="framer-1cbtj2d" data-framer-name="Social">
              <div className="framer-1nalub3-container" data-framer-name="Divider">
                <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                  <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}} />
                </div>
              </div>
              <div className="framer-1614pxy" data-framer-name="Kicker" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}}>
                  SOCIALS
                </p>
              </div>
              <div className="framer-18llhn5" data-framer-name="Social Links">
                <div className="framer-1y37r3p-container" data-fx="framer-1y37r3p-container">
                  <Link aria-label="Contact Chamath Dilshan" className="framer-SI9Nz framer-10gtjpf framer-v-sznv34 framer-z8shlp" data-framer-name="Phone" data-highlight="true" href="/contact" tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}}>
                    <div className="framer-WzJ7c framer-1k29spm" style={{"--3gcdfe":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                  </Link>
                </div>
                <div className="framer-1u3n1pa-container" data-fx="framer-1u3n1pa-container">
                  <a className="framer-SI9Nz framer-10gtjpf framer-v-sznv34 framer-z8shlp" data-framer-name="Phone" data-highlight="true" {...socialLinkProps("github", profile.socials)} tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}}>
                    <div className="social-icon-github framer-1k29spm" style={{"--3gcdfe":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                  </a>
                </div>
                <div className="framer-1u3n1pa-container" data-fx="framer-1u3n1pa-container">
                  <a className="framer-SI9Nz framer-10gtjpf framer-v-sznv34 framer-z8shlp" data-framer-name="Phone" data-highlight="true" {...socialLinkProps("vimeo", profile.socials)} tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}}>
                    <div className="framer-3BIb2 framer-1k29spm" style={{"--3gcdfe":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                  </a>
                </div>
                <div className="framer-19j3ulv-container" data-fx="framer-19j3ulv-container">
                  <a className="framer-SI9Nz framer-10gtjpf framer-v-sznv34 framer-z8shlp" data-framer-name="Phone" data-highlight="true" {...socialLinkProps("youtube", profile.socials)} tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}}>
                    <div className="framer-MkgRV framer-1k29spm" style={{"--3gcdfe":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                  </a>
                </div>
                <div className="framer-1xlimoi-container" data-fx="framer-1xlimoi-container">
                  <a className="framer-SI9Nz framer-10gtjpf framer-v-sznv34 framer-z8shlp" data-framer-name="Phone" data-highlight="true" {...socialLinkProps("instagram", profile.socials)} tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}}>
                    <div className="framer-NIeR5 framer-1k29spm" style={{"--3gcdfe":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                  </a>
                </div>
                <div className="framer-10ozi9s-container" data-fx="framer-10ozi9s-container">
                  <a className="framer-SI9Nz framer-10gtjpf framer-v-sznv34 framer-z8shlp" data-framer-name="Phone" data-highlight="true" {...socialLinkProps("x", profile.socials)} tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}}>
                    <div className="framer-VtyC8 framer-1k29spm" style={{"--3gcdfe":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                  </a>
                </div>
                <div className="framer-amixra-container" data-fx="framer-amixra-container">
                  <a className="framer-SI9Nz framer-10gtjpf framer-v-sznv34 framer-z8shlp" data-framer-name="Phone" data-highlight="true" {...socialLinkProps("linkedin", profile.socials)} tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}}>
                    <div className="framer-W13Gb framer-1k29spm" style={{"--3gcdfe":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="framer-147f5o" data-framer-name="Block 3">
          <div className="framer-8uiyb7" data-framer-name="What I do" style={{"opacity":"1","transform":"none"}} data-fx="framer-8uiyb7">
            <div className="framer-iqa3hi" data-framer-name="Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" dir="auto" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                {`${statement[0]} `}
                <br className="framer-text" />
                {`${statement[1]} `}
              </p>
            </div>
          </div>
          <div className="framer-1ymyk3g hidden-1qb745e" data-framer-name="spacer" />
          <div className="framer-1mgbael" data-framer-name="Features" style={{"opacity":"1","transform":"none"}} data-fx="framer-1mgbael">
            <div className="framer-cmd46q" data-framer-name="Kicker" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}}>
                THINGS I DO
              </p>
            </div>
            <div className="framer-1d1y2u0" data-framer-name="Skills">
              <div className="framer-j9z2jp" data-framer-appear-id="j9z2jp" data-framer-name="Line" style={{"opacity":"0.001","transform":"scale(0.4)"}}>
                <div className="framer-10e2rs2-container">
                  <div className="framer-6Hiio framer-1t1igws framer-v-1t1igws" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-6Hiio\",\"visible\":\"framer-v-1b21jq\",\"obscured\":\"framer-v-1t1igws\",\"threshold\":0.5,\"once\":true}"}>
                    <div className="framer-1umetuh" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
                  </div>
                </div>
              </div>
              <div className="framer-1eft9ih" data-framer-name="Skill List">
                <div className="framer-1fg4bwc" data-framer-name="1" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                  <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                    {(home.about.services[0] ?? "").toUpperCase()}
                  </p>
                </div>
                <div className="framer-1pogt0q" data-framer-name="2" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                  <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                    {(home.about.services[1] ?? "").toUpperCase()}
                  </p>
                </div>
                <div className="framer-1mb2smh" data-framer-name="3" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                  <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                    {(home.about.services[2] ?? "").toUpperCase()}
                  </p>
                </div>
                <div className="framer-jrm3zz" data-framer-name="4" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                  <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                    {(home.about.services[3] ?? "").toUpperCase()}
                  </p>
                </div>
                <div className="framer-1rtdqy2" data-framer-name="5" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                  <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                    {(home.about.services[4] ?? "").toUpperCase()}
                  </p>
                </div>
                <div className="framer-fiopu5" data-framer-name="6" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                  <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                    {(home.about.services[5] ?? "").toUpperCase()}
                  </p>
                </div>
                <div className="framer-2pqu9k" data-framer-name="7" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                  <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                    {(home.about.services[6] ?? "").toUpperCase()}
                  </p>
                </div>
                <div className="framer-1873zy4" data-framer-name="8" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                  <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                    {(home.about.services[7] ?? "").toUpperCase()}
                  </p>
                </div>
              </div>
            </div>
            <div className="framer-v8y2vz" data-framer-name="Button Container">
              <div className="framer-1c8rymf-container" data-framer-name="Button">
                <Link className="framer-IJspn framer-CrwLe framer-n1c9wr framer-v-17ocl68 framer-1j765a0" data-framer-name="Phone" href="/work" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} data-fx-hover-variant="framer-IJspn">
                  <div className="framer-103vqv9" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-noWpO2QmK-U2ThXrhzY)","--framer-paragraph-spacing":"0px","--variable-reference-noWpO2QmK-U2ThXrhzY":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-86r5ot" data-styles-preset="vzUAlD8PO" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-noWpO2QmK-U2ThXrhzY))"}}>
                      VIEW THE WORK
                    </p>
                  </div>
                  <div className="framer-11q2i0e" data-framer-name="Button Text 1" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-noWpO2QmK-U2ThXrhzY)","--framer-paragraph-spacing":"0px","--variable-reference-noWpO2QmK-U2ThXrhzY":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"translateY(-50%)"}}>
                    <p className="framer-text framer-styles-preset-86r5ot" data-styles-preset="vzUAlD8PO" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-noWpO2QmK-U2ThXrhzY))"}}>
                      VIEW THE WORK
                    </p>
                  </div>
                  <div className="framer-61emlz" data-framer-name="Button Text 2" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-noWpO2QmK-U2ThXrhzY)","--framer-paragraph-spacing":"0px","--variable-reference-noWpO2QmK-U2ThXrhzY":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"translateY(-50%)"}}>
                    <p className="framer-text framer-styles-preset-86r5ot" data-styles-preset="vzUAlD8PO" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-noWpO2QmK-U2ThXrhzY))"}}>
                      VIEW THE WORK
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
    </section>
  );
}
