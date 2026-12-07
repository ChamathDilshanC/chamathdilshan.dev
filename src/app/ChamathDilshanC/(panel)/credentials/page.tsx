/**
 * @file page.tsx
 * @description Credential list (certificates and badges for /credentials),
 * with visibility switches and waiting drafts.
 *
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */
"use client";

import { AwardIcon, ExternalLinkIcon, PencilIcon, PlusIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import useSWR from "swr";
import { ADMIN } from "@/components/admin/shell";
import { useVisibility } from "@/components/admin/visibility";
import { Badge, ButtonLink, EmptyState, ErrorBanner, PageHeader, Spinner, Switch, timeAgo } from "@/components/admin/ui";
import { errorMessage, type CredentialOut } from "@/lib/admin/api";
import { currentMonth, formatMonth, isExpired } from "@/lib/credentials";
import { thumbnail } from "@/lib/media";

/**
 * Admin list of credentials, newest issue first (the order the site uses).
 * Client-only: reads the list and the waiting drafts, and publishes or hides
 * an item from its switch.
 *
 * @returns The page.
 */
export default function CredentialsPage() {
  const { data, error, isLoading, mutate } = useSWR<CredentialOut[]>("/api/admin/credentials");
  const visibility = useVisibility("credential", () => mutate());
  const month = currentMonth();

  const addButton = (
    <ButtonLink href={`${ADMIN}/credentials/new`} variant="primary" icon={<PlusIcon className="size-4" />}>
      Add credential
    </ButtonLink>
  );

  return (
    <>
      <PageHeader
        title="Credentials"
        description="Certificates and digital badges on /credentials: LinkedIn Learning, AWS through Credly and the rest. Newest issue first; add the verification link so visitors can check each one."
        actions={addButton}
      />
      {error && <ErrorBanner>{errorMessage(error)}</ErrorBanner>}
      {isLoading && <Spinner />}
      {data && data.length === 0 && (
        <EmptyState
          title="No credentials yet"
          description="Add a certificate or a badge with its image, issue date and verification link. It stays off the site until you publish it."
          action={addButton}
        />
      )}
      {data && data.length > 0 && (
        <ol className="overflow-hidden rounded-[8px] bg-white-token ring-1 ring-black-a10">
          {data.map((item) => (
            <li key={item.id} className="flex flex-col gap-4 border-b border-black-a10 p-4 last:border-0 m:flex-row m:items-center">
              <Link href={`${ADMIN}/credentials/${item.id}`} className="flex min-w-0 flex-1 items-center gap-4">
                <span className="relative flex size-11 flex-none items-center justify-center overflow-hidden rounded-[6px] bg-neutral-900 ring-1 ring-black-a10 ring-inset">
                  {item.image ? (
                    <Image src={thumbnail(item.image, 88)} alt="" fill unoptimized sizes="44px" className="object-contain p-1" />
                  ) : (
                    <AwardIcon aria-hidden className="size-5 text-white" />
                  )}
                </span>
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="truncate text-[14.5px] font-medium tracking-[-0.2px]">{item.title}</span>
                    <Badge tone="neutral">{item.kind === "badge" ? "Badge" : "Certificate"}</Badge>
                    {isExpired(item.expiresOn, month) && <Badge tone="warning">Expired</Badge>}
                    {visibility.drafts.has(item.id) && <Badge tone="warning">Draft waiting</Badge>}
                  </span>
                  <span className="truncate text-[12px] text-black-a60">
                    {item.issuer} · {formatMonth(item.issuedOn)}
                    {item.expiresOn ? ` – ${formatMonth(item.expiresOn)}` : ""} · edited {timeAgo(item.updatedAt)}
                  </span>
                </span>
              </Link>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <Switch
                  checked={item.published}
                  onChange={(published) => visibility.set(item.id, item.title, published)}
                  label={visibility.busy === item.id ? "Saving…" : item.published ? "Visible" : "Hidden"}
                />
                <div className="flex items-center">
                  {item.credentialUrl && (
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Open the verification page"
                      title="Verification page"
                      className="inline-flex size-8 items-center justify-center rounded-[6px] text-black-a60 hover:bg-black-a10/60 hover:text-black-token"
                    >
                      <ExternalLinkIcon className="size-4" />
                    </a>
                  )}
                  <Link
                    href={`${ADMIN}/credentials/${item.id}`}
                    aria-label={`Edit ${item.title}`}
                    title="Edit"
                    className="inline-flex size-8 items-center justify-center rounded-[6px] text-black-a60 hover:bg-black-a10/60 hover:text-black-token"
                  >
                    <PencilIcon className="size-4" />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}
      {visibility.dialog}
    </>
  );
}
