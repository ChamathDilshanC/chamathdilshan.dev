/**
 * @file entity-editor.tsx
 * @description Create and edit projects, articles, companies and credentials from the API
 * schemas. New records start hidden; existing ones are edited as drafts and
 * published explicitly.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-08
 */
"use client";

import { useRouter } from "next/navigation";
import { SparklesIcon } from "lucide-react";
import type { ReactNode } from "react";
import useSWR from "swr";
import { adminFetch, errorMessage, type JsonSchemaRoot } from "@/lib/admin/api";
import { contentPath, readState, VISIBILITY_FIELDS } from "@/lib/admin/content";
import { defaultFor, withDefaults } from "@/lib/admin/schema";
import { toast } from "@/lib/toast";
import { DraftEditor, omit, withoutFields } from "./draft-editor";
import { FormEditor } from "./form-editor";
import type { FieldGroup } from "./schema-form";
import { ADMIN } from "./shell";
import { Badge, ButtonLink, ErrorBanner, Notice, PageHeader, Spinner } from "./ui";
import { useContentState } from "./use-content-state";

type Kind = "project" | "post" | "experience" | "credential";

type Config = {
  api: string;
  list: string;
  listLabel: string;
  noun: string;
  /** Public URL: the prefix before the slug, or the page itself for records without a slug. */
  site: string;
  groups: FieldGroup[];
  /** The field that names a record (default "title"). */
  titleKey?: string;
  /** Badge labels for published / not published. */
  badge?: [string, string];
  /** The folder uploads go to. */
  folder: string;
  /** Header text for records without a slug. */
  intro?: string;
};

const CONFIG: Record<Kind, Config> = {
  project: {
    api: "/api/admin/projects",
    list: `${ADMIN}/projects`,
    listLabel: "Projects",
    noun: "project",
    site: "/work",
    folder: "projects",
    groups: [
      { title: "Basics", fields: ["title", "slug", "category", "year", "summary"] },
      {
        title: "Media",
        description: "The thumbnail shows on cards. The hero and gallery can be images or videos.",
        fields: ["thumbnail", "hero", "gallery"],
      },
      { title: "Story", fields: ["intro", "discover", "explore", "results"] },
      { title: "Details", fields: ["tech", "liveUrl", "repoUrl", "youtubeUrl"] },
      { title: "Studio presentation", description: "AI-generated content stays editable here. Evidence is retained with the project.", fields: ["template", "templateConfig", "studioContent", "seo", "repositories"] },
      { title: "Home page", fields: ["featured"] },
    ],
  },
  post: {
    api: "/api/admin/posts",
    list: `${ADMIN}/blog`,
    listLabel: "Journal",
    noun: "article",
    site: "/thoughts",
    folder: "journal",
    groups: [
      { title: "Basics", fields: ["title", "slug", "category", "date", "excerpt", "tags", "cover"] },
      { title: "Body", description: "Rich text with headings, lists, tables, code, images and video.", fields: ["body"] },
      {
        title: "Classic sections",
        description: "Shown only while the body above is empty. Each part has a heading, paragraphs, up to two images and up to two videos. Paragraphs accept **bold**, *italic*, `code` and [links](https://…).",
        fields: ["sections"],
      },
    ],
  },
  experience: {
    api: "/api/admin/experience",
    list: `${ADMIN}/experience`,
    listLabel: "Experience",
    noun: "company",
    site: "/about",
    folder: "experience",
    titleKey: "company",
    badge: ["Visible", "Hidden"],
    intro: "Shown on /about. Roles are listed newest first, joined into one path.",
    groups: [
      { title: "Company", fields: ["company", "location", "companyUrl", "logo"] },
      { title: "Roles", fields: ["roles"] },
      {
        title: "Documents",
        description: "Upload one or more view-only service letters, employment letters or certificates. The label becomes the public button text.",
        fields: ["documents"],
      },
    ],
  },
  credential: {
    api: "/api/admin/credentials",
    list: `${ADMIN}/credentials`,
    listLabel: "Credentials",
    noun: "credential",
    site: "/credentials",
    folder: "credentials",
    badge: ["Visible", "Hidden"],
    intro: "Shown on /credentials, newest issue first.",
    groups: [
      { title: "Credential", fields: ["kind", "title", "issuer", "issuerLogo", "description"] },
      {
        title: "Artwork",
        description: "Upload the badge image (Credly: Download → PNG) or a picture of the certificate. Images from other sites cannot be shown, so upload rather than link.",
        fields: ["image"],
      },
      { title: "Dates", fields: ["issuedOn", "expiresOn"] },
      { title: "Verification", description: "The public link visitors use to check it, and the ID printed on it.", fields: ["credentialUrl", "credentialId"] },
      { title: "Skills", fields: ["skills"] },
      {
        title: "Included certificates",
        description: "Certificates earned on the way to this one, such as the courses behind an AWS badge. They are listed inside its card, in this order; upload a picture of each certificate so visitors can open it.",
        fields: ["includes"],
      },
    ],
  },
};

const META = new Set(["id", "sortOrder", "createdAt", "updatedAt"]);

/** The editable part of an API record (the write models reject read-only fields). */
export function toInput(record: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(record).filter(([key]) => !META.has(key)));
}

/**
 * Chooses the editor for a record.
 *
 * @param kind - The collection.
 * @param id - The record, or null to create one.
 * @param imported - Starting values for a new record, e.g. an imported article.
 * @param aside - Extra content shown above the form.
 */
export function EntityEditor({ kind, id, imported, aside }: { kind: Kind; id: number | null; imported?: Record<string, unknown>; aside?: ReactNode }) {
  return id ? <ExistingEntity kind={kind} id={id} aside={aside} /> : <NewEntity kind={kind} imported={imported} aside={aside} />;
}

function Failed({ cfg, error }: { cfg: Config; error: unknown }) {
  return (
    <>
      <PageHeader title={`Edit ${cfg.noun}`} back={{ href: cfg.list, label: cfg.listLabel }} />
      <ErrorBanner>{errorMessage(error)}</ErrorBanner>
    </>
  );
}

function StudioLink({ exists }: { exists: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-[8px] bg-neutral-100 p-3 text-[13px]">
      <ButtonLink href={`${ADMIN}/projects/studio`} variant="secondary" icon={<SparklesIcon className="size-4" />}>
        {exists ? "Open GitHub AI Project Studio" : "Import from GitHub instead"}
      </ButtonLink>
    </div>
  );
}

/** A record that does not exist yet. It is created hidden from the site. */
function NewEntity({ kind, imported, aside }: { kind: Kind; imported?: Record<string, unknown>; aside?: ReactNode }) {
  const cfg = CONFIG[kind];
  const router = useRouter();
  const schema = useSWR<JsonSchemaRoot>(`/api/admin/schemas/${kind}`, { revalidateOnFocus: false });

  if (schema.error) return <Failed cfg={cfg} error={schema.error} />;
  if (!schema.data) return <Spinner />;

  const root = schema.data;
  const hidden = VISIBILITY_FIELDS[kind];
  const initial = omit(
    withDefaults(
      imported ?? {
        ...(defaultFor(root, root) as Record<string, unknown>),
        ...(kind === "post" ? { date: new Date().toISOString().slice(0, 10) } : {}),
      },
      root,
      root,
    ) as Record<string, unknown>,
    hidden,
  );

  return (
    <FormEditor
      back={{ href: cfg.list, label: cfg.listLabel }}
      title={`New ${cfg.noun}`}
      description={`Fill in the basics and save. A new ${cfg.noun} stays off the site until you publish it.`}
      schema={withoutFields(root, hidden)}
      initial={initial}
      aside={
        <>
          {kind === "project" && <StudioLink exists={false} />}
          {aside}
        </>
      }
      groups={cfg.groups}
      uploadFolder={`${cfg.folder}/draft`}
      saveLabel={`Create ${cfg.noun}`}
      savedMessage="Nothing is on the site yet. Publish when it is ready."
      onSave={async (value) => {
        const created = await adminFetch<{ id: number }>(cfg.api, { method: "POST", body: { ...value, published: false } });
        router.replace(`${cfg.list}/${created.id}`);
      }}
    />
  );
}

/** An existing record, edited through drafts. */
function ExistingEntity({ kind, id, aside }: { kind: Kind; id: number; aside?: ReactNode }) {
  const cfg = CONFIG[kind];
  const router = useRouter();
  const schema = useSWR<JsonSchemaRoot>(`/api/admin/schemas/${kind}`, { revalidateOnFocus: false });
  const record = useContentState(kind, id);

  const failure = schema.error ?? record.error;
  if (failure) return <Failed cfg={cfg} error={failure} />;
  if (!schema.data || !record.state) return <Spinner />;

  const state = record.state;
  const archived = state.live.archived === true;
  const [shown, hidden] = cfg.badge ?? ["Published", "Not published"];
  const text = (value: Record<string, unknown>, key: string) => (typeof value[key] === "string" ? (value[key] as string) : "");
  const slug = (value: Record<string, unknown>) => text(value, "slug") || text(state.live, "slug");
  /** The public page of a version: records without a slug share one page. */
  const page = (value: Record<string, unknown>) => (kind === "experience" || kind === "credential" ? cfg.site : slug(value) ? `${cfg.site}/${slug(value)}` : null);

  return (
    <DraftEditor
      endpoint={contentPath(kind, id)}
      schema={schema.data}
      record={state}
      read={readState}
      onRecord={record.adopt}
      noun={cfg.noun}
      back={{ href: cfg.list, label: cfg.listLabel }}
      title={(value, current) => (
        <span className="flex flex-wrap items-center gap-3">
          {text(value, cfg.titleKey ?? "title") || `Untitled ${cfg.noun}`}
          <Badge tone={current.published ? "success" : "neutral"}>{archived ? "Archived" : current.published ? shown : hidden}</Badge>
        </span>
      )}
      description={cfg.intro ?? (slug(state.live) ? `${cfg.site}/${slug(state.live)}` : undefined)}
      groups={cfg.groups}
      hidden={VISIBILITY_FIELDS[kind]}
      uploadFolder={`${cfg.folder}/${id}`}
      previewPath={(value) => (archived ? null : page(value))}
      previewUnavailable={archived ? "Archived projects cannot be previewed." : undefined}
      viewHref={(current) => (current.published ? page(current.live) : null)}
      canUnpublish
      onDelete={async () => {
        await adminFetch(`${cfg.api}/${id}`, { method: "DELETE" });
        toast.success(`Deleted the ${cfg.noun}`);
        router.replace(cfg.list);
      }}
      aside={
        <>
          {archived && <Notice>This project is archived. Publishing it takes it out of the archive.</Notice>}
          {kind === "project" && <StudioLink exists />}
          {aside}
        </>
      }
    />
  );
}
