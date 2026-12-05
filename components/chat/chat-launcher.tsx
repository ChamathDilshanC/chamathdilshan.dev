/**
 * @file chat-launcher.tsx
 * @description Floating button that opens the assistant in a modal dialog.
 * Client only. The native dialog traps focus, closes on Escape and returns
 * focus to the button. The conversation is kept while the page stays open.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
"use client";

import { useRef, useState } from "react";
import type { ChatContent, InterfaceText } from "@/content/contracts";
import { ChatPanel } from "./chat-panel";

interface ChatLauncherProps {
  text: InterfaceText["assistant"];
  content: ChatContent;
  /** The API's `/api/chat` URL. */
  endpoint: string;
}

export function ChatLauncher({ content, text, endpoint }: ChatLauncherProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  // The panel mounts on first use, so a visit that never opens it costs nothing.
  const [used, setUsed] = useState(false);

  const open = () => {
    setUsed(true);
    dialog.current?.showModal();
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="fixed right-4 bottom-4 z-40 min-h-11 border border-ink bg-lime px-4 py-2 font-plex text-label text-ink uppercase shadow-[0_6px_24px_rgb(0_0_0/0.35)] transition-colors hover:bg-ink hover:text-lime print:hidden"
      >
        {text.launcher}
      </button>
      <dialog
        ref={dialog}
        aria-label={content.heading}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="chat-dialog bg-ink p-0 text-fog backdrop:bg-ink/70"
      >
        <div className="flex h-full min-h-0 flex-col">
          <header className="flex items-center justify-between gap-4 border-b border-white/20 px-5 py-4">
            <h2 className="text-[1.5rem] leading-none font-bold tracking-[-0.05em] text-lime uppercase">{content.heading}</h2>
            <button type="button" onClick={() => dialog.current?.close()} className="min-h-9 font-plex text-label uppercase underline-offset-4 hover:underline">
              {text.close}
            </button>
          </header>
          {used ? <ChatPanel content={content} text={text} endpoint={endpoint} className="flex-1" /> : null}
        </div>
      </dialog>
    </>
  );
}
