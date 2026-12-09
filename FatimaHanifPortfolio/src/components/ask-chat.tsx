"use client";

import Link from "next/link";
import { type Dispatch, type FormEvent, type SetStateAction, useEffect, useRef, useState } from "react";
import { ArrowRight } from "@/components/icons";
import { buttonClasses } from "@/components/ui";
import { splitAnswer } from "@/lib/ask/sources";
import { cn } from "@/lib/site";

type Message = { role: "visitor" | "assistant"; text: string; status?: "pending" | "done" | "error" };
type Turn = { role: Message["role"]; text: string };

/** Streams one answer from /api/ask, calling `onText` with the text so far. Returns an error message, never throws. */
async function fetchAnswer(question: string, history: Turn[], onText: (text: string) => void) {
  try {
    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ question, history }),
    });
    if (!res.ok || !res.body) {
      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      return data?.error ?? "Something went wrong. Please try again.";
    }
    const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
    let text = "";
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      text += value;
      onText(text);
    }
    return null;
  } catch {
    return "The connection dropped. Please try again.";
  }
}

/** Fills the trailing pending answer as it streams in. */
async function answerInto(setMessages: Dispatch<SetStateAction<Message[]>>, question: string, history: Turn[]) {
  const patchLast = (patch: Partial<Message>) =>
    setMessages((m) => [...m.slice(0, -1), { ...m[m.length - 1], ...patch }]);
  const error = await fetchAnswer(question, history, (text) => patchLast({ text }));
  patchLast(error ? { text: error, status: "error" } : { status: "done" });
}

/**
 * The chat body of the "Ask the portfolio" card (ui.md §10). No memory beyond this page: a reload starts over.
 * `initialQuestion` comes from `/ask?q=…` — the hero's question box.
 */
export function AskChat({
  pages,
  suggestions,
  initialQuestion = "",
}: {
  pages: Record<string, string>;
  suggestions: string[];
  initialQuestion?: string;
}) {
  const first = initialQuestion.trim().slice(0, 400);
  const [messages, setMessages] = useState<Message[]>(() =>
    first.length >= 2
      ? [
          { role: "visitor", text: first },
          { role: "assistant", text: "", status: "pending" },
        ]
      : [],
  );
  const [draft, setDraft] = useState("");
  const started = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const busy = messages.at(-1)?.status === "pending";
  const lastAnswer = messages.findLast((m) => m.role === "assistant" && m.status !== "pending");

  useEffect(() => {
    if (first.length < 2 || started.current) return;
    started.current = true;
    void answerInto(setMessages, first, []);
  }, [first]);

  function ask(question: string) {
    const q = question.trim();
    if (q.length < 2 || busy) return;
    const history = messages
      .filter((m) => m.status !== "error")
      .slice(-4)
      .map((m) => ({ role: m.role, text: m.role === "assistant" ? splitAnswer(m.text).body : m.text }));
    setMessages((m) => [...m, { role: "visitor", text: q }, { role: "assistant", text: "", status: "pending" }]);
    setDraft("");
    void answerInto(setMessages, q, history).then(() => inputRef.current?.focus());
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(draft);
  }

  return (
    <div className="px-5 pt-3 pb-6 sm:px-7">
      {messages.length ? (
        <ol className="space-y-4" aria-label="Conversation" aria-busy={busy}>
          {messages.map((m, i) =>
            m.role === "visitor" ? (
              <li key={i} className="flex justify-end">
                <p className="max-w-[85%] rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-cream">{m.text}</p>
              </li>
            ) : (
              <li key={i}>
                <Answer message={m} pages={pages} />
              </li>
            ),
          )}
        </ol>
      ) : (
        <div>
          <p className="text-ink/70">Try one of these, or ask your own:</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => ask(s)}
                  className="rounded-full border border-ink/15 px-3.5 py-1.5 text-left text-sm transition-colors hover:border-teal hover:text-teal"
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {lastAnswer ? splitAnswer(lastAnswer.text).body : ""}
      </p>

      <form onSubmit={onSubmit} className="mt-6 border-t border-ink/10 pt-5">
        <label htmlFor="ask-question" className="block text-sm font-medium">
          Your question
        </label>
        <div className="mt-1.5 flex gap-2">
          <input
            ref={inputRef}
            id="ask-question"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            required
            minLength={2}
            maxLength={400}
            autoComplete="off"
            placeholder="Has she used Stripe?"
            className="min-w-0 flex-1 rounded-xl border border-ink/15 bg-cream px-4 py-3 text-ink transition-colors placeholder:text-ink/65 focus:border-teal focus:outline-none"
          />
          <button type="submit" disabled={busy} className={buttonClasses("secondary", "shrink-0 disabled:opacity-60")}>
            Ask <ArrowRight size={16} />
          </button>
        </div>
        <p className="mt-3 text-sm text-ink/70">
          Answers come only from this site and can still be wrong — the linked pages are the source of truth.
        </p>
      </form>
    </div>
  );
}

function Answer({ message, pages }: { message: Message; pages: Record<string, string> }) {
  const { body, paths } = splitAnswer(message.text);
  const cited = message.status === "done" ? paths.filter((p) => pages[p]) : [];
  return (
    <div
      className={cn(
        "max-w-[92%] rounded-2xl rounded-bl-md px-4 py-3",
        message.status === "error" ? "bg-clay/15" : "bg-sage/20",
      )}
    >
      {body ? <p className="whitespace-pre-line">{body}</p> : <p className="text-ink/70">Checking the site…</p>}
      {cited.length ? (
        <p className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-ink/70">From</span>
          {cited.map((p) => (
            <Link
              key={p}
              href={p}
              className="rounded-full border border-teal/25 bg-cream px-3 py-1 font-medium text-teal transition-colors hover:border-teal"
            >
              {pages[p]}
            </Link>
          ))}
        </p>
      ) : null}
    </div>
  );
}
