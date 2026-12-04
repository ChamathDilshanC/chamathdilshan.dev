/**
 * @file page.tsx
 * @description The public site page by page: what makes up each route, with
 * links to edit its sections and to view it.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
"use client";

import { IconExternalLink } from "@tabler/icons-react";
import Link from "next/link";
import useSWR from "swr";
import { Badge, ButtonLink, Card, ErrorBanner, PageHeader, Spinner } from "@/components/admin/ui";
import { errorMessage, type SectionSummary } from "@/lib/admin/api";
import { ADMIN } from "@/lib/admin/navigation";
import { PUBLIC_PAGES } from "@/lib/admin/pages";

export default function PagesPage() {
  const { data, error, isLoading } = useSWR<SectionSummary[]>("/api/admin/sections");
  const byKey = new Map((data ?? []).map((section) => [section.key, section]));

  return (
    <>
      <PageHeader title="Pages" description="Every public page of the new site and the content it is built from." />
      {error ? <ErrorBanner>{errorMessage(error)}</ErrorBanner> : null}
      {isLoading ? <Spinner /> : null}
      {data ? (
        <div className="grid gap-4 l:grid-cols-2">
          {PUBLIC_PAGES.map((page) => (
            <Card
              key={page.path}
              title={page.title}
              description={page.path}
              actions={
                <ButtonLink href={page.path} external variant="ghost" icon={<IconExternalLink className="size-4" />}>
                  View
                </ButtonLink>
              }
            >
              <ul className="flex flex-col gap-1">
                {page.sections.map((key) => {
                  const section = byKey.get(key);
                  return section ? (
                    <li key={key}>
                      <Link href={`${ADMIN}/sections/${key}`} className="flex items-center justify-between gap-3 rounded-[7px] px-3 py-2 text-[13.5px] ring-1 ring-black-a10 ring-inset hover:bg-neutral-50">
                        <span className="truncate">{section.title}</span>
                        {section.hasDraft ? <Badge tone="warning">Draft</Badge> : null}
                      </Link>
                    </li>
                  ) : null;
                })}
                {page.collection ? (
                  <li>
                    <Link href={page.collection.href} className="flex rounded-[7px] px-3 py-2 text-[13.5px] ring-1 ring-black-a10 ring-inset hover:bg-neutral-50">
                      {page.collection.label}
                    </Link>
                  </li>
                ) : null}
              </ul>
            </Card>
          ))}
        </div>
      ) : null}
    </>
  );
}
