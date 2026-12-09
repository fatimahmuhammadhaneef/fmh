"use client";

import { useState } from "react";
import { LayerDot } from "@/components/layer";
import { MomentLink } from "@/components/moment-link";
import { type Project, chapterAt, layerLabels } from "@/content/projects";
import { cn } from "@/lib/site";

/** A build drawn as its system: stages are buttons; the selected one shows its detail and video moment. */
export function SystemDiagram({
  project,
  dark = false,
  samePage = false,
}: {
  project: Project;
  dark?: boolean;
  /** True on the case study itself, where moments jump the page's own player. */
  samePage?: boolean;
}) {
  const [active, setActive] = useState(0);
  const stages = project.pipeline;
  const stage = stages[active];
  const moment = stage.t === undefined ? undefined : chapterAt(project, stage.t);

  return (
    <div>
      <ol
        className="flex flex-col gap-0 lg:flex-row lg:items-stretch"
        aria-label={`${project.title}, stage by stage`}
      >
        {stages.map((s, i) => {
          const on = i === active;
          return (
            <li key={`${s.label}-${i}`} className="flex min-w-0 flex-col items-stretch lg:flex-1 lg:flex-row">
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setActive(i)}
                className={cn(
                  "flex w-full min-w-0 flex-1 items-start gap-3 rounded-2xl border px-4 py-3 text-left break-words transition-colors duration-200",
                  dark
                    ? on
                      ? "border-sage/70 bg-cream/[0.09]"
                      : "border-cream/12 bg-cream/[0.03] hover:border-cream/30"
                    : on
                      ? "border-teal bg-teal/[0.06]"
                      : "border-ink/12 bg-cream hover:border-ink/30",
                )}
              >
                <LayerDot layer={s.layer} dark={dark} className="mt-1.5" />
                <span className="min-w-0">
                  <span className="block leading-snug font-medium">{s.label}</span>
                  <span className={cn("mt-0.5 block text-[0.8rem]", dark ? "text-cream/60" : "text-ink/70")}>
                    {layerLabels[s.layer]}
                  </span>
                </span>
              </button>
              {i < stages.length - 1 ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    "mx-auto h-3 w-px shrink-0 lg:mx-0 lg:h-px lg:w-3 lg:self-center",
                    dark ? "bg-cream/25" : "bg-ink/20",
                  )}
                />
              ) : null}
            </li>
          );
        })}
      </ol>

      <div
        aria-live="polite"
        className={cn(
          "mt-5 flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between",
          dark ? "border-cream/12 bg-cream/[0.04]" : "border-ink/10 bg-cream",
        )}
      >
        <div className="min-w-0">
          <p className={cn("text-[0.8rem]", dark ? "text-cream/60" : "text-ink/70")}>
            Stage {active + 1} of {stages.length} · {layerLabels[stage.layer]}
          </p>
          <p className="mt-1 font-display text-2xl leading-tight">{stage.label}</p>
          <p className={cn("mt-1 font-mono text-[0.82rem]", dark ? "text-sage" : "text-teal")}>{stage.detail}</p>
        </div>
        {moment ? <MomentLink slug={project.slug} moment={moment} dark={dark} samePage={samePage} className="shrink-0" /> : null}
      </div>
    </div>
  );
}
