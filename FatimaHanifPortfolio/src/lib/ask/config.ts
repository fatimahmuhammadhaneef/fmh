import "server-only";
import { firebaseConfigured } from "@/lib/firebase-env";

const positiveInt = (value: string | undefined, fallback: number) => {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : fallback;
};

const isDev = process.env.NODE_ENV === "development";

/**
 * The portfolio agent behind /ask (ui.md §10). Off unless ASK_ENABLED=true and ASK_API_KEY are set — and, outside
 * `next dev`, Firebase too, because the rate limit and the monthly cap are Firestore counters.
 * Pages read `enabled` at build time, so switching it on or off needs a redeploy.
 */
export const ask = {
  enabled: process.env.ASK_ENABLED === "true" && Boolean(process.env.ASK_API_KEY) && (isDev || firebaseConfigured()),
  apiKey: process.env.ASK_API_KEY ?? "",
  apiBase: (process.env.ASK_API_BASE || "https://generativelanguage.googleapis.com").replace(/\/$/, ""),
  model: process.env.ASK_MODEL || "gemini-3.5-flash-lite",
  /** Thinking tokens count against the output cap; "minimal" is the lowest level 3.5 Flash-Lite accepts. */
  thinkingLevel: process.env.ASK_THINKING_LEVEL ?? "minimal",
  /** ~120 words of answer plus the Sources line, with headroom for minimal thinking. */
  maxOutputTokens: 600,
  monthlyCap: positiveInt(process.env.ASK_MONTHLY_CAP, 500),
  hourlyPerVisitor: positiveInt(process.env.ASK_HOURLY_LIMIT, 10),
  /** `next dev` skips the counters so the eval (`npm run ask:eval`) can run back to back. */
  enforceLimits: !isDev,
};
