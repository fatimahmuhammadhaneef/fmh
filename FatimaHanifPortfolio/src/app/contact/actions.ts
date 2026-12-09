"use server";

import { FieldValue } from "firebase-admin/firestore";
import { headers } from "next/headers";
import { z } from "zod";
import { profile } from "@/content/profile";
import { type ContactState, budgets, contactTopics } from "@/lib/contact";
import { getDb } from "@/lib/firebase-admin";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "That name is a bit long."),
  email: z.email("Please enter a valid email address.").max(160),
  topic: z.enum(contactTopics, "Please pick a topic."),
  budget: z.enum(budgets).optional(),
  message: z
    .string()
    .trim()
    .min(20, "A couple of sentences helps me reply properly (20+ characters).")
    .max(4000, "Please keep it under 4,000 characters."),
});

const MIN_FILL_MS = 2500;

const text = (formData: FormData, key: string) => {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
};

export async function sendMessage(prev: ContactState, formData: FormData): Promise<ContactState> {
  const attempt = (prev.attempt ?? 0) + 1;

  // Bots fill hidden fields and submit instantly; humans do neither. Pretend success so bots don't retry.
  const startedAt = Number(text(formData, "startedAt"));
  if (text(formData, "company") || (startedAt && Date.now() - startedAt < MIN_FILL_MS)) {
    return { status: "success", message: "Thanks — your message is on its way.", attempt };
  }

  const values = {
    name: text(formData, "name"),
    email: text(formData, "email"),
    topic: text(formData, "topic"),
    budget: text(formData, "budget"),
    message: text(formData, "message"),
  };

  const parsed = schema.safeParse({ ...values, budget: values.budget || undefined });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      values,
      attempt,
    };
  }

  const db = getDb();
  if (!db) {
    return {
      status: "error",
      message: `The form isn't connected yet — please email me directly at ${profile.email}.`,
      values,
      attempt,
    };
  }

  const data = parsed.data;
  try {
    const h = await headers();
    await db.collection("messages").add({
      ...data,
      budget: data.budget ?? null,
      status: "new",
      createdAt: FieldValue.serverTimestamp(),
      userAgent: h.get("user-agent")?.slice(0, 300) ?? null,
      referer: h.get("referer") ?? null,
    });

    // Picked up by the "Trigger Email from Firestore" extension, if installed.
    const notify = process.env.CONTACT_NOTIFY_EMAIL;
    if (notify) {
      await db.collection("mail").add({
        to: notify,
        replyTo: data.email,
        message: {
          subject: `Portfolio · ${data.topic} · ${data.name}`,
          text: `${data.message}\n\n— ${data.name} <${data.email}>\nBudget: ${data.budget ?? "n/a"}`,
        },
      });
    }
  } catch (error) {
    console.error("contact: failed to store message", error);
    return {
      status: "error",
      message: `Something went wrong on my side. Please email me at ${profile.email}.`,
      values,
      attempt,
    };
  }

  return {
    status: "success",
    message: `Thanks, ${data.name.split(" ")[0]} — I've got your message and will reply to ${data.email}.`,
    attempt,
  };
}
