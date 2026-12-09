import type { TimelineEntry } from "@/content/profile";
import { cn } from "@/lib/site";

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="relative space-y-8 border-l border-ink/15 pl-7">
      {entries.map((entry) => (
        <li key={`${entry.title}-${entry.org}`} className="relative">
          <span
            aria-hidden="true"
            className={cn(
              "absolute top-1.5 -left-[2.05rem] size-3 rounded-full ring-4 ring-cream",
              entry.status === "upcoming" ? "border-2 border-clay bg-cream" : entry.kind === "experience" ? "bg-teal" : "bg-clay",
            )}
          />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-[0.8rem] font-medium tracking-[0.08em] text-teal uppercase">{entry.kind}</span>
            <span className="text-ink/40" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-[0.75rem] text-ink/70">{entry.period}</span>
            {entry.status === "upcoming" ? (
              <span className="rounded-full bg-clay px-2 py-0.5 font-mono text-[0.72rem] text-ink">Upcoming</span>
            ) : entry.status === "current" ? (
              <span className="rounded-full bg-sage/35 px-2 py-0.5 font-mono text-[0.72rem] text-ink">Current</span>
            ) : null}
          </div>
          <h3 className="mt-2 text-xl">{entry.title}</h3>
          <p className="text-ink/70">{entry.org}</p>
          <p className="prose-measure mt-2 text-[0.97rem] text-ink/80">{entry.summary}</p>
          {entry.points ? (
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {entry.points.map((p) => (
                <li key={p} className="rounded-full border border-ink/12 px-2.5 py-0.5 font-mono text-[0.72rem] text-ink/75">
                  {p}
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
