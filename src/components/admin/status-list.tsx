/**
 * @file status-list.tsx
 * @description Service health rows. "Working" is claimed only for checks the
 * API exercised; configured-but-untested services say so. Status is always an
 * icon and a word, never colour alone.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
"use client";

import { CircleCheckIcon, CircleDashedIcon, CircleOffIcon, TriangleAlertIcon } from "lucide-react";
import type { Check } from "@/lib/admin/operations";
import { cn } from "@/lib/utils";

const LOOK = {
  ok: { label: "Verified", icon: CircleCheckIcon, tone: "text-emerald-600" },
  error: { label: "Failing", icon: TriangleAlertIcon, tone: "text-red-600" },
  unverified: { label: "Not verified", icon: CircleDashedIcon, tone: "text-amber-600" },
  not_configured: { label: "Not configured", icon: CircleOffIcon, tone: "text-black-a60" },
} as const;

export function StatusList({ checks }: { checks: Check[] }) {
  return (
    <ul className="divide-y divide-black-a10">
      {checks.map((check) => {
        const { label, icon: Icon, tone } = LOOK[check.status];
        return (
          <li key={check.id} className="flex items-center gap-3 py-2.5">
            <Icon className={cn("size-4.5 flex-none", tone)} aria-hidden />
            <span className="min-w-0 flex-1">
              <span className="block text-[13.5px] font-medium">{check.label}</span>
              {check.detail ? <span className="block text-[12px] text-black-a60">{check.detail}</span> : null}
            </span>
            <span className="flex-none text-[12px] text-black-a60">{label}</span>
          </li>
        );
      })}
    </ul>
  );
}
