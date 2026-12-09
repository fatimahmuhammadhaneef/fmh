import Image from "next/image";
import Link from "next/link";
import { Badge, CardCta, CardWave, cardBase, cardHover } from "@/components/card";
import { HoverVideo } from "@/components/hover-video";
import { Play } from "@/components/icons";
import { type ProjectCategory, getProject, projectsIn } from "@/content/projects";
import { cn, media } from "@/lib/site";

/** Home card for one area of work: the cover project's poster + hover preview, the projects inside, a link in. */
export function CategoryCard({ category, priority = false }: { category: ProjectCategory; priority?: boolean }) {
  const list = projectsIn(category.slug);
  const cover = getProject(category.cover)!;
  const videos = list.filter((p) => p.video).length;

  return (
    <article className={cn(cardBase, cardHover)}>
      <div className="relative aspect-[16/9] shrink-0 overflow-hidden bg-ink">
        <Image
          src={cover.image.src}
          alt={cover.image.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 440px, (min-width: 768px) 60vw, 100vw"
          className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
        {cover.video ? <HoverVideo src={media(cover.video.preview)} /> : null}
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-2.5 py-1 font-mono text-[0.7rem] text-cream backdrop-blur">
          <Play size={11} className="text-clay" />
          {videos} {videos === 1 ? "walkthrough" : "walkthroughs"}
        </span>
      </div>

      <CardWave />

      <div className="flex flex-1 flex-col px-6 pt-3 pb-6">
        <span>
          <Badge>
            {list.length} {list.length === 1 ? "project" : "projects"}
          </Badge>
        </span>
        <h3 className="mt-4 font-display text-2xl">
          <Link href={`/work/${category.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {category.title}
          </Link>
        </h3>
        <p className="mt-3 text-ink/75">{category.short}</p>
        <ul className="mt-5 space-y-1.5 text-[0.93rem]" aria-label={`Projects in ${category.title}`}>
          {list.map((p) => (
            <li key={p.slug} className="flex items-center gap-2.5">
              <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full", p.video ? "bg-clay" : "bg-ink/25")} />
              <span className="font-medium">{p.title}</span>
            </li>
          ))}
        </ul>
        <CardCta>See the {list.length === 1 ? "project" : `${list.length} projects`}</CardCta>
      </div>
    </article>
  );
}
