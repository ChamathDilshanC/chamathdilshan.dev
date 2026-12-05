/**
 * @file chat.ts
 * @description Browser client of the backend's streaming assistant,
 * `POST /api/chat`, which answers from the portfolio's published content.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export type ChatEvent = { type: "token"; text: string } | { type: "done" } | { type: "error"; message: string };

/** Limits the API enforces. */
export const QUESTION_MAX = 1000;
const TURN_MAX = 2000;
const HISTORY_MAX = 8;

/**
 * @param turns - Conversation so far.
 * @returns The part the API accepts: recent, non-empty and length-limited.
 */
export function trimHistory(turns: readonly ChatTurn[]): ChatTurn[] {
  return turns
    .filter((turn) => turn.content.trim())
    .slice(-HISTORY_MAX)
    .map(({ role, content }) => ({ role, content: content.slice(0, TURN_MAX) }));
}

/**
 * @param block - One server-sent event.
 * @returns The event, or null for anything unrecognised.
 * @example parseEvent('event: token\ndata: {"text":"Hi"}')
 */
export function parseEvent(block: string): ChatEvent | null {
  let name = "";
  let data = "";
  for (const line of block.split("\n")) {
    if (line.startsWith("event:")) name = line.slice(6).trim();
    else if (line.startsWith("data:")) data += line.slice(5).trim();
  }
  if (name === "done") return { type: "done" };
  try {
    const payload = JSON.parse(data) as { text?: unknown; message?: unknown };
    if (name === "token" && typeof payload.text === "string") return { type: "token", text: payload.text };
    if (name === "error" && typeof payload.message === "string") return { type: "error", message: payload.message };
  } catch {
    /* ignore malformed data */
  }
  return null;
}

/**
 * Asks one question and reports the answer as it arrives.
 *
 * @param endpoint - The API's `/api/chat` URL.
 * @param message - The question.
 * @param history - Earlier turns.
 * @param onEvent - Called for every event.
 * @param signal - Aborts the request.
 * @param fetchImpl - Replaced in tests.
 * @throws {Error} With a message fit to show when the request is refused or fails.
 */
export async function streamChat(
  endpoint: string,
  message: string,
  history: readonly ChatTurn[],
  onEvent: (event: ChatEvent) => void,
  signal: AbortSignal,
  fetchImpl: typeof fetch = fetch,
): Promise<void> {
  let response: Response;
  try {
    response = await fetchImpl(endpoint, {
      method: "POST",
      credentials: "omit",
      headers: { Accept: "text/event-stream", "Content-Type": "application/json" },
      body: JSON.stringify({ message: message.slice(0, QUESTION_MAX), history: trimHistory(history), site: "editorial" }),
      signal,
    });
  } catch (error) {
    if ((error as Error).name === "AbortError") throw error;
    throw new Error("The assistant could not be reached. Check your connection and try again.");
  }
  if (!response.ok || !response.body) {
    const detail = ((await response.json().catch(() => null)) as { detail?: unknown } | null)?.detail;
    throw new Error((response.status === 429 || response.status === 404) && typeof detail === "string" ? detail : "The assistant is unavailable right now.");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    const { value, done } = await reader.read();
    buffer += decoder.decode(value, { stream: !done }).replace(/\r\n/g, "\n");
    const blocks = buffer.split("\n\n");
    buffer = done ? "" : (blocks.pop() ?? "");
    for (const block of blocks) {
      const event = parseEvent(block);
      if (event) onEvent(event);
    }
    if (done) return;
  }
}
