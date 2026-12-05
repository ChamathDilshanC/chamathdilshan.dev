/**
 * @file Contact.tsx
 * @description Contact — “Section | Contact” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { Media } from "@/components/media/Media";
import { socialLinkProps } from "@/data/social";
import { Chars } from "@/components/framer/Words";
import { getRepository } from "@/content/repositories";
import { toImage } from "@/content/site";

/**
 * Contact — “Section | Contact” section (all breakpoints).
 *
 * Faithful port of the original markup for every breakpoint (`ssr-variant`
 * wrappers are shown / hidden by `src/styles/framer/breakpoints.css`).
 * Class names are stable hashes styled by the global and per-route
 * stylesheets; `data-fx*` attributes are read by the effects runtime.
 *
 * @returns {React.JSX.Element} The rendered markup.
 * @example
 * <Contact />
 */
export async function Contact(): Promise<React.JSX.Element> {
  const repository = getRepository();
  const [profile, pages] = await Promise.all([repository.getProfile(), repository.getPageContent()]);
  const page = pages.contact;
  return (
    <section className="framer-178mans" data-framer-name="Section | Contact">
      <div className="framer-1b2b6et-container" data-framer-appear-id="1b2b6et" data-framer-name="Hero Image" style={{"opacity":"0.001","transform":"scale(1.3)"}}>
        <Media
          autoPlay={true}
          backgroundColor="var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"
          captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"24px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
          captionMaxWidth={250}
          controls={false}
          disableHover={true}
          hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
          image={toImage(profile.portraits.contact, `Portrait of ${profile.name}`)}
          imageFilters={{"brightness":100,"grayscale":0}}
          loop={true}
          mediaType="image"
          muted={true}
          objectFit="cover"
          overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
          playInCanvas={true}
          radius={0}
          reveal={{"direction":"right","enable":true,"replay":false,"start":"top","trigger":"inView"}}
          startTime={0}
          subtitle=""
          subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"12px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
          subtitleMaxWidth={250}
          textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
          transition={{"delay":0,"duration":3,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
          variantId="default"
          videoSourceType="upload"
          videoUrl=""
        />
      </div>
      <div className="framer-dny10k" data-framer-name="Content">
        <div className="framer-c8jahg">
          <div className="framer-8iu1tu">
            <div className="framer-q6u5tg">
              <svg className="framer-164tcja" data-framer-name="Headline" data-framer-component-type="RichTextContainer" viewBox="0 0 415.3 60" style={{"willChange":"transform","opacity":"0","transform":"translateY(110px)"}} data-fx="framer-164tcja">
                <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
                  <h1 style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"70px","--framer-font-weight":"700","--framer-letter-spacing":"-0.09em","--framer-line-height":"85%","--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))","--framer-text-transform":"uppercase"}} className="framer-text">
                    {page.heading.toUpperCase()}
                  </h1>
                </foreignObject>
              </svg>
              <div className="ssr-variant hidden-1smrl3k hidden-1nkpurq">
                <div className="framer-yx151l" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"0","transform":"translateY(40px)"}} data-fx="framer-yx151l">
                  <h3 className="framer-text framer-styles-preset-4op7i6" data-styles-preset="JJe7Y6neb" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                    {page.statement}
                  </h3>
                </div>
              </div>
              <div className="ssr-variant hidden-1qv14n6 hidden-1nkpurq">
                <div className="framer-yx151l" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"0","transform":"translateY(40px)"}} data-fx="framer-yx151l">
                  <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                    {page.statement}
                  </h4>
                </div>
              </div>
              <div className="ssr-variant hidden-1qv14n6 hidden-1smrl3k">
                <div className="framer-yx151l" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"0","transform":"translateY(40px)"}} data-fx="framer-yx151l">
                  <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                    {page.statement}
                  </h5>
                </div>
              </div>
            </div>
            <div className="framer-9zo1n0 hidden-1smrl3k" data-framer-name="Social">
              <div className="ssr-variant">
                <div className="framer-x9s16n-container" data-framer-name="Divider">
                  <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                    <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}} />
                  </div>
                </div>
              </div>
              <div className="framer-ndb1qn" data-framer-name="Kicker" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-ndb1qn">
                <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-318b8694-5b1d-4208-812f-d098aa4fde1d, rgb(204, 204, 204))"}}>
                  <Chars text={page.socialsLabel.toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(10px) translateY(0px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </p>
              </div>
              <div className="framer-m8y9ae" data-framer-name="Social Links">
                <div className="framer-1bja86t-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(17px)"}} data-fx="framer-1bja86t-container">
                  <div className="ssr-variant hidden-1nkpurq">
                    <a className="framer-SI9Nz framer-10gtjpf framer-v-10gtjpf framer-z8shlp" data-framer-name="Desktop" data-highlight="true" {...socialLinkProps("github", profile.socials)} tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} data-fx-hover-variant="framer-SI9Nz">
                      <div className="social-icon-github framer-1k29spm" style={{"--3gcdfe":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}} />
                    </a>
                  </div>
                  <div className="ssr-variant hidden-1qv14n6 hidden-1smrl3k">
                    <a className="framer-SI9Nz framer-10gtjpf framer-v-sznv34 framer-z8shlp" data-framer-name="Phone" data-highlight="true" {...socialLinkProps("github", profile.socials)} tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} data-fx-hover-variant="framer-SI9Nz">
                      <div className="social-icon-github framer-1k29spm" style={{"--3gcdfe":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                    </a>
                  </div>
                </div>
                <div className="framer-1bja86t-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(17px)"}} data-fx="framer-1bja86t-container">
                  <div className="ssr-variant hidden-1nkpurq">
                    <a className="framer-SI9Nz framer-10gtjpf framer-v-10gtjpf framer-z8shlp" data-framer-name="Desktop" data-highlight="true" {...socialLinkProps("vimeo", profile.socials)} tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} data-fx-hover-variant="framer-SI9Nz">
                      <div className="framer-3BIb2 framer-1k29spm" style={{"--3gcdfe":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}} />
                    </a>
                  </div>
                  <div className="ssr-variant hidden-1qv14n6 hidden-1smrl3k">
                    <a className="framer-SI9Nz framer-10gtjpf framer-v-sznv34 framer-z8shlp" data-framer-name="Phone" data-highlight="true" {...socialLinkProps("vimeo", profile.socials)} tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} data-fx-hover-variant="framer-SI9Nz">
                      <div className="framer-3BIb2 framer-1k29spm" style={{"--3gcdfe":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                    </a>
                  </div>
                </div>
                <div className="framer-piudyk-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(17px)"}} data-fx="framer-piudyk-container">
                  <div className="ssr-variant hidden-1nkpurq">
                    <a className="framer-SI9Nz framer-10gtjpf framer-v-10gtjpf framer-z8shlp" data-framer-name="Desktop" data-highlight="true" {...socialLinkProps("youtube", profile.socials)} tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} data-fx-hover-variant="framer-SI9Nz">
                      <div className="framer-MkgRV framer-1k29spm" style={{"--3gcdfe":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}} />
                    </a>
                  </div>
                  <div className="ssr-variant hidden-1qv14n6 hidden-1smrl3k">
                    <a className="framer-SI9Nz framer-10gtjpf framer-v-sznv34 framer-z8shlp" data-framer-name="Phone" data-highlight="true" {...socialLinkProps("youtube", profile.socials)} tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} data-fx-hover-variant="framer-SI9Nz">
                      <div className="framer-MkgRV framer-1k29spm" style={{"--3gcdfe":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                    </a>
                  </div>
                </div>
                <div className="framer-1xa2z45-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(17px)"}} data-fx="framer-1xa2z45-container">
                  <div className="ssr-variant hidden-1nkpurq">
                    <a className="framer-SI9Nz framer-10gtjpf framer-v-10gtjpf framer-z8shlp" data-framer-name="Desktop" data-highlight="true" {...socialLinkProps("instagram", profile.socials)} tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} data-fx-hover-variant="framer-SI9Nz">
                      <div className="framer-NIeR5 framer-1k29spm" style={{"--3gcdfe":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}} />
                    </a>
                  </div>
                  <div className="ssr-variant hidden-1qv14n6 hidden-1smrl3k">
                    <a className="framer-SI9Nz framer-10gtjpf framer-v-sznv34 framer-z8shlp" data-framer-name="Phone" data-highlight="true" {...socialLinkProps("instagram", profile.socials)} tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} data-fx-hover-variant="framer-SI9Nz">
                      <div className="framer-NIeR5 framer-1k29spm" style={{"--3gcdfe":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                    </a>
                  </div>
                </div>
                <div className="framer-h1eo3n-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(17px)"}} data-fx="framer-h1eo3n-container">
                  <div className="ssr-variant hidden-1nkpurq">
                    <a className="framer-SI9Nz framer-10gtjpf framer-v-10gtjpf framer-z8shlp" data-framer-name="Desktop" data-highlight="true" {...socialLinkProps("x", profile.socials)} tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} data-fx-hover-variant="framer-SI9Nz">
                      <div className="framer-VtyC8 framer-1k29spm" style={{"--3gcdfe":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}} />
                    </a>
                  </div>
                  <div className="ssr-variant hidden-1qv14n6 hidden-1smrl3k">
                    <a className="framer-SI9Nz framer-10gtjpf framer-v-sznv34 framer-z8shlp" data-framer-name="Phone" data-highlight="true" {...socialLinkProps("x", profile.socials)} tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} data-fx-hover-variant="framer-SI9Nz">
                      <div className="framer-VtyC8 framer-1k29spm" style={{"--3gcdfe":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                    </a>
                  </div>
                </div>
                <div className="framer-1b7s1vi-container" style={{"willChange":"transform","opacity":"0","transform":"translateY(17px)"}} data-fx="framer-1b7s1vi-container">
                  <div className="ssr-variant hidden-1nkpurq">
                    <a className="framer-SI9Nz framer-10gtjpf framer-v-10gtjpf framer-z8shlp" data-framer-name="Desktop" data-highlight="true" {...socialLinkProps("linkedin", profile.socials)} tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} data-fx-hover-variant="framer-SI9Nz">
                      <div className="framer-W13Gb framer-1k29spm" style={{"--3gcdfe":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}} />
                    </a>
                  </div>
                  <div className="ssr-variant hidden-1qv14n6 hidden-1smrl3k">
                    <a className="framer-SI9Nz framer-10gtjpf framer-v-sznv34 framer-z8shlp" data-framer-name="Phone" data-highlight="true" {...socialLinkProps("linkedin", profile.socials)} tabIndex={0} style={{"backgroundColor":"rgba(255, 255, 255, 0)"}} data-fx-hover-variant="framer-SI9Nz">
                      <div className="framer-W13Gb framer-1k29spm" style={{"--3gcdfe":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="ssr-variant hidden-1nkpurq">
          <div className="framer-1u02036" style={{"opacity":"1","transform":"none"}} data-fx="framer-1u02036">
            <div className="ssr-variant hidden-1smrl3k">
              <div className="framer-1k023i8" data-framer-name="Content" style={{"opacity":"1","transform":"none"}} data-fx="framer-1k023i8">
                <div className="framer-qz1co7" data-framer-name="Name">
                  <div className="framer-oo1trl" data-framer-name="Name" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"0","transform":"translateY(-25px)"}} data-fx="framer-oo1trl">
                    <h5 className="framer-text framer-styles-preset-1gt3mjf" data-styles-preset="y4e2R82UM" style={{"--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}}>
                      {`${profile.name} `}
                      <span style={{"--framer-text-color":"var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"}} className="framer-text">
                        {`/ ${profile.location}`}
                      </span>
                    </h5>
                  </div>
                  <div className="framer-v6g9ji" data-framer-name="Job Title" data-framer-component-type="RichTextContainer" style={{"justifyContent":"flex-end","willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-v6g9ji">
                    <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                      {profile.role}
                    </p>
                  </div>
                </div>
                <div className="framer-asiitz" data-framer-name="Message" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"0","transform":"translateY(30px)"}} data-fx="framer-asiitz">
                  <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                    {`${page.intro} ${profile.email}`}
                  </h6>
                </div>
              </div>
            </div>
            <div className="ssr-variant hidden-1qv14n6">
              <div className="framer-1k023i8" data-framer-name="Content" style={{"willChange":"transform","opacity":"0","transform":"translateY(60px)"}} data-fx="framer-1k023i8">
                <div className="framer-qz1co7" data-framer-name="Name">
                  <div className="framer-oo1trl" data-framer-name="Name" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"0","transform":"translateY(-25px)"}} data-fx="framer-oo1trl">
                    <h5 className="framer-text framer-styles-preset-1gt3mjf" data-styles-preset="y4e2R82UM" style={{"--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}}>
                      {`${profile.name} `}
                      <span style={{"--framer-text-color":"var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"}} className="framer-text">
                        {`/ ${profile.location}`}
                      </span>
                    </h5>
                  </div>
                  <div className="framer-v6g9ji" data-framer-name="Job Title" data-framer-component-type="RichTextContainer" style={{"justifyContent":"flex-end","willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-v6g9ji">
                    <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                      {profile.role}
                    </p>
                  </div>
                </div>
                <div className="framer-asiitz" data-framer-name="Message" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"0","transform":"translateY(30px)"}} data-fx="framer-asiitz">
                  <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                    {`${page.intro} ${profile.email}`}
                  </h6>
                </div>
              </div>
            </div>
            <div className="ssr-variant hidden-1smrl3k">
              <div className="framer-dyxc55" data-framer-name="Form" style={{"willChange":"transform","opacity":"0","transform":"translateY(45px)"}} data-fx="framer-dyxc55">
                <div className="framer-1mx6n1s" data-framer-name="Form">
                  <form className="framer-zhvhtv" method="post" data-framer-form="">
                    <div className="framer-uiza1o" data-framer-name="Forms">
                      <label className="framer-zzyexf" data-framer-name="Name">
                        <div className="framer-form-text-input framer-form-input-wrapper framer-e0p2v3 framer-form-text-input-type">
                          <input type="text" required name="Name" placeholder="YOUR NAME" className="framer-form-input framer-form-input-empty" defaultValue="" />
                        </div>
                      </label>
                      <label className="framer-23rhyz" data-framer-name="Email">
                        <div className="framer-form-text-input framer-form-input-wrapper framer-1xncb4v">
                          <input type="email" required name="Email" placeholder="YOUR EMAIL" className="framer-form-input framer-form-input-empty" defaultValue="" />
                        </div>
                      </label>
                      <label className="framer-1ou9fyk" data-framer-name="Message">
                        <div className="framer-form-text-input framer-form-input-wrapper framer-sv838c framer-form-textarea-input-type">
                          <textarea required name="Message" placeholder="MESSAGE" className="framer-form-input" />
                        </div>
                      </label>
                    </div>
                    <div className="framer-14ydo5n" data-framer-name="Button">
                      <div className="framer-ziugmu-container">
                        <button type="submit" className="framer-2unnL framer-kUAeW framer-hxJ1T framer-17r62gn framer-v-7spl7l" data-framer-name="Disabled" data-reset="button" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))","opacity":"0.5"}} data-fx-hover-variant="framer-2unnL">
                          <div className="framer-enjq82" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-1lwpl3i":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))","--framer-paragraph-spacing":"0px","opacity":"0","transform":"none"}}>
                            <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--extracted-1lwpl3i, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0)))"}}>
                              SUBMIT
                            </h5>
                          </div>
                          <div className="framer-199a0lv" data-framer-name="Icons">
                            <div data-framer-name="Triangle 1" className="framer-bFwlH framer-8t7lla" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))"}} />
                            <div data-framer-name="Triangle 2" className="framer-bFwlH framer-1n6qf14" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))"}} />
                            <div data-framer-name="Triangle 3" className="framer-bFwlH framer-1whmdh2" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))"}} />
                          </div>
                          <div className="framer-i4lb6i" data-framer-name="Button Text 1" data-framer-component-type="RichTextContainer" style={{"--extracted-1lwpl3i":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                            <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--extracted-1lwpl3i, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0)))"}}>
                              SUBMIT
                            </h5>
                          </div>
                          <div className="framer-zv73ut" data-framer-name="Button Text 2" data-framer-component-type="RichTextContainer" style={{"--extracted-1lwpl3i":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                            <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--extracted-1lwpl3i, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0)))"}}>
                              SUBMIT
                            </h5>
                          </div>
                        </button>
                      </div>
                      <div className="framer-10klyl3" data-framer-name="Privacy Policy" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="framer-10klyl3">
                        <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                          {"By submitting, you consent to my "}
                          <a className="framer-text framer-styles-preset-1tsg3it" data-styles-preset="xIvem5Paf" href="/privacy-policy" target="_blank">
                            Privacy Policy.
                          </a>
                        </p>
                      </div>
                    </div>
                    <input type="text" name="website" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="company" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="message" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="subject" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="title" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="description" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="feedback" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="notes" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="details" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="remarks" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="comments" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                  </form>
                </div>
              </div>
            </div>
            <div className="ssr-variant hidden-1qv14n6">
              <div className="framer-dyxc55" data-framer-name="Form" style={{"willChange":"transform","opacity":"0","transform":"translateY(60px)"}} data-fx="framer-dyxc55">
                <div className="framer-1mx6n1s" data-framer-name="Form">
                  <form className="framer-zhvhtv" method="post" data-framer-form="">
                    <div className="framer-uiza1o" data-framer-name="Forms">
                      <label className="framer-zzyexf" data-framer-name="Name">
                        <div className="framer-form-text-input framer-form-input-wrapper framer-e0p2v3 framer-form-text-input-type">
                          <input type="text" required name="Name" placeholder="YOUR NAME" className="framer-form-input framer-form-input-empty" defaultValue="" />
                        </div>
                      </label>
                      <label className="framer-23rhyz" data-framer-name="Email">
                        <div className="framer-form-text-input framer-form-input-wrapper framer-1xncb4v">
                          <input type="email" required name="Email" placeholder="YOUR EMAIL" className="framer-form-input framer-form-input-empty" defaultValue="" />
                        </div>
                      </label>
                      <label className="framer-1ou9fyk" data-framer-name="Message">
                        <div className="framer-form-text-input framer-form-input-wrapper framer-sv838c framer-form-textarea-input-type">
                          <textarea required name="Message" placeholder="MESSAGE" className="framer-form-input" />
                        </div>
                      </label>
                    </div>
                    <div className="framer-14ydo5n" data-framer-name="Button">
                      <div className="framer-ziugmu-container">
                        <button type="submit" className="framer-2unnL framer-kUAeW framer-hxJ1T framer-17r62gn framer-v-7spl7l" data-framer-name="Disabled" data-reset="button" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))","opacity":"0.5"}} data-fx-hover-variant="framer-2unnL">
                          <div className="framer-enjq82" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-1lwpl3i":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))","--framer-paragraph-spacing":"0px","opacity":"0","transform":"none"}}>
                            <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--extracted-1lwpl3i, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0)))"}}>
                              SUBMIT
                            </h5>
                          </div>
                          <div className="framer-199a0lv" data-framer-name="Icons">
                            <div data-framer-name="Triangle 1" className="framer-bFwlH framer-8t7lla" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))"}} />
                            <div data-framer-name="Triangle 2" className="framer-bFwlH framer-1n6qf14" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))"}} />
                            <div data-framer-name="Triangle 3" className="framer-bFwlH framer-1whmdh2" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))"}} />
                          </div>
                          <div className="framer-i4lb6i" data-framer-name="Button Text 1" data-framer-component-type="RichTextContainer" style={{"--extracted-1lwpl3i":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                            <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--extracted-1lwpl3i, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0)))"}}>
                              SUBMIT
                            </h5>
                          </div>
                          <div className="framer-zv73ut" data-framer-name="Button Text 2" data-framer-component-type="RichTextContainer" style={{"--extracted-1lwpl3i":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                            <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--extracted-1lwpl3i, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0)))"}}>
                              SUBMIT
                            </h5>
                          </div>
                        </button>
                      </div>
                      <div className="framer-10klyl3" data-framer-name="Privacy Policy" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="framer-10klyl3">
                        <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                          {"By submitting, you consent to my "}
                          <a className="framer-text framer-styles-preset-1tsg3it" data-styles-preset="xIvem5Paf" href="/privacy-policy" target="_blank">
                            Privacy Policy.
                          </a>
                        </p>
                      </div>
                    </div>
                    <input type="text" name="website" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="company" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="message" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="subject" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="title" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="description" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="feedback" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="notes" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="details" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="remarks" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                    <input type="text" name="comments" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="ssr-variant hidden-1qv14n6 hidden-1smrl3k">
          <div className="framer-1u02036" style={{"willChange":"transform","opacity":"0","transform":"translateY(60px)"}} data-fx="framer-1u02036">
            <div className="framer-1k023i8" data-framer-name="Content" style={{"opacity":"1","transform":"none"}} data-fx="framer-1k023i8">
              <div className="framer-qz1co7" data-framer-name="Name">
                <div className="framer-oo1trl" data-framer-name="Name" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"0","transform":"translateY(-25px)"}} data-fx="framer-oo1trl">
                  <h5 className="framer-text framer-styles-preset-1gt3mjf" data-styles-preset="y4e2R82UM" style={{"--framer-text-color":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}}>
                    {`${profile.name} `}
                    <span style={{"--framer-text-color":"var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"}} className="framer-text">
                      {`/ ${profile.location}`}
                    </span>
                  </h5>
                </div>
                <div className="framer-v6g9ji" data-framer-name="Job Title" data-framer-component-type="RichTextContainer" style={{"justifyContent":"flex-end","willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-v6g9ji">
                  <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-color":"var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"}}>
                    {profile.role}
                  </p>
                </div>
              </div>
              <div className="framer-asiitz" data-framer-name="Message" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"0","transform":"translateY(30px)"}} data-fx="framer-asiitz">
                <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                  {`${page.intro} ${profile.email}`}
                </h6>
              </div>
            </div>
            <div className="framer-dyxc55" data-framer-name="Form" style={{"willChange":"transform","opacity":"0","transform":"translateY(45px)"}} data-fx="framer-dyxc55">
              <div className="framer-1mx6n1s" data-framer-name="Form">
                <form className="framer-zhvhtv" method="post" data-framer-form="">
                  <div className="framer-uiza1o" data-framer-name="Forms">
                    <label className="framer-zzyexf" data-framer-name="Name">
                      <div className="framer-form-text-input framer-form-input-wrapper framer-e0p2v3 framer-form-text-input-type">
                        <input type="text" required name="Name" placeholder="YOUR NAME" className="framer-form-input framer-form-input-empty" defaultValue="" />
                      </div>
                    </label>
                    <label className="framer-23rhyz" data-framer-name="Email">
                      <div className="framer-form-text-input framer-form-input-wrapper framer-1xncb4v">
                        <input type="email" required name="Email" placeholder="YOUR EMAIL" className="framer-form-input framer-form-input-empty" defaultValue="" />
                      </div>
                    </label>
                    <label className="framer-1ou9fyk" data-framer-name="Message">
                      <div className="framer-form-text-input framer-form-input-wrapper framer-sv838c framer-form-textarea-input-type">
                        <textarea required name="Message" placeholder="MESSAGE" className="framer-form-input" />
                      </div>
                    </label>
                  </div>
                  <div className="framer-14ydo5n" data-framer-name="Button">
                    <div className="framer-ziugmu-container">
                      <button type="submit" className="framer-2unnL framer-kUAeW framer-hxJ1T framer-17r62gn framer-v-7spl7l" data-framer-name="Disabled" data-reset="button" style={{"backgroundColor":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))","opacity":"0.5"}} data-fx-hover-variant="framer-2unnL">
                        <div className="framer-enjq82" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-1lwpl3i":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))","--framer-paragraph-spacing":"0px","opacity":"0","transform":"none"}}>
                          <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--extracted-1lwpl3i, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0)))"}}>
                            SUBMIT
                          </h5>
                        </div>
                        <div className="framer-199a0lv" data-framer-name="Icons">
                          <div data-framer-name="Triangle 1" className="framer-bFwlH framer-8t7lla" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))"}} />
                          <div data-framer-name="Triangle 2" className="framer-bFwlH framer-1n6qf14" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))"}} />
                          <div data-framer-name="Triangle 3" className="framer-bFwlH framer-1whmdh2" style={{"--3gcdfe":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))"}} />
                        </div>
                        <div className="framer-i4lb6i" data-framer-name="Button Text 1" data-framer-component-type="RichTextContainer" style={{"--extracted-1lwpl3i":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                          <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--extracted-1lwpl3i, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0)))"}}>
                            SUBMIT
                          </h5>
                        </div>
                        <div className="framer-zv73ut" data-framer-name="Button Text 2" data-framer-component-type="RichTextContainer" style={{"--extracted-1lwpl3i":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                          <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--extracted-1lwpl3i, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(0, 0, 0)))"}}>
                            SUBMIT
                          </h5>
                        </div>
                      </button>
                    </div>
                    <div className="framer-10klyl3" data-framer-name="Privacy Policy" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"0","transform":"translateY(20px)"}} data-fx="framer-10klyl3">
                      <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-8aca1577-3215-4424-9c20-7dcb48fa6635, rgb(217, 217, 217))"}}>
                        {"By submitting, you consent to my "}
                        <a className="framer-text framer-styles-preset-1tsg3it" data-styles-preset="xIvem5Paf" href="/privacy-policy" target="_blank">
                          Privacy Policy.
                        </a>
                      </p>
                    </div>
                  </div>
                  <input type="text" name="website" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                  <input type="text" name="company" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                  <input type="text" name="message" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                  <input type="text" name="subject" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                  <input type="text" name="title" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                  <input type="text" name="description" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                  <input type="text" name="feedback" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                  <input type="text" name="notes" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                  <input type="text" name="details" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                  <input type="text" name="remarks" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                  <input type="text" name="comments" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" style={{"position":"absolute","transform":"scale(0)"}} data-1p-ignore="true" data-lpignore="true" data-form-type="other" data-bwignore="true" defaultValue="" />
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
