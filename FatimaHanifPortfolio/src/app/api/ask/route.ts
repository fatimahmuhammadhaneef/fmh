import { z } from "zod";
import { ask } from "@/lib/ask/config";
import { streamGemini } from "@/lib/ask/gemini";
import { takeAnswer } from "@/lib/ask/limits";
import { UNKNOWN, buildInput, systemPrompt } from "@/lib/ask/prompt";
import { siteUrl } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({
  question: z.string().trim().min(2).max(400),
  history: z
    .array(z.object({ role: z.enum(["visitor", "assistant"]), text: z.string().trim().max(1500) }))
    .max(4)
    .default([]),
});



const limitMessages = {
  monthly: "The assistant has answered all the questions it can this month. Please email Fatima directly from the contact page.",
  hourly: "That's a lot of questions in a short time — please try again in an hour, or email Fatima directly.",
  offline: "The assistant isn't connected right now. Please email Fatima directly from the contact page.",
};

const FAILED = "Sorry — the answer couldn't be finished. Please try again, or email Fatima directly.\nSources: /contact";

const error = (message: string, status: number) =>
  Response.json({ error: message }, { status, headers: { "cache-control": "no-store" } });

/** Answers one question as a plain-text stream that ends with a "Sources:" line (ui.md §10). */
export async function POST(req: Request) {
  if (!ask.enabled) return error("Not found.", 404);

  // Browsers send Origin on every cross-site POST: other sites can't spend this site's answers from a visitor's tab.
  const origin = req.headers.get("origin");
  const ownHosts = [req.headers.get("x-forwarded-host"), req.headers.get("host"), new URL(siteUrl).host];
  if (origin && !ownHosts.includes(new URL(origin).host)) return error("Forbidden.", 403);

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return error("Please ask a question between 2 and 400 characters.", 400);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  let verdict;
  try {
    verdict = await takeAnswer(ip);
  } catch (e) {
    console.error("ask: usage check failed", e);
    return error(limitMessages.offline, 503);
  }
  if (!verdict.ok) return error(limitMessages[verdict.reason], verdict.reason === "offline" ? 503 : 429);

  const { question, history } = parsed.data;
  const signal = AbortSignal.any([req.signal, AbortSignal.timeout(30_000)]);
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (text: string) => {
        try {
          controller.enqueue(encoder.encode(text));
        } catch {
          // The visitor left; nothing to send to.
        }
      };
      let sent = false;
      try {
        for await (const text of streamGemini({ system: systemPrompt, input: buildInput(question, history), signal })) {
          sent = true;
          send(text);
        }
        if (!sent) send(`${UNKNOWN}\nSources: /contact`);
      } catch (e) {
        if (!req.signal.aborted) console.error("ask: generation failed", e);
        send(sent ? `\n\n${FAILED}` : FAILED);
      } finally {
        try {
          controller.close();
        } catch {
          // Already closed by a disconnect.
        }
      }
    },
  });

  return new Response(stream, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });
}
