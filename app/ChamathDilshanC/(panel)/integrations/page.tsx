/**
 * @file page.tsx
 * @description Integrations: the live status of the database, cache, media,
 * GitHub, AI providers, email and sign-in. No secrets are ever shown.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
"use client";

import { IconRefresh } from "@tabler/icons-react";
import useSWR from "swr";
import { StatusList } from "@/components/admin/status-list";
import { Button, Card, ErrorBanner, PageHeader, Spinner, timeAgo } from "@/components/admin/ui";
import { errorMessage } from "@/lib/admin/api";
import type { SystemReport } from "@/lib/admin/operations";

export default function IntegrationsPage() {
  const { data, error, isLoading, isValidating, mutate } = useSWR<SystemReport>("/api/admin/system", { revalidateOnFocus: false });

  return (
    <>
      <PageHeader
        title="Integrations"
        description="Services the site depends on. Keys are set as environment variables on the API and never reach this browser."
        actions={
          <Button icon={<IconRefresh className="size-4" />} loading={isValidating} onClick={() => void mutate()}>
            Check again
          </Button>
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
