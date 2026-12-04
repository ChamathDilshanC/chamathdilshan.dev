/**
 * @file public-chrome.tsx
 * @description The public page frame: focus target for back-to-top, skip
 * link, fixed header, main landmark, footer and the assistant button. Shared by the (public)
 * layout and the root not-found page, which renders outside that layout.
 *
 * Rendering is per request on purpose: proxy.ts issues a fresh CSP nonce for
 * every response and Next.js can only stamp that nonce onto its scripts while
 * rendering. A statically generated page would carry no nonce, and the strict
 * `script-src 'nonce-…' 'strict-dynamic'` policy would block its JavaScript.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import { draftMode } from "next/headers";
import { connection } from "next/server";
import type { ReactNode } from "react";
import { AnalyticsTracker } from "@/components/analytics/analytics-tracker";
import { ChatLauncher } from "@/components/chat/chat-launcher";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PreviewBanner } from "@/components/preview/preview-banner";
import { getRepository } from "@/content/repositories";
import { API_URL } from "@/lib/api";

export async function PublicChrome({ children }: { children: ReactNode }) {
  await connection();
  const previewing = (await draftMode()).isEnabled;
  const repository = getRepository();
  const [profile, navigation, chat, text] = await Promise.all([
    repository.getProfile(),
    repository.getNavigation(),
    repository.getChatContent(),
    repository.getInterfaceText(),
  ]);

  return (
    <div className="bg-ink text-white">
      <div id="top" tabIndex={-1} className="outline-none" />
      <a
        href="#main-content"
        className="fixed top-3 left-3 z-[100] -translate-y-20 bg-lime px-4 py-3 font-bold tracking-[-0.04em] text-ink uppercase transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <SiteHeader wordmark={profile.wordmark} logo={profile.brand.logo} name={profile.name} primary={navigation.primary} secondary={navigation.secondary} />
      <main id="main-content" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter profile={profile} navigation={navigation} text={text.footer} />
      {API_URL && chat.enabled && chat.showLauncher ? <ChatLauncher content={chat} text={text.assistant} endpoint={`${API_URL}/api/chat`} /> : null}
      {previewing && <PreviewBanner />}
      {/* Draft previews are the owner looking at their own work: not a visit. */}
      {API_URL && !previewing ? <AnalyticsTracker endpoint={`${API_URL}/api/analytics/collect`} /> : null}
    </div>
  );
}
