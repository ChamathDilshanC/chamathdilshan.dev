/**
 * @file page.tsx
 * @description Integrations: the live status of the database, cache, media,
 * GitHub, AI providers, email and sign-in, and "Refresh caches" for content
 * changed outside the admin. No secrets are ever shown.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-07
 */
"use client";

import { DatabaseZapIcon, RefreshCwIcon } from "lucide-react";
import { useState } from "react";
import useSWR from "swr";
import { StatusList } from "@/components/admin/status-list";
import { Button, Card, ErrorBanner, PageHeader, Spinner, timeAgo } from "@/components/admin/ui";
import { adminFetch, errorMessage } from "@/lib/admin/api";
import { refreshSummary, type CacheRefresh, type SystemReport } from "@/lib/admin/operations";
import { toast } from "@/lib/toast";

/**
 * Integrations page (client-only). "Refresh caches" asks the API to drop
 * every public cache entry, in Redis and on the website: needed only when
 * content changed outside the admin (a script, a restored backup), because
 * every admin save already refreshes what it changed. The status list is
 * checked again afterwards.
 *
 * @returns The page.
 */
export default function IntegrationsPage() {
  const { data, error, isLoading, isValidating, mutate } = useSWR<SystemReport>("/api/admin/system", { revalidateOnFocus: false });
  const [refreshing, setRefreshing] = useState(false);

  const refresh = async () => {
    setRefreshing(true);
    try {
      const summary = refreshSummary(await adminFetch<CacheRefresh>("/api/admin/system/cache/refresh", { method: "POST" }));
      (summary.ok ? toast.success : toast.error)(summary.title, { description: summary.description });
      await mutate();
    } catch (err) {
      toast.error("Could not refresh the caches", { description: errorMessage(err) });
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Integrations"
        description="Services the site depends on. Keys are set as environment variables on the API and never reach this browser."
        actions={
          <>
            <Button icon={<DatabaseZapIcon className="size-4" />} loading={refreshing} onClick={() => void refresh()}>
              Refresh caches
            </Button>
            <Button icon={<RefreshCwIcon className="size-4" />} loading={isValidating} onClick={() => void mutate()}>
              Check again
            </Button>
          </>
        }
      />
      {error ? <ErrorBanner>{errorMessage(error)}</ErrorBanner> : null}
      {isLoading ? <Spinner label="Checking services" /> : null}
      {data ? (
        <Card title="Service status" description={`Checked ${timeAgo(data.checkedAt)}. “Verified” was exercised by this check; “Not verified” only means a key is present.`}>
          <StatusList checks={data.checks} />
        </Card>
      ) : null}
    </>
  );
}
