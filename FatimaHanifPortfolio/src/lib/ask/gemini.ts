import "server-only";
import { ask } from "@/lib/ask/config";

/**
 * Streams answer text from the Gemini Interactions API (server-sent events). `store: false` keeps the conversation
 * out of Google's interaction history — the site keeps no chat logs either (ui.md §10).
 */
export async function* streamGemini({ system, input, signal }: { system: string; input: string; signal: AbortSignal }) {
  const res = await fetch(`${ask.apiBase}/v1beta/interactions`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": ask.apiKey },
    body: JSON.stringify({
      model: ask.model,
      system_instruction: system,
      input,
      stream: true,
      store: false,
      generation_config: {
        max_output_tokens: ask.maxOutputTokens,
        ...(ask.thinkingLevel ? { thinking_level: ask.thinkingLevel } : {}),
      },
    }),
    signal,
  });
  if (!res.ok || !res.body) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Gemini responded ${res.status}: ${detail.slice(0, 300)}`);
  }

  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += value.replaceAll("\r", "");
    let end;
    while ((end = buffer.indexOf("\n\n")) !== -1) {
      const text = textFromEvent(buffer.slice(0, end));
      buffer = buffer.slice(end + 2);
      if (text) yield text;
    }
  }
  const text = textFromEvent(buffer);
  if (text) yield text;
}

/** One SSE event → its text delta, if any. Thought steps, status updates and usage are skipped. */
function textFromEvent(block: string): string {
  let event = "";
  let data = "";
  for (const line of block.split("\n")) {
    if (line.startsWith("event:")) event = line.slice(6).trim();
    else if (line.startsWith("data:")) data += line.slice(5).trimStart();
  }
  if (!data || data === "[DONE]") return "";

  let json: { event_type?: string; delta?: { type?: string; text?: string }; error?: { message?: string } };
  try {
    json = JSON.parse(data);
  } catch {
    return "";
  }
  if (event === "error" || json.error) throw new Error(`Gemini stream error: ${json.error?.message ?? "unknown"}`);
  return json.event_type === "step.delta" && json.delta?.type === "text" ? (json.delta.text ?? "") : "";
}
