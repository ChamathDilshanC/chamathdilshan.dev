/**
 * @file Header.tsx
 * @description Terms of use — “Header” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

/**
 * Terms of use — “Header” section (all breakpoints).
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
    <section className="framer-amvze" data-framer-name="Header">
      <div className="framer-l1q6nz" data-framer-name="Content">
        <div className="framer-uhs71b" data-framer-name="Header">
          <div className="framer-ezqilg" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h1 className="framer-text framer-styles-preset-12opk28" data-styles-preset="obFvhl3P1" dir="auto" style={{"--framer-text-alignment":"start","--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
              terms of Use
            </h1>
          </div>
        </div>
        <div className="framer-135qrhr" data-framer-name="Description">
          <div className="ssr-variant hidden-n8m6gu">
            <div className="framer-gtifsr" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" dir="auto" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                These Terms of Use explain the rules for using this website. By visiting and using this site, you agree to follow these terms. If you do not agree, please do not continue using the site.
              </h4>
            </div>
          </div>
          <div className="ssr-variant hidden-1fftapx hidden-14y2miu">
            <div className="framer-gtifsr" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <h4 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" dir="auto" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                These Terms of Use explain the rules for using this website. By visiting and using this site, you agree to follow these terms. If you do not agree, please do not continue using the site.
              </h4>
            </div>
          </div>
          <div className="framer-1u9dbko" data-framer-name="Date">
            <div className="framer-1lp0mza" data-framer-name="label" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
              <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                {"Updated: "}
              </p>
            </div>
            <div className="framer-wxhk5o" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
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
