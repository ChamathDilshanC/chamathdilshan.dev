/**
 * @file Header.tsx
 * @description Privacy policy — “Header” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

/**
 * Privacy policy — “Header” section (all breakpoints).
 *
 * Faithful port of the original markup for every breakpoint (`ssr-variant`
 * wrappers are shown / hidden by `src/styles/framer/breakpoints.css`).
 * Class names are stable hashes styled by the global and per-route
 * stylesheets; `data-fx*` attributes are read by the effects runtime.
 *
 * @returns {React.JSX.Element} The rendered markup.
 * @example
 * <Header />
 */
export function Header(): React.JSX.Element {
  return (
    <section className="framer-1tkt13w" data-framer-name="Header">
      <div className="framer-73mhzv" data-framer-name="Content">
        <div className="framer-1tqyu7x" data-framer-name="Header">
          <div className="framer-gz61g8" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h1 className="framer-text framer-styles-preset-12opk28" data-styles-preset="obFvhl3P1" dir="auto" style={{"--framer-text-alignment":"start","--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
              Privacy Policy
            </h1>
          </div>
        </div>
        <div className="framer-sitqxc" data-framer-name="Description">
          <div className="ssr-variant hidden-138cugt">
            <div className="framer-ytqyq8" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                Chamath Dilshan respects your privacy and is committed to explaining how we collect, use, and protect your personal data on this website, as we genuinely care about your information, how it is handled, and ensuring its safety.
              </h4>
            </div>
          </div>
          <div className="ssr-variant hidden-l0x41m hidden-1c3y1d0">
            <div className="framer-ytqyq8" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <h4 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                Chamath Dilshan respects your privacy and is committed to explaining how we collect, use, and protect your personal data on this website, as we genuinely care about your information, how it is handled, and ensuring its safety.
              </h4>
            </div>
          </div>
          <div className="framer-1d7iyz" data-framer-name="Date">
            <div className="framer-1v8y61w" data-framer-name="label" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                {"Updated: "}
              </p>
            </div>
            <div className="framer-yieri3" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                4 December 2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
