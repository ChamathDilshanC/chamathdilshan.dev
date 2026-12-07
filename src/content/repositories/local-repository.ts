/**
 * @file local-repository.ts
 * @description Phase 01 content repository backed by typed local fixtures.
 * Works with no backend running. Returned values are fresh copies so a caller
 * can never mutate shared fixture state.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { Article, ArticleRecord, Credential, ExperienceEntry, Project, Skill } from "@/content/contracts";
import articleRecords from "@/content/fixtures/articles.json";
import credentialRecords from "@/content/fixtures/credentials.json";
import experienceRecords from "@/content/fixtures/experience.json";
import { home } from "@/content/fixtures/home";
import { interfaceText } from "@/content/fixtures/interface";
import { aboutPage, chatContent, legalDocuments, pageContent, seoContent } from "@/content/fixtures/pages";
import { navigation, profile } from "@/content/fixtures/profile";
import projectRecords from "@/content/fixtures/projects.json";
import skillRecords from "@/content/fixtures/skills.json";
import type { Adjacent, PortfolioContentRepository } from "./portfolio-repository";

/** Deep copy for plain JSON-compatible data. */
const clone = <T>(value: T): T => structuredClone(value);

/**
 * Orders projects featured first, then by year (newest first), keeping the
 * source order as the final tie-breaker so the result is deterministic.
 */
export function sortProjects(projects: readonly Project[]): Project[] {
  return projects
    .map((project, index) => ({ project, index }))
    .sort(
      (a, b) =>
        Number(b.project.featured) - Number(a.project.featured) ||
        b.project.year.localeCompare(a.project.year) ||
        a.index - b.index,
    )
    .map(({ project }) => project);
}

/** Finds the entries either side of `slug` in an ordered list. */
export function adjacentBySlug<T extends { slug: string }>(items: readonly T[], slug: string): Adjacent<T> {
  const index = items.findIndex((item) => item.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return { previous: items[index - 1] ?? null, next: items[index + 1] ?? null };
}

export class LocalPortfolioRepository implements PortfolioContentRepository {
  private readonly projects: Project[];
  private readonly articles: Article[];

  constructor(
    projects: readonly Project[] = projectRecords as Project[],
    articles: readonly ArticleRecord[] = articleRecords as ArticleRecord[],
  ) {
    this.projects = sortProjects(projects);
    const author = { name: profile.name, avatar: profile.portraits.avatar };
    this.articles = [...articles]
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
      .map((record) => ({ ...record, author }));
  }

  async getProfile() {
    return clone(profile);
  }

  async getNavigation() {
    return clone(navigation);
  }

  async getChatContent() {
    return clone(chatContent);
  }

  async getInterfaceText() {
    return clone(interfaceText);
  }

  async getHomeContent() {
    return clone(home);
  }

  async getAboutContent() {
    return clone(aboutPage);
  }

  async getPageContent() {
    return clone(pageContent);
  }

  async getSeoContent() {
    return clone(seoContent);
  }

  async getProjects() {
    return clone(this.projects);
  }

  async getProjectBySlug(slug: string) {
    const project = this.projects.find((item) => item.slug === slug);
    return project ? clone(project) : null;
  }

  async getProjectsBySlugs(slugs: readonly string[]) {
    return clone(slugs.flatMap((slug) => this.projects.filter((item) => item.slug === slug)));
  }

  async getAdjacentProjects(slug: string) {
    return clone(adjacentBySlug(this.projects, slug));
  }

  async getArticles() {
    return clone(this.articles);
  }

  async getArticleBySlug(slug: string) {
    const article = this.articles.find((item) => item.slug === slug);
    return article ? clone(article) : null;
  }

  async getAdjacentArticles(slug: string) {
    return clone(adjacentBySlug(this.articles, slug));
  }

  async getExperience() {
    return clone(experienceRecords as ExperienceEntry[]);
  }

  async getSkills() {
    return clone(skillRecords as Skill[]);
  }

  async getCredentials() {
    return clone(credentialRecords as Credential[]);
  }

  async getLegalDocument(slug: keyof typeof legalDocuments) {
    return clone(legalDocuments[slug]);
  }
}
