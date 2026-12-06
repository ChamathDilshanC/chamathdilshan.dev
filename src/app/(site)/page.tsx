/**
 * @file page.tsx
 * @description Home page: the twelve content sections inside the page
 *              root, the home-only stylesheet and effect data, and the
 *              client-side effects runtime. Navigation and footer come from
 *              the root layout.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-07
 */

import { StructuredData } from "@/components/layout/StructuredData";
import { SvgTemplates } from "@/components/layout/SvgTemplates";
import { routeMetadata } from "@/content/metadata";
import { EffectsRuntime } from "@/components/providers/EffectsRuntime";
import {
  About,
  ArtistStatement,
  Concept,
  CreativePhilosophy,
  Exhibition,
  FeaturedStudy,
  Hero,
  ImageGallery,
  Intro,
  Process,
  Resume,
  Showcase,
  WorkTypes,
} from "@/components/sections";
import homeFx from "@/data/fx/home.json";
import type { FxData } from "@/lib/fx/types";
import "@/styles/pages/home.css";

/** Home page metadata from the CMS (SEO defaults → home). */
export const generateMetadata = () => routeMetadata("/");

/** Class list of the page root; scopes all section styles and typography presets. */
const PAGE_CLASS =
  "framer-4SGL6 framer-kUAeW framer-SjGrE framer-T1Fbv framer-pFnP9 framer-EnPZz framer-XYXoI framer-2kKui framer-G6qzp framer-hxJ1T framer-U0lkC framer-SS5iy framer-18X1S framer-gQ3c2 framer-e68eR framer-147ebue";

/**
 * Renders the home page body.
 *
 * @returns {React.JSX.Element} The full page.
 */
export default function HomePage(): React.JSX.Element {
  return (
    <>
      <style data-framer-html-style="">{"html body { background: var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)); }"}</style>
      <div className={PAGE_CLASS} style={{ minHeight: "100vh", width: "auto", display: "contents" }}>
        <main className="framer-1g58826" data-framer-name="Main">
          <Hero />
          <Intro />
          <ImageGallery />
          <Concept />
          <Process />
          <FeaturedStudy />
          <WorkTypes />
          <ArtistStatement />
          <CreativePhilosophy />
          <Showcase />
          <Exhibition />
          {/* Before About: About is the template's sticky last section (the footer slides over it), so anything after it would scroll underneath. */}
          <Resume />
          <About />
        </main>
      </div>
      <SvgTemplates />
      {/* The home page is the owner's profile page: Person, WebSite and ProfilePage. */}
      <StructuredData profilePage />
      <EffectsRuntime data={homeFx as unknown as FxData} />
    </>
  );
}
