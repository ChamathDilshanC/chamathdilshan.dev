/**
 * @file layout.tsx
 * @description Admin surface root layout.
 *
 * Everything under /ChamathDilshanC is owner-only and must never be cached,
 * pre-rendered, or indexed.  (CACHING.md §8.2 / §15, SECURITY.md §8)
 *
 * Route protection here is UX only — the real authorization boundary is the
 * server-side check on /api/admin/* in the backend.
 *
 * Geist is loaded here instead of the root layout, so public pages do not
 * download the admin face.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-05
 */
import { Geist } from "next/font/google";
import { FontScope } from "@/components/admin/font-scope";
import { Toaster } from "@/components/layout/toaster";
import "@/styles/admin.css";

const geist = Geist({ subsets: ["latin"], variable: "--ff-geist", display: "swap" });

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";
export const revalidate = 0;

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`admin-shell ${geist.variable} min-h-svh bg-neutral-50 font-inter text-black-token antialiased`}>
      <FontScope className={geist.variable} />
      <Toaster />
      {children}
    </div>
  );
}
