/**
 * @file page.tsx
 * @description Loads one section and hands it to the editorial editor.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-05
 */
"use client";

import { useParams } from "next/navigation";
import useSWR from "swr";
import { SectionEditor } from "@/components/admin/section-editor";
import { ADMIN } from "@/components/admin/shell";
import { ErrorBanner, PageHeader, Spinner } from "@/components/admin/ui";
import { errorMessage, type SectionDetail } from "@/lib/admin/api";

export default function SectionEditorPage() {
  const { key } = useParams<{ key: string }>();
  const path = `/api/admin/sections/${encodeURIComponent(key)}`;
  const { data, error, isLoading, mutate } = useSWR<SectionDetail>(path, { revalidateOnFocus: false });

  if (error)
    return (
      <>
        <PageHeader title="Section" back={{ href: `${ADMIN}/sections`, label: "Sections" }} />
        <ErrorBanner>{errorMessage(error)}</ErrorBanner>
      </>
    );
  if (isLoading || !data) return <Spinner />;

  return <SectionEditor key={data.key} detail={data} onChange={(next) => void mutate(next, { revalidate: false })} />;
}
