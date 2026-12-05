/**
 * @file skill-editor.tsx
 * @description One skill in the shared draft editor. Skills have no published
 * switch: their two visibility switches are part of the content.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
"use client";

import { useRouter } from "next/navigation";
import useSWR from "swr";
import { adminFetch, errorMessage, type JsonSchemaRoot } from "@/lib/admin/api";
import { contentPath, readState } from "@/lib/admin/content";
import { toast } from "@/lib/toast";
import { DraftEditor } from "./draft-editor";
import { ADMIN } from "./shell";
import { ErrorBanner, PageHeader, Spinner } from "./ui";
import { useContentState } from "./use-content-state";

const BACK = { href: `${ADMIN}/skills`, label: "Skills" };

/** @param id - The skill being edited. */
export function SkillEditor({ id }: { id: number }) {
  const router = useRouter();
  const schema = useSWR<JsonSchemaRoot>("/api/admin/schemas/skill", { revalidateOnFocus: false });
  const record = useContentState("skill", id);

  const failure = schema.error ?? record.error;
  if (failure)
    return (
      <>
        <PageHeader title="Edit skill" back={BACK} />
        <ErrorBanner>{errorMessage(failure)}</ErrorBanner>
      </>
    );
  if (!schema.data || !record.state) return <Spinner />;

  return (
    <DraftEditor
      endpoint={contentPath("skill", id)}
      schema={schema.data}
      record={record.state}
      read={readState}
      onRecord={record.adopt}
      noun="skill"
      back={BACK}
      title={(value) => (typeof value.name === "string" && value.name) || "Untitled skill"}
      description="Featured skills scroll across the home page; visible ones fill the Stack grid on the about page."
      uploadFolder={`skills/${id}`}
      previewPath={() => "/about"}
      viewHref={() => "/about"}
      onDelete={async () => {
        await adminFetch(`/api/admin/skills/${id}`, { method: "DELETE" });
        toast.success("Deleted the skill");
        router.replace(BACK.href);
      }}
    />
  );
}
