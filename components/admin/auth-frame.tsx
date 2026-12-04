/**
 * @file auth-frame.tsx
 * @description The frame shared by the two sign-in steps: brand, step
 * indicator and one card. Presentation only; the sign-in policy lives in the
 * API.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-04
 */
"use client";

import { IconShieldLock } from "@tabler/icons-react";
import type { ReactNode } from "react";
import { useAdminTheme } from "@/lib/admin/theme";
import { cn } from "@/lib/utils";
import { AdminBrand } from "./shell";

export function AuthFrame({ step, title, description, children }: {
  step: string;
  title: string;
  description: ReactNode;
  children: ReactNode;
}) {
  useAdminTheme();
  const current = step.startsWith("Step 2") ? 2 : 1;
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-neutral-50 px-4 py-10 text-black-token">
      <div className="flex w-full max-w-104 items-center justify-between">
        <AdminBrand />
        <IconShieldLock className="size-5 text-black-a60" aria-hidden />
      </div>
      <section className="w-full max-w-104 rounded-[14px] bg-white-token p-7 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.35)] ring-1 ring-black-a10 m:p-9">
        <div className="flex gap-1.5" aria-hidden>
          {[1, 2].map((n) => (
            <span key={n} className={cn("h-1 flex-1 rounded-full", n <= current ? "bg-black-token" : "bg-black-a10")} />
          ))}
        </div>
        <p className="mt-5 text-[12px] font-medium text-black-a60">{step}</p>
        <h1 className="mt-1.5 font-geist text-[24px] leading-[1.15] font-semibold tracking-[-0.8px]">{title}</h1>
        <div className="mt-2 text-[13.5px] leading-[1.55] text-black-a60">{description}</div>
        <div className="mt-7 flex flex-col gap-4">{children}</div>
      </section>
      <p className="max-w-104 text-center text-[12px] leading-[1.5] text-black-a60">Owner-only area. Sign-in attempts are logged.</p>
    </main>
  );
}
