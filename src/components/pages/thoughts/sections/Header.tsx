/**
 * @file Header.tsx
 * @description Thoughts (blog) index — “Header” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { Words } from "@/components/framer/Words";
import type { ThoughtsPageContent } from "@/content/contracts";

/**
 * Thoughts (blog) index — “Header” section (all breakpoints).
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
export function Header({ page }: { page: ThoughtsPageContent }): React.JSX.Element {
  return (
    <section className="framer-1cux2s7" data-framer-name="Header">
      <div className="ssr-variant hidden-kwz4zx">
        <div className="framer-4nwu1l" data-framer-name="Large Text" style={{"willChange":"transform","opacity":"0","transform":"translateY(-150px) scale(0.5)"}} data-fx="framer-4nwu1l">
          <svg className="framer-1mzobjy" data-framer-name="Title" data-framer-component-type="RichTextContainer" viewBox="0 0 1250.316705896441 241" style={{"transform":"none"}}>
            <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
              <h1 style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"241.45882370551107px","--framer-font-weight":"700","--framer-letter-spacing":"-0.08em","--framer-line-height":"100%","--framer-text-alignment":"left","--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-text-transform":"uppercase"}} className="framer-text">
                {page.heading.toUpperCase()}
              </h1>
            </foreignObject>
          </svg>
        </div>
      </div>
      <div className="ssr-variant hidden-wrdywn hidden-gg0fzl">
        <div className="framer-4nwu1l" data-framer-name="Large Text" style={{"opacity":"1","transform":"none"}} data-fx="framer-4nwu1l">
          <svg className="framer-1mzobjy" data-framer-name="Title" data-framer-component-type="RichTextContainer" viewBox="0 0 1250.316705896441 241" style={{"transform":"none"}}>
            <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
              <h1 style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"241.45882370551107px","--framer-font-weight":"700","--framer-letter-spacing":"-0.08em","--framer-line-height":"100%","--framer-text-alignment":"left","--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-text-transform":"uppercase"}} className="framer-text">
                {page.heading.toUpperCase()}
              </h1>
            </foreignObject>
          </svg>
        </div>
      </div>
      <div className="framer-13vvq8g" data-framer-name="Mini Text">
        <div className="framer-rrx9ak" data-framer-name="Tag">
          <div className="ssr-variant hidden-kwz4zx">
            <div className="framer-qtZmh framer-11vydsv" style={{"willChange":"transform","opacity":"1","transform":"translateY(60px)"}} data-fx="framer-11vydsv" />
          </div>
          <div className="ssr-variant hidden-wrdywn hidden-gg0fzl">
            <div className="framer-qtZmh framer-11vydsv" data-fx="framer-11vydsv" />
          </div>
          <div className="ssr-variant hidden-kwz4zx">
            <div className="framer-qkwb18" data-framer-name="Tag" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-qkwb18">
              <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                <Words text={page.kicker.toUpperCase()} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
              </p>
            </div>
          </div>
          <div className="ssr-variant hidden-wrdywn hidden-gg0fzl">
            <div className="framer-qkwb18" data-framer-name="Tag" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-qkwb18">
              <p className="framer-text framer-styles-preset-2hmrhw" data-styles-preset="mucjyMiot" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                {page.kicker.toUpperCase()}
              </p>
            </div>
          </div>
          <div className="framer-ivk20c-container">
            <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":false}"}>
              <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
            </div>
          </div>
        </div>
      </div>
      <div className="framer-1i0uypa" data-framer-name="Bottom">
        <div className="ssr-variant hidden-kwz4zx">
          <div className="framer-1r9hpi5" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1r9hpi5">
            <h2 className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" style={{"--framer-text-alignment":"left"}}>
              <span style={{"--framer-text-color":"var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"}} className="framer-text">
                <Words text={page.statement[0]} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
              </span>
              <br className="framer-text" />
              <span style={{"--framer-text-color":"var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"}} className="framer-text">
                <Words text={page.statement[1]} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                {" "}
                <span style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
              </span>
            </h2>
          </div>
        </div>
        <div className="ssr-variant hidden-wrdywn hidden-gg0fzl">
          <div className="framer-1r9hpi5" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1r9hpi5">
            <h2 className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" style={{"--framer-text-alignment":"left"}}>
              <span style={{"--framer-text-color":"var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"}} className="framer-text">
                {page.statement[0]}
              </span>
              <br className="framer-text" />
              <span style={{"--framer-text-color":"var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"}} className="framer-text">
                {`${page.statement[1]} `}
              </span>
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
