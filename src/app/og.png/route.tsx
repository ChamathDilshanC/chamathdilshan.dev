/**
 * @file route.tsx
 * @description GET /og.png: the default social card (1200×630) used when a
 *              page and the CMS have no image of their own: the owner's name,
 *              role and domain in the site's colours. Prerendered at build
 *              and refreshed with the profile.
 * @author ChamathDilshanC
 * @created 2026-12-07
 * @lastModified 2026-12-07
 */

import { ImageResponse } from "next/og";
import { getRepository } from "@/content/repositories";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

export const dynamic = "force-static";

/** The site's background and accent (framer.css: rgb(5, 6, 9), rgb(129, 255, 40)). */
const INK = "#050609";
const LIME = "#81ff28";

/**
 * Renders the default social card.
 *
 * @returns A PNG `ImageResponse` of `DEFAULT_OG_IMAGE.width` × `DEFAULT_OG_IMAGE.height`.
 * @example // GET /og.png → image/png, 1200×630
 */
export async function GET(): Promise<Response> {
  const profile = await getRepository().getProfile();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: INK, color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#999" }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: LIME }} />
          {profile.availability || "Portfolio"}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ marginTop: 28, fontSize: 44, color: LIME }}>{profile.role}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#999" }}>
          <span>{profile.location}</span>
          <span>chamathdilshan.com</span>
        </div>
      </div>
    ),
    { width: DEFAULT_OG_IMAGE.width, height: DEFAULT_OG_IMAGE.height },
  );
}
