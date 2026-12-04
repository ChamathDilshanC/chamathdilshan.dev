/**
 * @file stat.tsx
 * @description A headline number with its label, optional detail and change
 * against the previous period.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */
"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

export function Stat({ label, value, detail, delta, href }: {
  label: string;
  value: string | number;
  detail?: string;
  /** Percentage change; null hides it. */
  delta?: number | null;
  href?: string;
}) {
  const body = (
    <>
      <span className="text-[12.5px] text-black-a60">{label}</span>
      <span className="font-geist text-[28px] leading-none font-semibold tracking-[-1px]">{typeof value === "number" ? value.toLocaleString("en") : value}</span>
      {delta === undefined || delta === null ? null : (
        <span className={cn("text-[12px] font-medium", delta > 0 ? "text-emerald-600" : delta < 0 ? "text-red-600" : "text-black-a60")}>
          {delta > 0 ? "▲" : delta < 0 ? "▼" : "■"} {Math.abs(delta)}% <span className="font-normal text-black-a60">vs previous</span>
        </span>
      )}
      {detail ? <span className="text-[12px] text-black-a60">{detail}</span> : null}
    </>
  );
  const classes = "flex flex-col gap-2.5 rounded-[10px] bg-white-token p-4.5 ring-1 ring-black-a10";
  return href ? (
    <Link href={href} className={cn(classes, "transition-shadow hover:ring-black-a16")}>
      {body}
    </Link>
  ) : (
    <div className={classes}>{body}</div>
  );
}
