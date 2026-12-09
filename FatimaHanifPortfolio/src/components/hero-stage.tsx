import Link from "next/link";
import type { CSSProperties } from "react";
import { AgentTraceMini } from "@/components/agent-trace";
import { MomentLink } from "@/components/moment-link";
import { PortraitArch } from "@/components/portrait-arch";
import { getProject, projects } from "@/content/projects";
import { ask } from "@/lib/ask/config";
import { cn } from "@/lib/site";

const badge =
  "inline-flex items-center gap-2 rounded-full border border-ink/10 bg-cream px-3.5 py-2 text-[0.88rem] font-medium shadow-[0_18px_50px_-30px_rgb(20_43_47/0.45)] transition-colors hover:border-ink/30";

const delay = (i: number) => ({ "--i": i }) as CSSProperties;

/** Home hero visual (ui.md §7.1). The orbit layout needs xl width; below that, badges sit in a row under the arch. */
export function HeroStage() {
  // The hero moment must show a result a client wants on first read — not a guardrail that needs context.
  const greencart = getProject("greencart")!;
  return (
    <div className="relative mx-auto w-full max-w-md xl:max-w-none">
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -top-10 -left-8 hidden h-[calc(100%+5rem)] w-[calc(100%+4rem)] xl:block"
      >
        <path
          d="M 12 88 A 44 47 0 1 1 90 74"
          fill="none"
          className="stroke-teal/40"
          strokeWidth="1.25"
          strokeDasharray="1 6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <PortraitArch priority className="mx-auto w-[80%] lg:w-[76%]" />

      <AgentTraceMini
        askEnabled={ask.enabled}
        className="relative z-10 -mt-14 ml-2 w-[min(19.5rem,calc(100%-1rem))] xl:absolute xl:-bottom-14 xl:-left-6 xl:m-0" />

      <div className="mt-6 flex flex-wrap justify-center gap-2 xl:contents">
        <Link href="/about#experience" style={delay(0)} className={cn(badge, "fade-up xl:absolute xl:top-[6%] xl:-left-2")}>
          <span aria-hidden="true" className="size-2 rounded-full bg-clay" />
          A+ · Web Dev with AI diploma
        </Link>
        <Link href="/projects" style={delay(1)} className={cn(badge, "fade-up xl:absolute xl:top-[30%] xl:-right-4")}>
          <span aria-hidden="true" className="size-2 rounded-full bg-teal" />
          {projects.length} builds · public source
        </Link>
        <span style={delay(2)} className="fade-up xl:absolute xl:top-[56%] xl:-right-8">
          <MomentLink
            slug={greencart.slug}
            moment={{ t: greencart.video!.keyMoment.t, label: "GreenCart: a new product goes live" }}
            className="border border-ink/10 bg-cream shadow-[0_18px_50px_-30px_rgb(20_43_47/0.45)]"
          />
        </span>
      </div>
    </div>
  );
}
