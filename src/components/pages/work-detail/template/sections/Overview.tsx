/**
 * @file Overview.tsx
 * @description Work case-study template — “Section 3 - Overview ” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { GrainEffect } from "@/components/effects/GrainEffect";
import { type WorkProps } from "../data";

/**
 * Work case-study template — “Section 3 - Overview ” section (all breakpoints).
 *
 * Faithful port of the original markup for every breakpoint (`ssr-variant`
 * wrappers are shown / hidden by `src/styles/framer/breakpoints.css`).
 * Class names are stable hashes styled by the global and per-route
 * stylesheets; `data-fx*` attributes are read by the effects runtime.
 *
 * @returns {React.JSX.Element} The rendered markup.
 * @example
 * <Overview />
 */
export function Overview({ project }: WorkProps): React.JSX.Element {
  return (
    <section className="framer-1up5fxh" data-framer-name="Section 3 - Overview ">
      <div className="framer-oia9xi" data-framer-name="BG">
        <div className="framer-1kj6lkt-container">
          <GrainEffect opacity={0.08} />
        </div>
      </div>
      <div className="framer-1yowbwk" data-framer-name="Content">
        <div className="framer-162rqt3" data-framer-name="Label" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
          <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
            (Introduction)
          </p>
        </div>
        <div className="ssr-variant hidden-10d7mb8">
          <div className="framer-gbjr4d" data-framer-name="Overview Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h3 className="framer-text framer-styles-preset-4op7i6" data-styles-preset="JJe7Y6neb" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"}}>
              {project.introduction}
            </h3>
          </div>
        </div>
        <div className="ssr-variant hidden-1yhvz1a hidden-oabn1r">
          <div className="framer-gbjr4d" data-framer-name="Overview Description" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
            <h3 className="framer-text framer-styles-preset-1oxe2wz" data-styles-preset="y3fVLexys" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"}}>
              {project.introduction}
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
