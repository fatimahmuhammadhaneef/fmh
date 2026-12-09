"use client";

import { type ReactNode, useActionState, useEffect, useRef } from "react";
import { sendMessage } from "@/app/contact/actions";
import { ArrowRight, Check } from "@/components/icons";
import { buttonClasses } from "@/components/ui";
import { type ContactField, budgets, contactTopics, initialContactState } from "@/lib/contact";
import { cn } from "@/lib/site";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-ink/15 bg-cream px-4 py-3 text-ink placeholder:text-ink/65 transition-colors focus:border-teal focus:outline-none aria-[invalid=true]:border-clay";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initialContactState);
  const startedAt = useRef<HTMLInputElement>(null);

  // Stamp when the visitor started filling the form (spam timing check). Re-stamp after each attempt.
  useEffect(() => {
    if (startedAt.current) startedAt.current.value = String(Date.now());
  }, [state.attempt]);

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-teal/30 bg-sage/25 p-8">
        <span className="inline-flex size-11 items-center justify-center rounded-full bg-teal text-cream">
          <Check />
        </span>
        <p className="mt-4 font-display text-2xl">Message received.</p>
        <p className="mt-2 text-ink/75">{state.message}</p>
      </div>
    );
  }

  const error = (field: ContactField) => state.fieldErrors?.[field]?.[0];
  const value = (field: ContactField) => state.values?.[field] ?? "";
  const a11y = (field: ContactField) => ({
    "aria-invalid": !!error(field),
    "aria-describedby": error(field) ? `${field}-error` : undefined,
  });

  return (
    <form key={state.attempt ?? 0} action={action} noValidate className="relative space-y-5">
      {/* Honeypot — hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input ref={startedAt} type="hidden" name="startedAt" defaultValue="" />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" error={error("name")} id="name">
          <input id="name" name="name" autoComplete="name" required defaultValue={value("name")} className={inputClass} {...a11y("name")} />
        </Field>
        <Field label="Email" error={error("email")} id="email">
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={value("email")}
            className={inputClass}
            {...a11y("email")}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="What is it about?" error={error("topic")} id="topic">
          <select id="topic" name="topic" required defaultValue={value("topic")} className={inputClass} {...a11y("topic")}>
            <option value="" disabled>
              Choose a topic
            </option>
            {contactTopics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field label="Budget (optional)" error={error("budget")} id="budget">
          <select id="budget" name="budget" defaultValue={value("budget")} className={inputClass} {...a11y("budget")}>
            <option value="">Prefer not to say</option>
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Message" error={error("message")} id="message">
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          defaultValue={value("message")}
          placeholder="What are you building, who is it for, and what does done look like?"
          className={cn(inputClass, "resize-y")}
          {...a11y("message")}
        />
      </Field>

      {state.status === "error" && state.message ? (
        <p role="alert" className="rounded-xl border border-clay bg-clay/15 px-4 py-3 text-[0.95rem] text-ink">
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className={buttonClasses("primary", "w-full py-3.5 disabled:opacity-60 sm:w-auto")}
      >
        {pending ? "Sending…" : "Send message"}
        {pending ? null : <ArrowRight size={18} />}
      </button>
    </form>
  );
}

function Field({ label, error, id, children }: { label: string; error?: string; id: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-[0.92rem] font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-[0.85rem] text-ink">
          <span className="mr-1.5 inline-block size-2 rounded-full bg-clay" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
