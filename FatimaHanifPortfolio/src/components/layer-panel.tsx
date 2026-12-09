import Link from "next/link";
import { Badge, CardCta, CardHead, CardWave, IconTile, cardBase, cardHover } from "@/components/card";
import { CapabilityIcon } from "@/components/icons";
import { LayerDot } from "@/components/layer";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/site";

/** One build taken apart layer by layer — the thesis split on Home (ui.md L5). */
export function LayerPanel({ title, project, icon }: { title: string; project: Project; icon: string }) {
  return (
    <article className={cn(cardBase, cardHover)}>
      <CardHead ringY="34%" className="min-h-60 justify-center">
        <IconTile>
          <CapabilityIcon slug={icon} size={28} />
        </IconTile>
        <h3 className="mt-5 text-3xl">
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`${title}: the ${project.title} case study`}
            className="after:absolute after:inset-0"
          >
            {title}
          </Link>
        </h3>
        <span className="mt-3">
          <Badge dark>{project.title}</Badge>
        </span>
      </CardHead>
      <CardWave />
      <div className="flex flex-1 flex-col px-6 pt-2 pb-6">
        <ol aria-label={`${project.title}, layer by layer`}>
          {project.pipeline.map((stage) => (
            <li
              key={stage.label}
              className="flex items-baseline gap-3 border-b border-ink/10 py-2.5 last:border-b-0"
            >
              <LayerDot layer={stage.layer} className="translate-y-[-1px]" />
              <span className="flex-1 font-medium">{stage.label}</span>
              <span className="text-right font-mono text-[0.78rem] text-ink/70">{stage.detail}</span>
            </li>
          ))}
        </ol>
        <CardCta>Read the {project.title} case study</CardCta>
      </div>
    </article>
  );
}
