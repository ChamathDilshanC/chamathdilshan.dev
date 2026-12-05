/**
 * @file Content.tsx
 * @description Terms of use — “Content” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { SOCIAL_PROFILES } from "@/data/social";
/**
 * Terms of use — “Content” section (all breakpoints).
 *
 * Faithful port of the original markup for every breakpoint (`ssr-variant`
 * wrappers are shown / hidden by `src/styles/framer/breakpoints.css`).
 * Class names are stable hashes styled by the global and per-route
 * stylesheets; `data-fx*` attributes are read by the effects runtime.
 *
 * @returns {React.JSX.Element} The rendered markup.
 * @example
 * <Content />
 */
export function Content(): React.JSX.Element {
  return (
    <section className="framer-1i5r6m8" data-framer-name="Content" id="privacy-policy">
      <div className="framer-1k4nnem" data-border="true" data-framer-name="Section 1 - Who We Are" id="trigger">
        <div className="framer-1bk9864" data-framer-name="Header">
          <div className="framer-6yygus" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
              1. WHO WE ARE
            </h4>
          </div>
          <div className="framer-1afojni" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              This website is operated by:
            </h6>
          </div>
        </div>
        <div className="framer-tfrg4y" data-framer-name="Content">
          <div className="framer-t86u40" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              Chamath Dilshan
            </p>
            <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              Independent Software Engineer
            </p>
            <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              Working remotely
            </p>
            <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              GMT +5:30
            </p>
            <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              Sri Lanka
            </p>
          </div>
        </div>
        <div className="framer-cpn6d6" data-framer-name="Content">
          <div className="framer-1jgkytn" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
              Email
            </h6>
          </div>
          <div className="framer-kor2in" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              <a className="framer-text framer-styles-preset-1vrt0lb" data-styles-preset="z821TIquw" href="mailto:chamathdilshan.dev@gmail.com" target="_blank" rel="">
                chamathdilshan.dev@gmail.com
              </a>
            </p>
          </div>
        </div>
        <div className="framer-5uorfp" data-framer-name="Content">
          <div className="framer-xhirmb" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
              GitHub
            </h6>
          </div>
          <div className="framer-152kllo" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              <a className="framer-text framer-styles-preset-1vrt0lb" data-styles-preset="z821TIquw" href={SOCIAL_PROFILES.github.url} target="_blank" rel="noopener noreferrer">
                github.com/ChamathDilshanC
              </a>
            </p>
          </div>
        </div>
      </div>
      <div className="framer-1qq28ga" data-border="true" data-framer-name="Section 2 - Using The Website" id="trigger-1">
        <div className="framer-fbrvq8" data-framer-name="Header">
          <div className="framer-kpz9bs" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
              2. USING THIS WEBSITE
            </h4>
          </div>
          <div className="framer-88x4r6" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              You agree to use this website only for lawful purposes. You must not:
            </h6>
          </div>
        </div>
        <div className="framer-fp964l" data-framer-name="Content">
          <div className="framer-r2kyk0" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <ul className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              <li data-preset-tag="p" className="framer-text">
                <p style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}} className="framer-text">
                  misuse the site or attempt to hack, disrupt, or damage it
                  <br className="framer-text" />
                  <br className="framer-text trailing-break" />
                </p>
              </li>
              <li data-preset-tag="p" className="framer-text">
                <p style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}} className="framer-text">
                  copy or replicate content without permission
                  <br className="framer-text" />
                  <br className="framer-text trailing-break" />
                </p>
              </li>
              <li data-preset-tag="p" className="framer-text">
                <p style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}} className="framer-text">
                  use any material from this site for illegal or harmful activity
                  <br className="framer-text" />
                  <br className="framer-text trailing-break" />
                </p>
              </li>
              <li data-preset-tag="p" className="framer-text">
                <p style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}} className="framer-text">
                  attempt to gain unauthorised access to servers, data, or systems connected to this site
                </p>
              </li>
            </ul>
          </div>
        </div>
        <div className="framer-tyiqzv" data-framer-name="Footer">
          <div className="framer-1sq6fpr" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <p className="framer-text framer-styles-preset-v1zc9k" data-styles-preset="bJtpQ5zjx" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              We reserve the right to suspend or block access if misuse is detected.
            </p>
          </div>
        </div>
      </div>
      <div className="framer-1qqdrca" data-border="true" data-framer-name="Section 3 - Content Ownership" id="trigger-2">
        <div className="framer-1vbbrw3" data-framer-name="Header">
          <div className="framer-vhecms" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
              3. Content Ownership
            </h4>
          </div>
          <div className="framer-14fp5jd" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              All content on this website, including text, images, graphics, design, layout, and media, belongs to Chamath Dilshan or is used with permission.
            </h6>
          </div>
        </div>
        <div className="framer-hv3oae" data-framer-name="Content">
          <div className="framer-1xrfz96" data-framer-name="Content">
            <div className="framer-131b7ua" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                You may:
              </h6>
            </div>
            <div className="framer-1hot6zm" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <ul className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                <li data-preset-tag="p" className="framer-text">
                  <p style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}} className="framer-text">
                    view the site
                    <br className="framer-text" />
                    <br className="framer-text trailing-break" />
                  </p>
                </li>
                <li data-preset-tag="p" className="framer-text">
                  <p style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}} className="framer-text">
                    share publicly available pages for personal, non-commercial purposes
                  </p>
                </li>
              </ul>
            </div>
          </div>
          <div className="framer-1cvogi6" data-framer-name="Content">
            <div className="framer-1st392r" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                You may not:
              </h6>
            </div>
            <div className="framer-a7t4xf" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <ul className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw">
                <li data-preset-tag="p" className="framer-text">
                  <p className="framer-text">
                    copy content
                    <br className="framer-text" />
                    <br className="framer-text trailing-break" />
                  </p>
                </li>
                <li data-preset-tag="p" className="framer-text">
                  <p className="framer-text">
                    resell material
                    <br className="framer-text" />
                    <br className="framer-text trailing-break" />
                  </p>
                </li>
                <li data-preset-tag="p" className="framer-text">
                  <p className="framer-text">
                    claim ownership of any work
                    <br className="framer-text" />
                    <br className="framer-text trailing-break" />
                  </p>
                </li>
                <li data-preset-tag="p" className="framer-text">
                  <p className="framer-text">
                    use content without written permission
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="framer-4mpbds" data-framer-name="Footer">
          <div className="framer-1pp5c91" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <p className="framer-text framer-styles-preset-v1zc9k" data-styles-preset="bJtpQ5zjx" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              If you wish to license or use any material, please contact us.
            </p>
          </div>
        </div>
      </div>
      <div className="framer-15la0a6" data-border="true" data-framer-name="Section 4 - Accuracy & Information" id="trigger-3">
        <div className="framer-1pw3uk9" data-framer-name="Header">
          <div className="framer-goz37h" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
              {"4. ACCURACY & INFORMATION"}
            </h4>
          </div>
          <div className="framer-1n1ff2n" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              We aim to keep all information accurate and up to date, but:
            </h6>
          </div>
        </div>
        <div className="framer-11a18vm" data-framer-name="Content">
          <div className="framer-18mlvei" data-framer-name="Content">
            <div className="framer-3ovpkm" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <ul className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw">
                <li data-preset-tag="p" className="framer-text">
                  <p className="framer-text">
                    content may sometimes include errors or outdated information
                    <br className="framer-text" />
                    <br className="framer-text trailing-break" />
                  </p>
                </li>
                <li data-preset-tag="p" className="framer-text">
                  <p className="framer-text">
                    we do not guarantee accuracy, completeness, or reliability of content
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="framer-168abfl" data-framer-name="Footer">
          <div className="framer-z50h3f" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <p className="framer-text framer-styles-preset-v1zc9k" data-styles-preset="bJtpQ5zjx" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              Use of information on this site is at your own discretion.
            </p>
          </div>
        </div>
      </div>
      <div className="framer-dg5a02" data-border="true" data-framer-name="Section 5 - External Links" id="trigger-4">
        <div className="framer-7dwdqr" data-framer-name="Header">
          <div className="framer-vu3ic1" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
              5. EXTERNAL LINKS
            </h4>
          </div>
          <div className="framer-yugr25" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              This site may include links to other websites. We are not responsible for:
            </h6>
          </div>
        </div>
        <div className="framer-7ir6sh" data-framer-name="Content">
          <div className="framer-1u4s55o" data-framer-name="Content">
            <div className="framer-18bsg1p" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <ul className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw">
                <li data-preset-tag="p" className="framer-text">
                  <p className="framer-text">
                    external site content
                    <br className="framer-text" />
                    <br className="framer-text trailing-break" />
                  </p>
                </li>
                <li data-preset-tag="p" className="framer-text">
                  <p className="framer-text">
                    privacy policies of other platforms
                    <br className="framer-text" />
                    <br className="framer-text trailing-break" />
                  </p>
                </li>
                <li data-preset-tag="p" className="framer-text">
                  <p className="framer-text">
                    any loss or damage caused by using them
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="framer-1u4g4nr" data-framer-name="Footer">
          <div className="framer-14c9lux" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <p className="framer-text framer-styles-preset-v1zc9k" data-styles-preset="bJtpQ5zjx" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              You should check their terms before using those sites.
            </p>
          </div>
        </div>
      </div>
      <div className="framer-zuq8tx" data-border="true" data-framer-name="Section 6 - Liablility" id="trigger-5">
        <div className="framer-1dq4yul" data-framer-name="Header">
          <div className="framer-1q5tdap" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
              6. LIABILITY
            </h4>
          </div>
          <div className="framer-4bney9" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              To the fullest extent permitted by law:
            </h6>
          </div>
        </div>
        <div className="framer-25ms9b" data-framer-name="Content">
          <div className="framer-9skk3s" data-framer-name="Content">
            <div className="framer-1kjs4ul" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <ul className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw">
                <li data-preset-tag="p" className="framer-text">
                  <p className="framer-text">
                    we are not responsible for any direct, indirect, incidental, or consequential loss or damage arising from your use of this site
                    <br className="framer-text" />
                    <br className="framer-text trailing-break" />
                  </p>
                </li>
                <li data-preset-tag="p" className="framer-text">
                  <p className="framer-text">
                    we do not guarantee uninterrupted or error-free operation of the website
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="framer-yqze6u" data-framer-name="Footer">
          <div className="framer-87orgm" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <p className="framer-text framer-styles-preset-v1zc9k" data-styles-preset="bJtpQ5zjx" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              You use the site at your own risk.
            </p>
          </div>
        </div>
      </div>
      <div className="framer-hk1xna" data-border="true" data-framer-name="Section 7 - Privacy & Data" id="trigger-6">
        <div className="framer-89hhry" data-framer-name="Header">
          <div className="framer-15xnjbr" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
              {"7. PRIVACY & DATA"}
            </h4>
          </div>
          <div className="framer-1tdgv0v" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              Your privacy matters to us. Please see our Privacy Policy to understand:
            </h6>
          </div>
        </div>
        <div className="framer-10tqe79" data-framer-name="Content">
          <div className="framer-1xd78gk" data-framer-name="Content">
            <div className="framer-mfs9wr" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <ul className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw">
                <li data-preset-tag="p" className="framer-text">
                  <p className="framer-text">
                    what data we collect
                    <br className="framer-text" />
                    <br className="framer-text trailing-break" />
                  </p>
                </li>
                <li data-preset-tag="p" className="framer-text">
                  <p className="framer-text">
                    why we collect it
                    <br className="framer-text" />
                    <br className="framer-text trailing-break" />
                  </p>
                </li>
                <li data-preset-tag="p" className="framer-text">
                  <p className="framer-text">
                    how it is used
                    <br className="framer-text" />
                    <br className="framer-text trailing-break" />
                  </p>
                </li>
                <li data-preset-tag="p" className="framer-text">
                  <p className="framer-text">
                    your rights
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="framer-1qhiynz" data-border="true" data-framer-name="Section 8 - Changes To These Terms" id="trigger-7">
        <div className="framer-1h7s2mi" data-framer-name="Header">
          <div className="framer-1qb4v3m" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
              8. CHANGES TO THESE TERMS
            </h4>
          </div>
          <div className="framer-f62931" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              {"We may update these Terms of Use from time to time. If changes are made, the updated version will be posted here with a revised date.  "}
              <br className="framer-text" />
              <br className="framer-text" />
              By continuing to use the site, you accept any changes.
            </h6>
          </div>
        </div>
      </div>
      <div className="framer-6ll01q" data-border="true" data-framer-name="Section 9 - Governing Law" id="trigger-8">
        <div className="framer-1dy9ug2" data-framer-name="Header">
          <div className="framer-12oad1j" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
              9. GOVERNING LAW
            </h4>
          </div>
          <div className="framer-djmdki" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              These Terms of Use are governed by the laws of Sri Lanka, and any disputes will be handled by the courts of Sri Lanka.
            </h6>
          </div>
        </div>
      </div>
      <div className="framer-154w845" data-border="true" data-framer-name="Section 10 - Contact" id="trigger-9">
        <div className="framer-1dbra25" data-framer-name="Header">
          <div className="framer-1mm00u1" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
              10. CONTACT
            </h4>
          </div>
          <div className="framer-glt4kv" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              For any questions regarding these Terms, please contact:
            </h6>
          </div>
        </div>
        <div className="framer-qt7lp2" data-framer-name="Content">
          <div className="framer-1bym7nf" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
              Email
            </h6>
          </div>
          <div className="framer-88avuj" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              <a className="framer-text framer-styles-preset-1vrt0lb" data-styles-preset="z821TIquw" href="mailto:chamathdilshan.dev@gmail.com" target="_blank" rel="">
                chamathdilshan.dev@gmail.com
              </a>
            </p>
          </div>
        </div>
        <div className="framer-fmarrz" data-framer-name="Content">
          <div className="framer-qawd1g" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
              Address
            </h6>
          </div>
          <div className="framer-qdbueh" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              Chamath Dilshan
            </p>
            <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              Independent Software Engineer
            </p>
            <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              Working remotely
            </p>
            <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              GMT +5:30
            </p>
            <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              Sri Lanka
            </p>
          </div>
        </div>
        <div className="framer-no8p3" data-framer-name="Content">
          <div className="framer-bjdh3y" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
              GitHub
            </h6>
          </div>
          <div className="framer-1v12td7" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
              <a className="framer-text framer-styles-preset-1vrt0lb" data-styles-preset="z821TIquw" href={SOCIAL_PROFILES.github.url} target="_blank" rel="noopener noreferrer">
                github.com/ChamathDilshanC
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
