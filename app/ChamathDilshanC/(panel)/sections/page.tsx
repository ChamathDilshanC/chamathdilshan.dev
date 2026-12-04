/**
 * @file page.tsx
 * @description Searchable list of editable sections, new-site groups first,
 * marking those with unpublished drafts.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-04
 */
"use client";

import { IconChevronRight } from "@tabler/icons-react";
import Link from "next/link";
import { useState } from "react";
import useSWR from "swr";
import { ADMIN } from "@/components/admin/shell";
import { Badge, EmptyState, ErrorBanner, Input, PageHeader, Spinner, timeAgo } from "@/components/admin/ui";
import { errorMessage, type SectionSummary } from "@/lib/admin/api";
import { groupSections } from "@/lib/admin/sections";

export default function SectionsPage() {
  const { data, error, isLoading } = useSWR<SectionSummary[]>("/api/admin/sections");
  const [query, setQuery] = useState("");
  const groups = groupSections(data ?? [], query);

  return (
    <>
      <PageHeader title="Sections" description="Every block of text and imagery on the site. Projects, articles and skills have their own pages." />
      {error && <ErrorBanner>{errorMessage(error)}</ErrorBanner>}
      {isLoading && <Spinner />}
      {data && <Input type="search" aria-label="Search sections" placeholder="Search sections" value={query} onChange={(e) => setQuery(e.target.value)} />}
      {data && groups.length === 0 && <EmptyState title="No matching sections" />}
      {groups.map((group) => (
        <section key={group.name} className="flex flex-col gap-3">
          <div>
            <h2 className="font-geist text-[15px] font-semibold tracking-[-0.3px]">{group.title}</h2>
            {group.description && <p className="text-[12.5px] text-black-a60">{group.description}</p>}
          </div>
          <ul className="overflow-hidden rounded-[8px] bg-white-token ring-1 ring-black-a10">
            {group.items.map((section) => (
              <li key={section.key} className="border-b border-black-a10 last:border-0">
                <Link href={`${ADMIN}/sections/${section.key}`} className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-neutral-50">
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="text-[14px] font-medium tracking-[-0.2px]">{section.title}</span>
                    <span className="truncate text-[12.5px] text-black-a60">{section.description}</span>
                  </span>
                  {section.hasDraft && <Badge tone="warning">Draft</Badge>}
                  <span className="hidden flex-none text-[12px] text-black-a60 m:block">
                    {section.updatedAt ? `Published ${timeAgo(section.updatedAt)}` : "Default content"}
                  </span>
                  <IconChevronRight className="size-4 flex-none text-black-a60" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
