/**
 * @file page.tsx
 * @description Overview: content counts, the last seven days of visits,
 * service health, quick actions and recent activity. Every number comes from
 * the API; nothing is estimated.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-08
 */
"use client";

import { ChartLineIcon, ImagePlusIcon, PlusIcon, SparklesIcon } from "lucide-react";
import { useState } from "react";
import useSWR from "swr";
import { ActivityList } from "@/components/admin/activity";
import { ADMIN, useAdmin } from "@/components/admin/shell";
import { Stat } from "@/components/admin/stat";
import { StatusList } from "@/components/admin/status-list";
import { ButtonLink, Card, ErrorBanner, Notice, PageHeader, Spinner } from "@/components/admin/ui";
import { errorMessage, type Overview } from "@/lib/admin/api";
import { rangeDates, type AnalyticsReport, type SystemReport } from "@/lib/admin/operations";
import { formatBytes } from "@/lib/admin/upload";

export default function OverviewPage() {
  const me = useAdmin();
  const [week] = useState(() => rangeDates("7", new Date()));
  const overview = useSWR<Overview>("/api/admin/overview");
  const visits = useSWR<AnalyticsReport>(`/api/admin/analytics?start=${week.start}&end=${week.end}`);
  const system = useSWR<SystemReport>("/api/admin/system", { revalidateOnFocus: false });
  const first = me?.name?.split(" ")[0];
  const data = overview.data;
  const failing = system.data?.checks.filter((check) => check.status === "error") ?? [];

  return (
    <>
      <PageHeader
        title={first ? `Hello, ${first}` : "Overview"}
        description="Content, visitors and service health in one place."
        actions={
          <>
            <ButtonLink href={`${ADMIN}/media`} icon={<ImagePlusIcon className="size-4" />}>
              Upload media
            </ButtonLink>
            <ButtonLink href={`${ADMIN}/projects/studio`} icon={<SparklesIcon className="size-4" />}>
              Import from GitHub
            </ButtonLink>
            <ButtonLink href={`${ADMIN}/projects/new`} variant="primary" icon={<PlusIcon className="size-4" />}>
              New project
            </ButtonLink>
          </>
        }
      />

      {overview.error ? <ErrorBanner>{errorMessage(overview.error)}</ErrorBanner> : null}
      {failing.length > 0 ? <ErrorBanner>Failing right now: {failing.map((check) => check.label).join(", ")}.</ErrorBanner> : null}
      {data && !data.mediaConfigured ? <Notice>Cloudinary is not configured, so uploads are disabled. Set the CLOUDINARY_* variables on the API.</Notice> : null}
      {overview.isLoading ? <Spinner /> : null}

      {data ? (
        <div className="grid grid-cols-2 gap-3 l:grid-cols-3">
          <Stat label="Projects" value={data.projects} detail={`${data.projectsPublished} published`} href={`${ADMIN}/projects`} />
          <Stat label="Articles" value={data.posts} detail={`${data.postsPublished} published`} href={`${ADMIN}/blog`} />
          <Stat label="Experience" value={data.experience} detail={`${data.skills} skills`} href={`${ADMIN}/experience`} />
          <Stat label="Credentials" value={data.credentials} detail={`${data.credentialsPublished} visible`} href={`${ADMIN}/credentials`} />
          <Stat label="Media files" value={data.media} detail={formatBytes(data.mediaBytes)} href={`${ADMIN}/media`} />
          <Stat label="Unpublished drafts" value={data.drafts} detail="Edits waiting to be published" href={`${ADMIN}/sections`} />
        </div>
      ) : null}

      <Card
        title="Last 7 days"
        actions={
          <ButtonLink href={`${ADMIN}/analytics`} variant="ghost" icon={<ChartLineIcon className="size-4" />}>
            Analytics
          </ButtonLink>
        }
      >
        {visits.error ? <ErrorBanner>{errorMessage(visits.error)}</ErrorBanner> : null}
        {visits.isLoading ? <Spinner /> : null}
        {visits.data ? (
          visits.data.collectingSince === null ? (
            <p className="text-[13px] text-black-a60">No visits have been recorded yet.</p>
          ) : (
            <div className="grid grid-cols-2 gap-3 l:grid-cols-4">
              <Stat label="Daily unique visitors" value={visits.data.totals.visitors} />
              <Stat label="Page views" value={visits.data.totals.views} />
              <Stat label="Contact actions" value={visits.data.totals.contactActions} />
              <Stat label="Outbound clicks" value={visits.data.totals.outboundClicks} />
            </div>
          )
        ) : null}
      </Card>

      <div className="grid grid-cols-1 gap-4 l:grid-cols-2">
        <Card title="System health" actions={<ButtonLink href={`${ADMIN}/integrations`} variant="ghost">Details</ButtonLink>}>
          {system.error ? <ErrorBanner>{errorMessage(system.error)}</ErrorBanner> : null}
          {system.isLoading ? <Spinner label="Checking services" /> : null}
          {system.data ? <StatusList checks={system.data.checks.slice(0, 6)} /> : null}
        </Card>
        <Card title="Recent activity" actions={<ButtonLink href={`${ADMIN}/audit-logs`} variant="ghost">View all</ButtonLink>}>
          {data ? <ActivityList entries={data.recent} /> : null}
        </Card>
      </div>
    </>
  );
}
