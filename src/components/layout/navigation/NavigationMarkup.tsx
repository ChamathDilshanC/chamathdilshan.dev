/**
 * @file NavigationMarkup.tsx
 * @description Fixed top navigation (logo + Work / About / Thoughts / Credentials / Contact) for all breakpoints.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-08
 */

import Link from "next/link";
import { getRepository } from "@/content/repositories";
import { toImage } from "@/content/site";
import { optimizedImage } from "@/lib/media";
/**
 * Fixed top navigation (logo + Work / About / Thoughts / Credentials / Contact) for all breakpoints.
 *
 * The markup is a faithful port of the original layout; class names are
 * stable hashes that map onto `src/styles/framer/framer.css`. Animated
 * elements are tagged with `data-fx*` attributes which the client-side
 * effects runtime (`src/lib/fx`) reads to drive motion.
 *
 * @returns {React.JSX.Element} The rendered markup.
 */
export async function NavigationMarkup(): Promise<React.JSX.Element> {
  const profile = await getRepository().getProfile();
  // CMS brand logo, else the bundled white wordmark (public/images/brand/logo.png).
  const logo = profile.brand.logo ? toImage(profile.brand.logo, profile.name) : { src: "/images/brand/logo.png", alt: profile.name };
  return (
    <nav className="framer-acibs0" data-framer-appear-id="acibs0" data-framer-name="Navigation" style={{"opacity":"0.001","transform":"translateY(-100px)"}}>
      <div className="framer-2zpq8b-container">
        <div className="ssr-variant hidden-fqooh hidden-acnwf">
          <nav className="framer-LvqtL framer-1vupi3y framer-v-1vupi3y" data-framer-name="Desktop" style={{"width":"100%"}}>
            <div className="framer-p20f4a" data-framer-name="Logo Lockup">
              <Link className="framer-esaf0k framer-1ly170d" data-framer-name="Logo" href="/" aria-label="Chamath Dilshan — home">
                <div className="framer-1k1scr7-container" data-fx="framer-1k1scr7-container">
                  <div style={{"width":"30px","height":"30px","display":"flex","alignItems":"center","justifyContent":"center","overflow":"hidden","background":"transparent","userSelect":"none","opacity":"0","transition":"opacity 0.2s ease-in-out","pointerEvents":"none"}}>
                    <img src={optimizedImage(logo.src, 1000)} width={827} height={228} alt={logo.alt} style={{"display":"block","width":"100%","height":"100%","objectFit":"contain","pointerEvents":"none","userSelect":"none","WebkitUserDrag":"none"}} draggable="false" loading="eager" decoding="async" />
                  </div>
                </div>
              </Link>
            </div>
            <div className="framer-9v5vlx" data-framer-name="Horizontal Menu">
              <div className="framer-1p72f4q-container" data-framer-name="Work">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" href="/work" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Work
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Work
                    </p>
                  </div>
                  <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Work
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-1cgeb5l-container" data-framer-name="About">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" href="/#about-me" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      About
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      About
                    </p>
                  </div>
                  <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      About
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-ypwipg-container" data-framer-name="Thoughts">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" href="/thoughts" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Thoughts
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Thoughts
                    </p>
                  </div>
                  <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Thoughts
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-ypwipg-container" data-framer-name="Credentials">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" href="/credentials" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Credentials
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Credentials
                    </p>
                  </div>
                  <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Credentials
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-ddvtjc-container" data-framer-name="Contact">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1mlbc0u framer-1gd0ypu" data-framer-name="Desktop" data-highlight="true" href="/contact" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Contact
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Contact
                    </p>
                  </div>
                  <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Contact
                    </p>
                  </div>
                </Link>
              </div>
            </div>
            <div className="framer-18fo7v1" data-framer-name="Phone Menu" style={{"filter":"blur(8px)","WebkitFilter":"blur(8px)","opacity":"1"}}>
              <div className="framer-141zyiu-container" data-framer-name="Home" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="framer-141zyiu-container">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-nhbwpa framer-1gd0ypu" data-framer-name="Phone Menu Large" data-highlight="true" href="/" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Home
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Home
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-16tueag-container" data-framer-name="Work" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="framer-16tueag-container">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-nhbwpa framer-1gd0ypu" data-framer-name="Phone Menu Large" data-highlight="true" href="/work" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Work
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Work
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-jwy20o-container" data-framer-name="About" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="framer-jwy20o-container">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-nhbwpa framer-1gd0ypu" data-framer-name="Phone Menu Large" data-highlight="true" href="/#about-me" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      About
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      About
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-1aid4s1-container" data-framer-name="Thoughts" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="framer-1aid4s1-container">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-nhbwpa framer-1gd0ypu" data-framer-name="Phone Menu Large" data-highlight="true" href="/thoughts" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Thoughts
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Thoughts
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-1aid4s1-container" data-framer-name="Credentials" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="nav-credentials-container">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-nhbwpa framer-1gd0ypu" data-framer-name="Phone Menu Large" data-highlight="true" href="/credentials" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Credentials
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Credentials
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-1u610mo-container" data-framer-name="Contact" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="framer-1u610mo-container">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-nhbwpa framer-1gd0ypu" data-framer-name="Phone Menu Large" data-highlight="true" href="/contact" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Contact
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Contact
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-1aw7spn" data-framer-name="Secondary">
                <div className="framer-nk2pa4-container" data-framer-name="Privacy Policy" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="framer-nk2pa4-container">
                  <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1j0wmhs framer-1gd0ypu" data-framer-name="Phone Menu Small" data-highlight="true" href="/privacy-policy" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                    <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                    <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-1xn68zo" data-styles-preset="Y6XcRjiRQ" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        Privacy Policy
                      </p>
                    </div>
                    <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-1xn68zo" data-styles-preset="Y6XcRjiRQ" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        Privacy Policy
                      </p>
                    </div>
                  </Link>
                </div>
                <div className="framer-3bwkte-container" data-framer-name="Terms of Use" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="framer-3bwkte-container">
                  <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1j0wmhs framer-1gd0ypu" data-framer-name="Phone Menu Small" data-highlight="true" href="/terms-of-use" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                    <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                    <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-1xn68zo" data-styles-preset="Y6XcRjiRQ" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        Terms Of Use
                      </p>
                    </div>
                    <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-1xn68zo" data-styles-preset="Y6XcRjiRQ" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        Terms Of Use
                      </p>
                    </div>
                  </Link>
                </div>
                <div className="framer-sk310a-container" data-framer-name="404" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="framer-sk310a-container">
                  <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1j0wmhs framer-1gd0ypu" data-framer-name="Phone Menu Small" data-highlight="true" href="/404" prefetch={false} tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                    <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                    <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-1xn68zo" data-styles-preset="Y6XcRjiRQ" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        404
                      </p>
                    </div>
                    <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-1xn68zo" data-styles-preset="Y6XcRjiRQ" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        404
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </nav>
        </div>
        <div className="ssr-variant hidden-acnwf hidden-1agdyil">
          <nav className="framer-LvqtL framer-1vupi3y framer-v-l0tesr" data-framer-name="Phone - Closed" style={{"width":"100%"}}>
            <div className="framer-p20f4a" data-framer-name="Logo Lockup">
              <Link className="framer-esaf0k framer-1ly170d" data-framer-name="Logo" href="/" aria-label="Chamath Dilshan — home">
                <div className="framer-1k1scr7-container" data-fx="framer-1k1scr7-container">
                  <div style={{"width":"26px","height":"26px","display":"flex","alignItems":"center","justifyContent":"center","overflow":"hidden","background":"transparent","userSelect":"none","opacity":"0","transition":"opacity 0.2s ease-in-out","pointerEvents":"none"}}>
                    <img src={optimizedImage(logo.src, 1000)} width={827} height={228} alt={logo.alt} style={{"display":"block","width":"100%","height":"100%","objectFit":"contain","pointerEvents":"none","userSelect":"none","WebkitUserDrag":"none"}} draggable="false" loading="eager" decoding="async" />
                  </div>
                </div>
              </Link>
            </div>
            <div className="framer-18fo7v1" data-framer-name="Phone Menu" style={{"filter":"blur(8px)","WebkitFilter":"blur(8px)","opacity":"0"}}>
              <div className="framer-141zyiu-container" data-framer-name="Home" style={{"opacity":"1","transform":"none"}} data-fx="framer-141zyiu-container">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-nhbwpa framer-1gd0ypu" data-framer-name="Phone Menu Large" data-highlight="true" href="/" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Home
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Home
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-16tueag-container" data-framer-name="Work" style={{"opacity":"1","transform":"none"}} data-fx="framer-16tueag-container">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-nhbwpa framer-1gd0ypu" data-framer-name="Phone Menu Large" data-highlight="true" href="/work" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Work
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Work
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-jwy20o-container" data-framer-name="About" style={{"opacity":"1","transform":"none"}} data-fx="framer-jwy20o-container">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-nhbwpa framer-1gd0ypu" data-framer-name="Phone Menu Large" data-highlight="true" href="/#about-me" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      About
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      About
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-1aid4s1-container" data-framer-name="Thoughts" style={{"opacity":"1","transform":"none"}} data-fx="framer-1aid4s1-container">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-nhbwpa framer-1gd0ypu" data-framer-name="Phone Menu Large" data-highlight="true" href="/thoughts" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Thoughts
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Thoughts
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-1aid4s1-container" data-framer-name="Credentials" style={{"opacity":"1","transform":"none"}} data-fx="nav-credentials-container">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-nhbwpa framer-1gd0ypu" data-framer-name="Phone Menu Large" data-highlight="true" href="/credentials" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Credentials
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Credentials
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-1u610mo-container" data-framer-name="Contact" style={{"opacity":"1","transform":"none"}} data-fx="framer-1u610mo-container">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-nhbwpa framer-1gd0ypu" data-framer-name="Phone Menu Large" data-highlight="true" href="/contact" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Contact
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Contact
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-1aw7spn" data-framer-name="Secondary">
                <div className="framer-nk2pa4-container" data-framer-name="Privacy Policy" style={{"opacity":"1","transform":"none"}} data-fx="framer-nk2pa4-container">
                  <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1j0wmhs framer-1gd0ypu" data-framer-name="Phone Menu Small" data-highlight="true" href="/privacy-policy" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                    <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                    <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-1xn68zo" data-styles-preset="Y6XcRjiRQ" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        Privacy Policy
                      </p>
                    </div>
                    <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-1xn68zo" data-styles-preset="Y6XcRjiRQ" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        Privacy Policy
                      </p>
                    </div>
                  </Link>
                </div>
                <div className="framer-3bwkte-container" data-framer-name="Terms of Use" style={{"opacity":"1","transform":"none"}} data-fx="framer-3bwkte-container">
                  <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1j0wmhs framer-1gd0ypu" data-framer-name="Phone Menu Small" data-highlight="true" href="/terms-of-use" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                    <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                    <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-1xn68zo" data-styles-preset="Y6XcRjiRQ" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        Terms Of Use
                      </p>
                    </div>
                    <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-1xn68zo" data-styles-preset="Y6XcRjiRQ" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        Terms Of Use
                      </p>
                    </div>
                  </Link>
                </div>
                <div className="framer-sk310a-container" data-framer-name="404" style={{"opacity":"1","transform":"none"}} data-fx="framer-sk310a-container">
                  <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1j0wmhs framer-1gd0ypu" data-framer-name="Phone Menu Small" data-highlight="true" href="/404" prefetch={false} tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                    <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                    <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-1xn68zo" data-styles-preset="Y6XcRjiRQ" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        404
                      </p>
                    </div>
                    <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-1xn68zo" data-styles-preset="Y6XcRjiRQ" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        404
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
            <div className="framer-u8umlp" data-framer-name="Mobile Menu" data-highlight="true" tabIndex={0}>
              <div className="framer-1f4huzr-container">
                <div className="framer-WzYnb framer-763lt6 framer-v-763lt6" data-framer-name="From" style={{"height":"100%","width":"100%"}}>
                  <div data-framer-name="Icon Top" className="framer-U1FC9 framer-9asrxg" style={{"--3gcdfe":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"translate(-50%, -50%)"}} />
                  <div data-framer-name="Icon Mid" className="framer-U1FC9 framer-mcw3g" style={{"--3gcdfe":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}} />
                </div>
              </div>
            </div>
            <div className="framer-1nrs92t" data-framer-name="BG" style={{"backdropFilter":"blur(7px)","backgroundColor":"rgba(5, 6, 9, 0.6)","WebkitBackdropFilter":"blur(7px)"}} />
            <div className="framer-1aeejgo-container">
              <div aria-hidden="true" style={{"width":"0","height":"0","overflow":"hidden","pointerEvents":"none"}} />
            </div>
          </nav>
        </div>
        <div className="ssr-variant hidden-fqooh hidden-1agdyil">
          <nav className="framer-LvqtL framer-1vupi3y framer-v-19vyz3p" data-framer-name="Tablet" style={{"width":"100%"}}>
            <div className="framer-p20f4a" data-framer-name="Logo Lockup">
              <Link className="framer-esaf0k framer-1ly170d" data-framer-name="Logo" href="/" aria-label="Chamath Dilshan — home">
                <div className="framer-1k1scr7-container" data-fx="framer-1k1scr7-container">
                  <div style={{"width":"30px","height":"30px","display":"flex","alignItems":"center","justifyContent":"center","overflow":"hidden","background":"transparent","userSelect":"none","opacity":"0","transition":"opacity 0.2s ease-in-out","pointerEvents":"none"}}>
                    <img src={optimizedImage(logo.src, 1000)} width={827} height={228} alt={logo.alt} style={{"display":"block","width":"100%","height":"100%","objectFit":"contain","pointerEvents":"none","userSelect":"none","WebkitUserDrag":"none"}} draggable="false" loading="eager" decoding="async" />
                  </div>
                </div>
              </Link>
            </div>
            <div className="framer-9v5vlx" data-framer-name="Horizontal Menu">
              <div className="framer-1p72f4q-container" data-framer-name="Work">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" href="/work" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Work
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Work
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-1cgeb5l-container" data-framer-name="About">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" href="/#about-me" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      About
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      About
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-ypwipg-container" data-framer-name="Thoughts">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" href="/thoughts" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Thoughts
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Thoughts
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-ypwipg-container" data-framer-name="Credentials">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" href="/credentials" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Credentials
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Credentials
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-ddvtjc-container" data-framer-name="Contact">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1uhrxjp framer-1gd0ypu" data-framer-name="Phone" data-highlight="true" href="/contact" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Contact
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Contact
                    </p>
                  </div>
                </Link>
              </div>
            </div>
            <div className="framer-18fo7v1" data-framer-name="Phone Menu" style={{"filter":"blur(8px)","WebkitFilter":"blur(8px)","opacity":"1"}}>
              <div className="framer-141zyiu-container" data-framer-name="Home" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="framer-141zyiu-container">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-nhbwpa framer-1gd0ypu" data-framer-name="Phone Menu Large" data-highlight="true" href="/" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Home
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Home
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-16tueag-container" data-framer-name="Work" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="framer-16tueag-container">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-nhbwpa framer-1gd0ypu" data-framer-name="Phone Menu Large" data-highlight="true" href="/work" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Work
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Work
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-jwy20o-container" data-framer-name="About" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="framer-jwy20o-container">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-nhbwpa framer-1gd0ypu" data-framer-name="Phone Menu Large" data-highlight="true" href="/#about-me" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      About
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      About
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-1aid4s1-container" data-framer-name="Thoughts" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="framer-1aid4s1-container">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-nhbwpa framer-1gd0ypu" data-framer-name="Phone Menu Large" data-highlight="true" href="/thoughts" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Thoughts
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Thoughts
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-1aid4s1-container" data-framer-name="Credentials" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="nav-credentials-container">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-nhbwpa framer-1gd0ypu" data-framer-name="Phone Menu Large" data-highlight="true" href="/credentials" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Credentials
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Credentials
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-1u610mo-container" data-framer-name="Contact" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="framer-1u610mo-container">
                <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-nhbwpa framer-1gd0ypu" data-framer-name="Phone Menu Large" data-highlight="true" href="/contact" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                  <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                  <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Contact
                    </p>
                  </div>
                  <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1qkcjqe" data-styles-preset="SFghY6Z7U" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                      Contact
                    </p>
                  </div>
                </Link>
              </div>
              <div className="framer-1aw7spn" data-framer-name="Secondary">
                <div className="framer-nk2pa4-container" data-framer-name="Privacy Policy" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="framer-nk2pa4-container">
                  <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1j0wmhs framer-1gd0ypu" data-framer-name="Phone Menu Small" data-highlight="true" href="/privacy-policy" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                    <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                    <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-1xn68zo" data-styles-preset="Y6XcRjiRQ" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        Privacy Policy
                      </p>
                    </div>
                    <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-1xn68zo" data-styles-preset="Y6XcRjiRQ" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        Privacy Policy
                      </p>
                    </div>
                  </Link>
                </div>
                <div className="framer-3bwkte-container" data-framer-name="Terms of Use" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="framer-3bwkte-container">
                  <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1j0wmhs framer-1gd0ypu" data-framer-name="Phone Menu Small" data-highlight="true" href="/terms-of-use" tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                    <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                    <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-1xn68zo" data-styles-preset="Y6XcRjiRQ" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        Terms Of Use
                      </p>
                    </div>
                    <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-1xn68zo" data-styles-preset="Y6XcRjiRQ" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        Terms Of Use
                      </p>
                    </div>
                  </Link>
                </div>
                <div className="framer-sk310a-container" data-framer-name="404" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="framer-sk310a-container">
                  <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1j0wmhs framer-1gd0ypu" data-framer-name="Phone Menu Small" data-highlight="true" href="/404" prefetch={false} tabIndex={0} data-fx-hover-variant="framer-dKOTV">
                    <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} />
                    <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","opacity":"0","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-1xn68zo" data-styles-preset="Y6XcRjiRQ" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        404
                      </p>
                    </div>
                    <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-1xn68zo" data-styles-preset="Y6XcRjiRQ" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        404
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </nav>
  );
}
