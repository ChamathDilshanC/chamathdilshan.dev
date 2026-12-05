/**
 * @file snapshot-content.mts
 * @description Refreshes the local content fixtures (content/fixtures/*.json)
 * from the public, read-only portfolio API. Performs GET requests only; it
 * never authenticates and never writes to the backend.
 *
 * Usage:
 *   node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/snapshot-content.mts [apiBaseUrl]
 *   npm run snapshot:content
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  mapArticle,
  mapExperience,
  mapProject,
  mapSkills,
  type ApiExperience,
  type ApiPost,
  type ApiProject,
  type ApiSkill,
} from "../content/mappers/from-api.ts";

const API = (process.argv[2] ?? process.env.NEXT_PUBLIC_API_URL ?? "https://api.chamathdilshan.com").replace(/\/$/, "");
const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "content", "fixtures");

async function get<T>(path: string): Promise<T> {
  const response = await fetch(`${API}${path}`, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`GET ${path} -> ${response.status}`);
  return (await response.json()) as T;
}

async function write(name: string, data: unknown): Promise<void> {
  await writeFile(join(OUT, name), `${JSON.stringify(data, null, 2)}\n`, "utf8");
  console.log(`wrote content/fixtures/${name}`);
}

const [projects, posts, experience, skills] = await Promise.all([
  get<ApiProject[]>("/api/projects"),
  get<ApiPost[]>("/api/posts"),
  get<ApiExperience[]>("/api/experience"),
  get<ApiSkill[]>("/api/skills"),
]);

await mkdir(OUT, { recursive: true });
await write("projects.json", projects.map(mapProject));
await write(
  "articles.json",
  posts.map(mapArticle).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
);
await write("experience.json", experience.map(mapExperience));
await write("skills.json", mapSkills(skills));
