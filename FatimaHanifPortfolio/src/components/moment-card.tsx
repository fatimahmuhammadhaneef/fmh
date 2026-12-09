import Image from "next/image";
import Link from "next/link";
import { Badge, CardCta, CardWave, cardBase, cardHover } from "@/components/card";
import { Play } from "@/components/icons";
import { type Project, formatTimestamp } from "@/content/projects";
import { cn } from "@/lib/site";

/** One project's key video moment as an image card — the whole card opens the video at that second. */
export function MomentCard({ project }: { project: Project & { video: NonNullable<Project["video"]> } }) {
  const moment = project.video.keyMoment;
  const time = formatTimestamp(moment.t);
  return (
    <article className={cn(cardBase, cardHover)}>
      <div className="relative aspect-[16/9] shrink-0 overflow-hidden bg-ink">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-2.5 py-1 font-mono text-[0.72rem] text-cream backdrop-blur">
          <Play size={11} className="text-clay" />
          {time}
        </span>
      </div>
      <CardWave />
      <div className="flex flex-1 flex-col px-5 pt-2 pb-5">
        <span>
          <Badge>{project.category}</Badge>
        </span>
        <h3 className="mt-3 text-xl">
          <Link
            href={`/projects/${project.slug}?t=${moment.t}#walkthrough`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-ink/75">{moment.label}</p>
        <CardCta>Watch from {time}</CardCta>
      </div>
    </article>
  );
}
