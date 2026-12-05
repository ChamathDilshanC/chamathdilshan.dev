/**
 * @file WorkDetailPage.tsx
 * @description Work case-study page: the ported case-study template filled
 *              with one CMS project. Sections whose project fields are empty
 *              are left out (see docs/frontend/CMS_MAPPING.md).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-06
 */

import type { WorkProps } from "./data";
import { Hero } from "./sections/Hero";
import { ProjectInfo } from "./sections/ProjectInfo";
import { Overview } from "./sections/Overview";
import { Approach } from "./sections/Approach";
import { Challenge } from "./sections/Challenge";
import { Solution } from "./sections/Solution";
import { Achievements } from "./sections/Achievements";
import { FinalProduct } from "./sections/FinalProduct";
import { ShareOnSocial } from "./sections/ShareOnSocial";
import { MoreProjects } from "./sections/MoreProjects";

/** Class list of the page root; scopes the page's styles and typography presets. */
const PAGE_CLASS = "framer-2WIPV framer-HOb5R framer-sIbgx framer-SjGrE framer-e68eR framer-CrwLe framer-G6qzp framer-pFnP9 framer-hxJ1T framer-kUAeW framer-SXVPL framer-SS5iy framer-U0lkC framer-2kKui framer-XYXoI framer-gQ3c2 framer-1yhvz1a";

/**
 * One work case study, filled from the CMS.
 *
 * Renders the page-level background style, the page root and its sections.
 * Navigation and footer come from the site layout.
 *
 * @param props.project - The project shown.
 * @param props.more - Other projects for “More projects”.
 * @param props.testimonial - A visible testimonial linked to the project, or null.
 * @param props.skills - The owner's skills, for the tech stack logos (optional).
 * @returns {React.JSX.Element} The page body.
 * @example
 * <WorkDetailPage project={project} more={others} testimonial={null} />
 */
export function WorkDetailPage(props: WorkProps): React.JSX.Element {
  const { project, testimonial } = props;
  return (
    <>
      <style data-framer-html-style="">{"html body { background: var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255)); }"}</style>
      <div className={PAGE_CLASS} style={{"minHeight":"100vh","width":"auto","display":"contents"}}>
        <main className="framer-13f65r8" data-framer-name="Main">
          <Hero {...props} />
          <ProjectInfo {...props} />
          {project.introduction ? <Overview {...props} /> : null}
          {project.approach ? <Approach {...props} /> : null}
          {project.challenge ? <Challenge {...props} /> : null}
          {project.architecture.length > 0 ? <Solution {...props} /> : null}
          {(project.results?.length ?? 0) > 0 || testimonial ? <Achievements {...props} /> : null}
          <FinalProduct {...props} />
          <ShareOnSocial />
          {props.more.length > 0 ? <MoreProjects {...props} /> : null}
        </main>
      </div>
    </>
  );
}
