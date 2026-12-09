import Form from "next/form";
import type { CSSProperties } from "react";
import { ArrowRight } from "@/components/icons";
import { cn } from "@/lib/site";

/**
 * An agent "run" answering a recruiter's question.
 * Sequenced with CSS animation-delay (--i), so it costs zero JavaScript and all text is indexable.
 */

type Step = {
  kind: "input" | "plan" | "tool" | "memory" | "answer";
  label: string;
  call?: string;
  result: string;
};

const steps: Step[] = [
  { kind: "input", label: "input", result: "“Who can build our AI agent — and the app around it?”" },
  { kind: "plan", label: "plan", result: "3 sub-tasks → skills · proof · availability" },
  { kind: "tool", label: "tool", call: "search_skills(\"agents\")", result: "LangGraph · LangChain · MCP · A2A · CrewAI" },
  { kind: "tool", label: "tool", call: "fetch_projects(type=\"RAG\")", result: "MediBot — answers only from its sources" },
  { kind: "tool", label: "tool", call: "fetch_projects(stack=\"MERN\")", result: "GreenCart — storefront, Stripe, seller dashboard" },
  { kind: "memory", label: "memory", call: "recall(\"education\")", result: "Web Dev with AI diploma · A+ · BSCS (AI) student" },
  { kind: "answer", label: "answer", result: "Fatima Muhammad Hanif — MERN + Agentic AI. Available." },
];

// Kept to one line each so the card stays short and clear of the face in the portrait.
const miniSteps: Step[] = [
  { kind: "input", label: "input", result: "“Who builds our AI agent?”" },
  { kind: "tool", label: "tool", call: "fetch_projects(\"agents\")", result: "4 agent apps, each on video" },
  { kind: "answer", label: "answer", result: "Fatima Hanif — available." },
];

const kindColor: Record<Step["kind"], string> = {
  input: "text-cream",
  plan: "text-sage",
  tool: "text-sage",
  memory: "text-sage",
  answer: "text-clay",
};

// Mini graph: input → plan → tools → memory → answer
const nodes = [
  { x: 20, y: 60, i: 0, color: "var(--color-cream)" },
  { x: 70, y: 60, i: 1, color: "var(--color-sage)" },
  { x: 120, y: 25, i: 2, color: "var(--color-sage)" },
  { x: 120, y: 60, i: 3, color: "var(--color-sage)" },
  { x: 120, y: 95, i: 4, color: "var(--color-sage)" },
  { x: 170, y: 60, i: 5, color: "var(--color-sage)" },
  { x: 220, y: 60, i: 6, color: "var(--color-clay)" },
];

const edges: [number, number][] = [
  [0, 1],
  [1, 2],
  [1, 3],
  [1, 4],
  [2, 5],
  [3, 5],
  [4, 5],
  [5, 6],
];

export function AgentTrace() {
  return (
    <figure
      className="surface-dark relative overflow-hidden rounded-3xl border border-ink shadow-[0_30px_80px_-30px_rgb(20_43_47/0.55)]"
      aria-label="Animated agent trace answering: who can build our AI agent and the app around it?"
    >
      <div className="flex items-center justify-between border-b border-cream/10 px-5 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-clay" />
          <span className="size-2.5 rounded-full bg-sage" />
          <span className="size-2.5 rounded-full bg-cream/40" />
        </div>
        <p className="font-mono text-[0.7rem] tracking-wide text-cream/60">agent.run(&quot;find_engineer&quot;)</p>
        <span className="flex items-center gap-1.5 font-mono text-[0.68rem] text-sage">
          <span className="size-1.5 rounded-full bg-sage" aria-hidden="true" />
          live
        </span>
      </div>

      <svg viewBox="0 0 240 120" className="h-24 w-full border-b border-cream/10 px-4" aria-hidden="true">
        {edges.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            strokeWidth="1.5"
            className="trace-edge stroke-teal"
            style={{ "--i": nodes[b].i } as CSSProperties}
          />
        ))}
        {nodes.map((n) => (
          <circle
            key={`${n.x}-${n.y}`}
            cx={n.x}
            cy={n.y}
            r={n.i === 6 ? 7 : 5.5}
            strokeWidth="1.5"
            className="trace-node stroke-teal"
            style={{ "--i": n.i, "--node-color": n.color } as CSSProperties}
          />
        ))}
      </svg>

      <ol className="space-y-3 px-5 py-5 font-mono text-[0.78rem] leading-relaxed sm:text-[0.82rem]">
        {steps.map((step, i) => (
          <TraceLine key={i} step={step} i={i} />
        ))}
      </ol>
    </figure>
  );
}

const miniShell =
  "surface-dark overflow-hidden rounded-2xl border border-cream/10 shadow-[0_24px_60px_-20px_rgb(20_43_47/0.6)]";

/**
 * Compact three-line run that sits over the hero portrait. Once /ask is live it becomes the real entry point instead
 * (ui.md §10): a question box that opens /ask?q=…, and the "Example run" label goes because nothing is staged.
 */
export function AgentTraceMini({ className, askEnabled = false }: { className?: string; askEnabled?: boolean }) {
  if (askEnabled) {
    return (
      <section aria-label="Ask the portfolio" className={cn(miniShell, className)}>
        <div className="flex items-center justify-between gap-3 border-b border-cream/10 px-4 py-2.5">
          <p className="truncate text-[0.75rem] font-medium text-cream/70">Ask the portfolio</p>
          <span className="shrink-0 rounded-full border border-sage/30 px-2 py-0.5 text-[0.65rem] text-sage">
            Sourced answers
          </span>
        </div>
        <Form action="/ask" className="flex items-center gap-2 px-4 pt-3.5 pb-2.5">
          <label htmlFor="hero-ask" className="sr-only">
            Your question about Fatima&apos;s work
          </label>
          <input
            id="hero-ask"
            name="q"
            required
            minLength={2}
            maxLength={400}
            autoComplete="off"
            placeholder="Who builds our AI agent?"
            className="min-w-0 flex-1 rounded-xl border border-cream/15 bg-cream/[0.06] px-3 py-2 text-[0.85rem] text-cream transition-colors placeholder:text-cream/60 focus:border-sage focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Ask"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-sage text-ink transition-colors hover:bg-cream"
          >
            <ArrowRight size={16} />
          </button>
        </Form>
        <p className="px-4 pb-3.5 text-[0.72rem] text-cream/70">Answers only from this site, with links to check.</p>
      </section>
    );
  }

  return (
    <figure className={cn(miniShell, className)} aria-label="Agent trace answering: who can build our AI agent?">
      <div className="flex items-center justify-between gap-3 border-b border-cream/10 px-4 py-2.5">
        <p className="truncate text-[0.75rem] font-medium text-cream/70">How an agent answers</p>
        <span className="shrink-0 rounded-full border border-sage/30 px-2 py-0.5 text-[0.65rem] text-sage">
          Example run
        </span>
      </div>
      <ol className="space-y-2.5 px-4 py-4 font-mono text-[0.72rem] leading-relaxed">
        {miniSteps.map((step, i) => (
          <TraceLine key={i} step={step} i={i} />
        ))}
      </ol>
    </figure>
  );
}

function TraceLine({ step, i }: { step: Step; i: number }) {
  return (
    <li className="trace-step grid grid-cols-[4.5rem_1fr] gap-3" style={{ "--i": i } as CSSProperties}>
      <span className={`${kindColor[step.kind]} uppercase`}>
        {step.kind === "answer" ? "✓ " : "▸ "}
        {step.label}
      </span>
      <span className="min-w-0">
        {step.call ? <span className="block text-cream/55">{step.call}</span> : null}
        <span className={step.kind === "answer" ? "text-cream" : "text-cream/85"}>
          {step.result}
          {step.kind === "answer" ? (
            <span className="cursor-blink ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 bg-clay" aria-hidden="true" />
          ) : null}
        </span>
      </span>
    </li>
  );
}
