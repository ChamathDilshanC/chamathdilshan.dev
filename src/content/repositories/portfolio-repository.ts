/**
 * @file portfolio-repository.ts
 * @description The single read boundary between page components and content.
 * Pages call these methods and never import fixtures or the API directly, so
 * Phase 02 can swap the local implementation for an API-backed one without
 * touching any UI component.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type {
  AboutPageContent,
  Article,
  ChatContent,
  Credential,
  InterfaceText,
  ExperienceEntry,
  HomeContent,
  LegalDocument,
  Navigation,
  PageContent,
  Profile,
  Project,
  SeoContent,
  Skill,
} from "@/content/contracts";

/** Neighbouring entries for "previous / next" navigation. */
export interface Adjacent<T> {
  previous: T | null;
  next: T | null;
}

export interface PortfolioContentRepository {
  getProfile(): Promise<Profile>;
  getNavigation(): Promise<Navigation>;
  getHomeContent(): Promise<HomeContent>;
  getAboutContent(): Promise<AboutPageContent>;
  /** Headings, statements and search text of the work, thoughts and contact pages. */
  getPageContent(): Promise<PageContent>;
  getSeoContent(): Promise<SeoContent>;
  getChatContent(): Promise<ChatContent>;
  /** Labels, headings and buttons built into the page templates. */
  getInterfaceText(): Promise<InterfaceText>;

  /** All projects, featured first, then newest first. */
  getProjects(): Promise<Project[]>;
  getProjectBySlug(slug: string): Promise<Project | null>;
  /** Projects in the given slug order; unknown slugs are skipped. */
  getProjectsBySlugs(slugs: readonly string[]): Promise<Project[]>;
  getAdjacentProjects(slug: string): Promise<Adjacent<Project>>;

  /** All articles, newest first. */
  getArticles(): Promise<Article[]>;
  getArticleBySlug(slug: string): Promise<Article | null>;
  getAdjacentArticles(slug: string): Promise<Adjacent<Article>>;

  getExperience(): Promise<ExperienceEntry[]>;
  getSkills(): Promise<Skill[]>;
  /** Published certificates and badges, newest issue first. */
  getCredentials(): Promise<Credential[]>;
  getLegalDocument(slug: LegalDocument["slug"]): Promise<LegalDocument>;
}
