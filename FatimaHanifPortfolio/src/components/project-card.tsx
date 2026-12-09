import Image from "next/image";
import Link from "next/link";
import { Badge, CardCta, CardWave, cardBase, cardHover } from "@/components/card";
import { HoverVideo } from "@/components/hover-video";
import { Play } from "@/components/icons";
import { MomentLink } from "@/components/moment-link";
import { type Project, stageMoments } from "@/content/projects";
import { Chip } from "@/components/ui";
import { cn, media } from "@/lib/site";

/**
 * - default: image card for grids.
 * - lead: the featured card on Home — horizontal from lg (image left), with more chips and video moments.
 * - wide: horizontal, image on the right — closes a bento row or a case study.
 */
export function ProjectCard({
  project,
  size = "default",
  priority = false,
}: {
  project: Project;
  size?: "default" | "lead" | "wide";
  priority?: boolean;
}) {
  const lead = size === "lead";
  const wide = size === "wide";
  const video = project.video;
  const moments = video
    ? [video.keyMoment, ...stageMoments(project).filter((m) => m.t !== video.keyMoment.t)].slice(0, lead ? 3 : 1)
    : [];

  return (
    <article className={cn(cardBase, cardHover, lead && "lg:flex-row", wide && "md:flex-row-reverse")}>
      <div
        className={cn(
          "relative aspect-[16/9] shrink-0 overflow-hidden bg-ink",
          lead && "lg:aspect-auto lg:min-h-[26rem] lg:w-[58%]",
          wide && "md:aspect-auto md:min-h-72 md:w-[52%]",
        )}
      >
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          priority={priority}
          // Posters are ~2.2:1 and object-cover crops them, so request more width than the box shows.
          sizes={
            lead
              ? "(min-width: 1024px) 1150px, 100vw"
              : wide
                ? "(min-width: 768px) 900px, 100vw"
                : "(min-width: 1024px) 440px, (min-width: 768px) 60vw, 100vw"
          }
          className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
        {video ? (
          <>
            <HoverVideo src={media(video.preview)} />
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-2.5 py-1 font-mono text-[0.7rem] text-cream backdrop-blur">
              <Play size={11} className="text-clay" />
              {video.duration} walkthrough
            </span>
          </>
        ) : null}
      </div>

      <CardWave className={lead ? "lg:hidden" : wide ? "md:hidden" : undefined} />
      {lead || wide ? (
        <span aria-hidden="true" className={cn("card-wave-y hidden w-1.5 shrink-0", lead ? "lg:block" : "md:block")} />
      ) : null}

      <div className={cn("flex flex-1 flex-col px-6 pt-3 pb-6", lead && "lg:p-9", wide && "md:justify-center md:p-8")}>
        <span>
          <Badge>{project.category}</Badge>
        </span>
        <h3 className={cn("mt-4 font-display", lead || wide ? "text-3xl" : "text-2xl")}>
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 text-ink/75">{project.tagline}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
          {project.stack.slice(0, lead ? 7 : 4).map((tech) => (
            <li key={tech}>
              <Chip>{tech}</Chip>
            </li>
          ))}
        </ul>
        {moments.length ? (
          <ul className="mt-5 -ml-1 space-y-1" aria-label="Jump into the walkthrough">
            {moments.map((m) => (
              <li key={m.t}>
                <MomentLink slug={project.slug} moment={m} />
              </li>
            ))}
          </ul>
        ) : null}
        <CardCta>Read the case study</CardCta>
      </div>
    </article>
  );
}
