import "server-only";
import { createHmac } from "crypto";
import { ask } from "@/lib/ask/config";
import { getDb } from "@/lib/firebase-admin";

export type Verdict = { ok: true } | { ok: false; reason: "monthly" | "hourly" | "offline" };

/**
 * Spends one answer. Two Firestore counters in `ask_usage`: the site-wide monthly total (ASK_MONTHLY_CAP) and the
 * visitor's hourly total (ASK_HOURLY_LIMIT). The visitor is a keyed hash of their IP — no IP, question or answer is
 * stored. Visitor docs carry `expireAt`, so a Firestore TTL policy on that field can clean them up.
 */
export async function takeAnswer(ip: string): Promise<Verdict> {
  if (!ask.enforceLimits) return { ok: true };
  const db = getDb();
  if (!db) return { ok: false, reason: "offline" };

  const now = new Date();
  const iso = now.toISOString();
  const visitor = createHmac("sha256", ask.apiKey).update(ip).digest("hex").slice(0, 32);
  const monthRef = db.collection("ask_usage").doc(`month-${iso.slice(0, 7)}`);
  const visitorRef = db.collection("ask_usage").doc(`visitor-${visitor}-${iso.slice(0, 13)}`);

  return db.runTransaction(async (tx): Promise<Verdict> => {
    const [month, hour] = await tx.getAll(monthRef, visitorRef);
    const monthCount = (month.data()?.count as number | undefined) ?? 0;
    const hourCount = (hour.data()?.count as number | undefined) ?? 0;
    if (monthCount >= ask.monthlyCap) return { ok: false, reason: "monthly" };
    if (hourCount >= ask.hourlyPerVisitor) return { ok: false, reason: "hourly" };
    tx.set(monthRef, { count: monthCount + 1, updatedAt: now });
    tx.set(visitorRef, { count: hourCount + 1, expireAt: new Date(now.getTime() + 2 * 60 * 60 * 1000) });
    return { ok: true };
  });
}
