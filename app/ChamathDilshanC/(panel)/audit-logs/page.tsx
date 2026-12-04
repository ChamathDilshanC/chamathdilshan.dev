/**
 * @file page.tsx
 * @description The admin activity log: sign-ins, blocked attempts and every
 * change.
 *
 * @author ChamathDilshanC
 * @created 2026-11-05
 * @lastModified 2026-12-05
 */
"use client";

import useSWR from "swr";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/admin/shadcn/table";
import { ACTIVITY_LABELS } from "@/components/admin/activity";
import { ErrorBanner, PageHeader, Spinner } from "@/components/admin/ui";
import { errorMessage, type AuditEntry } from "@/lib/admin/api";
import { cn } from "@/lib/utils";

export default function AuditLogsPage() {
  const { data, error, isLoading } = useSWR<AuditEntry[]>("/api/admin/audit-logs?limit=200");

  return (
    <>
      <PageHeader title="Activity" description="Sign-ins, blocked attempts and every change made in the admin panel." />
      {error && <ErrorBanner>{errorMessage(error)}</ErrorBanner>}
      {isLoading && <Spinner />}
      {data && (
        <div className="overflow-hidden rounded-[10px] border bg-card">
          <Table scrollLabel="Activity log" className="min-w-160 text-[13px]">
            <TableHeader>
              <TableRow className="text-[12px] hover:bg-transparent">
                <TableHead className="px-4 text-muted-foreground">When</TableHead>
                <TableHead className="px-4 text-muted-foreground">Event</TableHead>
                <TableHead className="px-4 text-muted-foreground">Target</TableHead>
                <TableHead className="px-4 text-muted-foreground">Account</TableHead>
                <TableHead className="px-4 text-muted-foreground">IP</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((entry) => {
                const alert = entry.action === "auth.denied" || entry.action === "auth.code_failed";
                return (
                  <TableRow key={entry.id}>
                    <TableCell className="px-4 py-2.5 whitespace-nowrap text-black-a60">{new Date(entry.at).toLocaleString()}</TableCell>
                    <TableCell className={cn("px-4 py-2.5", alert && "font-medium text-red-600")}>{ACTIVITY_LABELS[entry.action] ?? entry.action}</TableCell>
                    <TableCell className="max-w-60 truncate px-4 py-2.5">{entry.target || "—"}</TableCell>
                    <TableCell className="px-4 py-2.5 text-black-a60">{entry.actor || "—"}</TableCell>
                    <TableCell className="px-4 py-2.5 font-mono text-[12px] text-black-a60">{entry.ip || "—"}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          {data.length === 0 && <p className="px-4 py-6 text-[13px] text-black-a60">No activity yet.</p>}
        </div>
      )}
    </>
  );
}
