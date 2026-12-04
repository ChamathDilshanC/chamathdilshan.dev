/**
 * @file chat-panel.tsx
 * @description The assistant's conversation: starter questions, streamed
 * answers, stop, retry and error states. Client only. Nothing is requested
 * until the visitor asks, and the conversation lives only in this component.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import type { ChatContent, InterfaceText } from "@/content/contracts";
import { DoubleArrow } from "@/components/ui/icons";
import { QUESTION_MAX, streamChat, type ChatTurn } from "@/lib/chat";
import { cn } from "@/lib/utils";
import { AnswerText } from "./answer-text";

interface Message extends ChatTurn {
  id: number;
}

/**
 * Conversation state.
 *
 * Holds the messages, whether an answer is streaming and the last error.
 * Aborts the running request when the component unmounts.
 */
function useConversation(endpoint: string) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [failed, setFailed] = useState("");
  const abort = useRef<AbortController | null>(null);
  const counter = useRef(0);

  useEffect(() => () => abort.current?.abort(), []);

  const ask = async (raw: string, instant = "") => {
    const question = raw.trim();
    if (!question || busy) return;
    const history = messages.map(({ role, content }) => ({ role, content }));
    const userId = ++counter.current;
    const answerId = ++counter.current;
    const append = (answer: string) =>
      setMessages((current) => [...current, { id: userId, role: "user", content: question }, { id: answerId, role: "assistant", content: answer }]);
    setError("");
    setFailed("");
    if (instant) return append(instant);

    const controller = new AbortController();
    abort.current = controller;
    setBusy(true);
    append("");
    let received = false;
    const fail = (message: string) => {
      setError(message);
      setFailed(question);
    };
    try {
      await streamChat(
        endpoint,
        question,
        history,
        (event) => {
          if (event.type === "token") {
            received = true;
            setMessages((current) => current.map((item) => (item.id === answerId ? { ...item, content: item.content + event.text } : item)));
          } else if (event.type === "error") fail(event.message);
        },
        controller.signal,
      );
    } catch (reason) {
      if ((reason as Error).name !== "AbortError") fail((reason as Error).message);
    } finally {
      setBusy(false);
      // An exchange that produced nothing is removed, so history stays truthful.
      if (!received) setMessages((current) => current.filter((item) => item.id !== userId && item.id !== answerId));
    }
  };

  return { messages, busy, error, failed, ask, stop: () => abort.current?.abort() };
}

interface ChatPanelProps {
  text: InterfaceText["assistant"];
  content: ChatContent;
  /** The API's `/api/chat` URL. */
  endpoint: string;
  className?: string;
}

export function ChatPanel({ content, endpoint, className, text }: ChatPanelProps) {
  const id = useId();
  const [draft, setDraft] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const { messages, busy, error, failed, ask, stop } = useConversation(endpoint);

  // Follow the answer only while the reader is already at the end.
  useEffect(() => {
    const node = log.current;
    if (node && node.scrollHeight - node.scrollTop - node.clientHeight < 120) node.scrollTop = node.scrollHeight;
  }, [messages]);

  const submit = (event?: FormEvent) => {
    event?.preventDefault();
    if (busy || !draft.trim()) return;
    void ask(draft);
    setDraft("");
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) submit(event);
  };

  return (
    <div className={cn("flex min-h-0 flex-col", className)}>
      <div ref={log} role="log" aria-label="Conversation" aria-live="polite" aria-busy={busy} tabIndex={0} data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 text-[1.0625rem] leading-[1.4] font-medium tracking-[-0.02em]">
        <p className="max-w-[34rem]">{content.greeting}</p>
        {messages.length === 0 && content.suggestions.length > 0 ? (
          <ul className="mt-5 flex flex-wrap gap-2">
            {content.suggestions.map((suggestion) => (
              <li key={suggestion.question}>
                <button type="button" onClick={() => void ask(suggestion.question, suggestion.answer)} className="min-h-9 border border-current/30 px-3 py-1.5 text-left font-plex text-label uppercase transition-colors hover:border-lime hover:bg-lime hover:text-ink">
                  {suggestion.question}
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        <ol className="mt-5 space-y-5">
          {messages.map((message) =>
            message.role === "user" ? (
              <li key={message.id} className="ml-auto w-fit max-w-[85%] bg-lime px-3 py-2 break-words text-ink">
                <span className="sr-only">You: </span>
                {message.content}
              </li>
            ) : (
              <li key={message.id} className="max-w-[92%] border-l-4 border-lime pl-3 break-words">
                <span className="sr-only">Assistant: </span>
                {message.content ? <AnswerText text={message.content} /> : <span className="font-plex text-label uppercase">{text.thinking}</span>}
              </li>
            ),
          )}
        </ol>
      </div>

      {error ? (
        <div role="alert" className="flex flex-wrap items-center gap-3 border-t border-current/20 px-5 py-3 text-small font-semibold">
          <span>{error}</span>
          {failed ? (
            <button type="button" onClick={() => void ask(failed)} className="min-h-6 font-plex text-label uppercase underline underline-offset-4">
              {text.retry}
            </button>
          ) : null}
        </div>
      ) : null}

      <form onSubmit={submit} className="border-t border-current/20 px-5 pt-3 pb-4">
        <label htmlFor={`${id}-question`} className="sr-only">
          {text.questionLabel}
        </label>
        <div className="flex items-end gap-3">
          <textarea
            id={`${id}-question`}
            rows={2}
            value={draft}
            maxLength={QUESTION_MAX}
            placeholder={content.placeholder}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={onKeyDown}
            aria-describedby={`${id}-note`}
            className="min-w-0 flex-1 resize-none border-b border-current/30 bg-transparent py-2 text-[1rem] font-semibold tracking-[-0.03em] outline-none focus:border-lime"
          />
          {busy ? (
            <button type="button" onClick={stop} className="btn-highlight min-h-9 text-[1.125rem]" data-tone="lime">
              {text.stop}
            </button>
          ) : (
            <button type="submit" disabled={!draft.trim()} className="btn-highlight min-h-9 text-[1.125rem] disabled:opacity-50" data-tone="lime">
              {text.send} <DoubleArrow />
            </button>
          )}
        </div>
        <p id={`${id}-note`} className="mt-2 text-[0.75rem] leading-[1.35] font-medium opacity-80">
          {content.disclaimer}
        </p>
      </form>
    </div>
  );
}
