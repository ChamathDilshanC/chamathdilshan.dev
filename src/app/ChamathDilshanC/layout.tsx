/**
 * @file layout.tsx
 * @description Root layout of the admin surface (/ChamathDilshanC). It is its own
 *              document, separate from the public site's, so the admin's Tailwind
 *              styles and the site's ported stylesheets never load together.
 *
 * Everything under /ChamathDilshanC is owner-only and must never be cached,
 * pre-rendered or indexed. Route protection here is UX only: the real
 * authorization boundary is the server-side check on /api/admin/* in the backend.
 *
 * @author ChamathDilshanC
 * @created 2026-09-07
 * @lastModified 2026-12-05
 */
import type { Metadata, Viewport } from "next";
import { Geist, IBM_Plex_Mono, Inter } from "next/font/google";
import { FontScope } from "@/components/admin/font-scope";
import { Toaster } from "@/components/layout/toaster";
import "@/styles/admin-tailwind.css";
import "@/styles/admin.css";

// Inter and IBM Plex Mono (OFL) set the admin's article preview; Geist sets the panel.
const inter = Inter({ subsets: ["latin"], variable: "--ff-inter", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400"], variable: "--ff-plex", display: "swap" });
const geist = Geist({ subsets: ["latin"], variable: "--ff-geist", display: "swap" });

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false, nocache: true },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "48x48" },
    ],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = { themeColor: "#050609" };

/**
 * Admin document shell: fonts, toasts and the admin colour scope.
 *
 * @param props.children - The sign-in screens or the panel.
 * @returns The admin `<html>` document.
 */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${plexMono.variable}`}>
      <body>
        <div className={`admin-shell ${geist.variable} min-h-svh bg-neutral-50 font-inter text-black-token antialiased`}>
          <FontScope className={geist.variable} />
          <Toaster />
          {children}
        </div>
      </body>
    </html>
  );
}
