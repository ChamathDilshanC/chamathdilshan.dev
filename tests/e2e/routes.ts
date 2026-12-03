/**
 * @file routes.ts
 * @description Public routes exercised by every end-to-end spec. Detail
 * slugs come from the Phase 01 fixtures.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import projects from "../../content/fixtures/projects.json";
import articles from "../../content/fixtures/articles.json";

const firstProject = (projects as Array<{ slug: string }>)[0]!.slug;
const firstArticle = (articles as Array<{ slug: string }>)[0]!.slug;

export const PUBLIC_ROUTES = [
  { path: "/", name: "home" },
  { path: "/work", name: "work" },
  { path: `/work/${firstProject}`, name: "work-detail" },
  { path: "/about", name: "about" },
  { path: "/thoughts", name: "thoughts" },
  { path: `/thoughts/${firstArticle}`, name: "article" },
  { path: "/contact", name: "contact" },
  { path: "/privacy-policy", name: "privacy" },
  { path: "/terms-of-use", name: "terms" },
] as const;

export const FIRST_PROJECT = firstProject;
export const FIRST_ARTICLE = firstArticle;
