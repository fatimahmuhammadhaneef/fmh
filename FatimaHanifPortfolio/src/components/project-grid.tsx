"use client";

import { useState } from "react";
import { type CategorySlug, type Project, categories } from "@/content/projects";
import { ProjectCard } from "@/components/project-card";
import { cn } from "@/lib/site";

type Filter = "All" | CategorySlug;
const filters: { value: Filter; label: string }[] = [
  { value: "All", label: "All" },
  ...categories.map((c) => ({ value: c.slug, label: c.title })),
];

/** All cards are server-rendered; filtering only hides cards client-side. */
export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Filter>("All");
  const visible = projects.filter((p) => active === "All" || p.group === active);

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {filters.map(({ value: f, label }) => {
          const count = f === "All" ? projects.length : projects.filter((p) => p.group === f).length;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active === f}
              onClick={() => setActive(f)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                active === f ? "border-ink bg-ink text-cream" : "border-ink/15 text-ink/75 hover:border-ink/40",
              )}
            >
              {label} <span className={cn("font-mono text-[0.75rem]", active === f ? "text-sage" : "text-ink/70")}>{count}</span>
            </button>
          );
        })}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((project, i) => (
          <ProjectCard key={project.slug} project={project} priority={i < 2} />
        ))}
      </div>
    </div>
  );
}
