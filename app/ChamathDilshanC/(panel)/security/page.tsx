/**
 * @file page.tsx
 * @description Security overview: the current session, how sign-in is
 * protected, and recent sign-in events. Read-only apart from signing out; the
 * sign-in policy is set on the API.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
"use client";

import { IconLogout } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import useSWR from "swr";
import { ActivityList } from "@/components/admin/activity";
import { ADMIN, useAdmin } from "@/components/admin/shell";
import { Button, Card, ErrorBanner, PageHeader, Spinner } from "@/components/admin/ui";
import { adminFetch, errorMessage, type AuditEntry } from "@/lib/admin/api";

const SAFEGUARDS = [
  "Only the configured owner’s Google account may sign in.",
  "A one-time code emailed to that account is required to finish signing in.",
  "Sessions are held by the API in an HttpOnly cookie and expire.",
  "Every admin request is authorized by the API; changes must come from a trusted origin.",
  "Draft previews use a short-lived pass tied to this session.",
];

export default function SecurityPage() {
  const me = useAdmin();
  const router = useRouter();
  const { data, error, isLoading } = useSWR<AuditEntry[]>("/api/admin/audit-logs?limit=200");
  const events = (data ?? []).filter((entry) => entry.action.startsWith("auth")).slice(0, 15);

  const signOut = async () => {
    await adminFetch("/api/auth/logout", { method: "POST" }).catch(() => undefined);
    router.replace(`${ADMIN}/login`);
  };

  return (
    <>
      <PageHeader title="Security" description="Your session and the protections around this panel." />
      <div className="grid gap-4 l:grid-cols-2">
        <Card
          title="This session"
          actions={
            <Button icon={<IconLogout className="size-4" />} onClick={() => void signOut()}>
              Sign out
            </Button>
          }
        >
          <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 text-[13.5px]">
            <dt className="text-black-a60">Account</dt>
            <dd className="break-all">{me?.email}</dd>
            <dt className="text-black-a60">Expires</dt>
            <dd>{me ? new Date(me.expiresAt).toLocaleString() : "—"}</dd>
          </dl>
        </Card>
        <Card title="Safeguards">
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[13.5px] leading-[1.5]">
            {SAFEGUARDS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
      </div>
      <Card title="Recent sign-in activity">
        {error ? <ErrorBanner>{errorMessage(error)}</ErrorBanner> : null}
        {isLoading ? <Spinner /> : <ActivityList entries={events} />}
      </Card>
    </>
  );
}
