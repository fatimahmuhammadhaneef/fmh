import { ProjectCard } from "@/components/project-card";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/site";

/**
 * Video cards for any number of projects with no orphan in the last row (6-column grid from lg):
 * 1 → one lead card · 3n → rows of three · 3n+2 → rows of three, then two halves · 3n+1 → lead, then rows of three.
 */
export function ProjectCardGrid({ projects }: { projects: Project[] }) {
  const lead = projects.length % 3 === 1 ? projects[0] : undefined;
  const rest = lead ? projects.slice(1) : projects;
  const halves = rest.length % 3 === 2;

  return (
    <div className="grid gap-6">
      {lead ? (
        <div className="reveal flex">
          <ProjectCard project={lead} size="lead" priority />
        </div>
      ) : null}
      {rest.length ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {rest.map((project, i) => (
            <div
              key={project.slug}
              className={cn(
                "reveal flex",
                halves && i >= rest.length - 2 ? "lg:col-span-3" : "lg:col-span-2",
                // Two columns on md: an odd last card takes the whole row instead of sitting alone.
                rest.length % 2 === 1 && i === rest.length - 1 && "md:col-span-2",
              )}
            >
              <ProjectCard project={project} priority={!lead && i < 3} />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
