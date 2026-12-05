/**
 * @file SvgTemplates.tsx
 * @description Shared SVG symbol definitions referenced through <use href="#…"> elsewhere on the page.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

/**
 * Shared SVG symbol definitions referenced through <use href="#…"> elsewhere on the page.
 *
 * The markup is a faithful port of the original layout; class names are
 * stable hashes that map onto `src/styles/framer/framer.css`. Animated
 * elements are tagged with `data-fx*` attributes which the client-side
 * effects runtime (`src/lib/fx`) reads to drive motion.
 *
 * @returns {React.JSX.Element} The rendered markup.
 */
export function SvgTemplates(): React.JSX.Element {
  return (
    <div id="svg-templates" style={{"position":"absolute","overflow":"hidden","bottom":"0","left":"0","width":"0","height":"0","zIndex":"0","contain":"strict"}} aria-hidden="true">
      {"\n"}
      <svg viewBox="0 0 43 43" overflow="visible" id="svg61848797_380">
        <path d="M 21.5 0 C 33.374 0 43 9.626 43 21.5 C 43 33.374 33.374 43 21.5 43 C 9.626 43 0 33.374 0 21.5 C 0 9.626 9.626 0 21.5 0 Z" fill={"var(--token-e31c0057-6728-430d-a434-213e97779f9f, rgb(255, 0, 0)) /* {\"name\":\"Red\"} */"} />
      </svg>
      {"\n"}
    </div>
  );
}
