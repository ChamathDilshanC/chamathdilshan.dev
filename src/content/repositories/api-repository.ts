/**
 * @file api-repository.ts
 * @description The content repository backed by the live FastAPI backend.
 *
 * Reads are cached by Next.js under the same tags the backend revalidates
 * after an admin save (lib/cache-tags.ts). If the API is unreachable or
 * answers with an error, each read falls back to the bundled fixtures, so
 * pages stay renderable; the failure is logged. While a signed-in owner is
 * previewing, content comes from the draft endpoints and nothing is cached.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
import type { Article, ArticleRecord, Credential, ExperienceEntry, LegalDocument, Project, Skill } from "@/content/contracts";
import { editorialFallback } from "@/content/fixtures/editorial";
import {
  mapArticle,
  mapCredential,
  mapExperience,
  mapProject,
  mapSkills,
  type ApiCredential,
  type ApiExperience,
  type ApiPost,
  type ApiProject,
  type ApiSkill,
} from "@/content/mappers/from-api";
import { fromSections, type EditorialContent, type Sections } from "@/content/mappers/sections";
import { apiGet } from "@/lib/api";
import { TAG, TTL } from "@/lib/cache-tags";
import { PREVIEW_HEADER, readPreviewToken } from "@/lib/preview";
import { adjacentBySlug, LocalPortfolioRepository, sortProjects } from "./local-repository";
import type { PortfolioContentRepository } from "./portfolio-repository";

export interface ApiRepositoryOptions {
  /** HTTP read; replaced in tests. */
  get?: typeof apiGet;
  /** The current preview pass, or null for a normal visitor. */
  previewToken?: () => Promise<string | null>;
  /** Used for anything the API cannot provide. */
  fallback?: PortfolioContentRepository;
}

export class ApiPortfolioRepository implements PortfolioContentRepository {
  private readonly get: typeof apiGet;
  private readonly previewToken: () => Promise<string | null>;
  private readonly fallback: PortfolioContentRepository;
  /** One request per resource for the lifetime of this instance (one page render). */
  private readonly memo = new Map<string, Promise<unknown>>();

  constructor(options: ApiRepositoryOptions = {}) {
    this.get = options.get ?? apiGet;
    this.previewToken = options.previewToken ?? readPreviewToken;
    this.fallback = options.fallback ?? new LocalPortfolioRepository();
  }

  private once<T>(key: string, load: () => Promise<T>): Promise<T> {
    let pending = this.memo.get(key) as Promise<T> | undefined;
    if (!pending) {
      pending = load();
      this.memo.set(key, pending);
    }
    return pending;
  }

  /** Runs `load`, or returns the fallback (and logs why) when it fails. */
  private async read<T>(what: string, load: () => Promise<T>, otherwise: () => Promise<T>): Promise<T> {
    try {
      return await load();
    } catch (error) {
      console.error(`[content] ${what} unavailable from the API; using bundled content.`, error);
      return otherwise();
    }
  }

  /** The draft version of a resource while previewing, otherwise null. */
  private async draft<T>(path: string): Promise<T | null> {
    const token = await this.previewToken();
    if (!token) return null;
    return this.get<T>(path, { cache: "no-store", headers: { [PREVIEW_HEADER]: token } });
  }

  private async sections(): Promise<Sections> {
    const preview = await this.draft<{ sections: Sections }>("/api/preview/content");
    if (preview) return preview.sections;
    const published = await this.get<{ sections: Sections }>("/api/content", {
      tags: [TAG.content],
      revalidate: TTL.list,
    });
    return published.sections;
  }

  private editorial(): Promise<EditorialContent> {
    return this.once("editorial", () =>
      this.read(
        "page content",
        async () => fromSections(await this.sections(), editorialFallback),
        async () => structuredClone(editorialFallback),
      ),
    );
  }

  async getProfile() {
    return structuredClone((await this.editorial()).profile);
  }

  async getNavigation() {
    return structuredClone((await this.editorial()).navigation);
  }

  async getChatContent() {
    return structuredClone((await this.editorial()).chat);
  }

  async getInterfaceText() {
    return structuredClone((await this.editorial()).ui);
  }

  async getHomeContent() {
    return structuredClone((await this.editorial()).home);
  }

  async getAboutContent() {
    return structuredClone((await this.editorial()).about);
  }

  async getPageContent() {
    return structuredClone((await this.editorial()).pages);
  }

  async getSeoContent() {
    return structuredClone((await this.editorial()).seo);
  }

  async getLegalDocument(slug: LegalDocument["slug"]) {
    return structuredClone((await this.editorial()).legal[slug]);
  }

  getProjects(): Promise<Project[]> {
    return this.once("projects", () =>
      this.read(
        "projects",
        async () => {
          const rows =
            (await this.draft<ApiProject[]>("/api/preview/projects")) ??
            (await this.get<ApiProject[]>("/api/projects", { tags: [TAG.projects], revalidate: TTL.list }));
          return sortProjects(rows.map(mapProject));
        },
        () => this.fallback.getProjects(),
      ),
    );
  }

  async getProjectBySlug(slug: string) {
    return (await this.getProjects()).find((project) => project.slug === slug) ?? null;
  }

  async getProjectsBySlugs(slugs: readonly string[]) {
    const projects = await this.getProjects();
    return slugs.flatMap((slug) => projects.filter((project) => project.slug === slug));
  }

  async getAdjacentProjects(slug: string) {
    return adjacentBySlug(await this.getProjects(), slug);
  }

  getArticles(): Promise<Article[]> {
    return this.once("articles", async () => {
      const records = await this.read<ArticleRecord[]>(
        "articles",
        async () => {
          const rows =
            (await this.draft<ApiPost[]>("/api/preview/posts")) ??
            (await this.get<ApiPost[]>("/api/posts", { tags: [TAG.blog], revalidate: TTL.blogList }));
          return rows.map(mapArticle);
        },
        async () =>
          (await this.fallback.getArticles()).map(({ author: _author, ...record }) => {
            void _author;
            return record;
          }),
      );
      const profile = await this.getProfile();
      const author = { name: profile.name, avatar: profile.portraits.avatar };
      return records.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).map((record) => ({ ...record, author }));
    });
  }

  async getArticleBySlug(slug: string) {
    return (await this.getArticles()).find((article) => article.slug === slug) ?? null;
  }

  async getAdjacentArticles(slug: string) {
    return adjacentBySlug(await this.getArticles(), slug);
  }

  getExperience(): Promise<ExperienceEntry[]> {
    return this.once("experience", () =>
      this.read(
        "experience",
        async () =>
          (
            (await this.draft<ApiExperience[]>("/api/preview/experience")) ??
            (await this.get<ApiExperience[]>("/api/experience", { tags: [TAG.experience], revalidate: TTL.content }))
          ).map(mapExperience),
        () => this.fallback.getExperience(),
      ),
    );
  }

  getCredentials(): Promise<Credential[]> {
    return this.once("credentials", () =>
      this.read(
        "credentials",
        async () =>
          (
            (await this.draft<ApiCredential[]>("/api/preview/credentials")) ??
            (await this.get<ApiCredential[]>("/api/credentials", { tags: [TAG.credentials], revalidate: TTL.content }))
          ).map(mapCredential),
        () => this.fallback.getCredentials(),
      ),
    );
  }

  getSkills(): Promise<Skill[]> {
    return this.once("skills", () =>
      this.read(
        "skills",
        async () =>
          mapSkills(
            (await this.draft<ApiSkill[]>("/api/preview/skills")) ??
              (await this.get<ApiSkill[]>("/api/skills", { tags: [TAG.skills], revalidate: TTL.content })),
          ),
        () => this.fallback.getSkills(),
      ),
    );
  }
}
