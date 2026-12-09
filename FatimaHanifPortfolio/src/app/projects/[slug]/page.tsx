import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowCircle, Badge, CardHead, CardTopBar, CardWave, StepTile, cardBase } from "@/components/card";
import { ContactBand } from "@/components/contact-band";
import { ArrowUpRight, Code, SocialIcon } from "@/components/icons";
import { MomentLink } from "@/components/moment-link";
import { ProjectCard } from "@/components/project-card";
import { SystemDiagram } from "@/components/system-diagram";
import { Breadcrumbs, ButtonLink, Chip, JsonLd, buttonClasses } from "@/components/ui";
import { WalkthroughPlayer } from "@/components/walkthrough-player";
import { capabilities } from "@/content/capabilities";
import { getCategory, getProject, projects } from "@/content/projects";
import { breadcrumbJsonLd, pageMetadata, projectJsonLd } from "@/lib/seo";
import { cn, media } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title} — ${project.category} case study`,
    description: project.seoDescription,
    path: `/projects/${project.slug}`,
    images: [`/projects/${project.slug}/opengraph-image`],
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const related = capabilities.filter((c) => c.relatedProjects.includes(project.slug));
  const category = getCategory(project.group)!;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: category.title, path: `/work/${category.slug}` },
    { name: project.title, path: `/projects/${project.slug}` },
  ];

  return (
    <>
      <JsonLd data={[projectJsonLd(project), breadcrumbJsonLd(crumbs)]} />

      <article>
        <header className="border-b border-ink/10 py-12 md:py-16">
          <div className="container-page">
            <Breadcrumbs items={crumbs} />
            <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
              <div>
                <Badge>Case study · {project.category}</Badge>
                <h1 className="text-h1 mt-4">{project.title}</h1>
                <p className="prose-measure mt-5 text-xl text-ink/75">{project.tagline}</p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <a href={project.repo} target="_blank" rel="noopener noreferrer" className={buttonClasses("secondary")}>
                  <SocialIcon name="github" size={18} /> Source code
                </a>
                {project.video ? (
                  <a href="#walkthrough" className={buttonClasses("ghost")}>
                    Watch the {project.video.duration} walkthrough
                  </a>
                ) : null}
              </div>
            </div>
            <ul className="mt-8 flex flex-wrap gap-1.5" aria-label="Tech stack">
              {project.stack.map((tech) => (
                <li key={tech}>
                  <Chip>{tech}</Chip>
                </li>
              ))}
            </ul>
          </div>
        </header>

        <section id="walkthrough" className="scroll-mt-20 py-12 md:py-16" aria-label="Walkthrough">
          <div className="container-page">
            {project.video ? (
              <WalkthroughPlayer
                src={media(project.video.src)}
                poster={project.image.src}
                title={project.title}
                duration={project.video.duration}
                chapters={project.video.chapters}
                aspectRatio={project.video.aspectRatio}
              />
            ) : (
              <div className="overflow-hidden rounded-2xl border border-ink/15">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  priority
                  sizes="(min-width: 1152px) 1088px, 100vw"
                  className="h-auto w-full"
                />
              </div>
            )}
          </div>
        </section>

        <section className="pb-16 md:pb-20">
          <div className="container-page grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl">The problem</h2>
                <p className="prose-measure mt-4 text-lg text-ink/80">{project.problem}</p>
              </div>
              <div>
                <h2 className="text-3xl">What I built</h2>
                <p className="prose-measure mt-4 text-lg text-ink/80">{project.summary}</p>
                <ul className="mt-6 space-y-3">
                  {project.built.map((item) => (
                    <li key={item} className="prose-measure flex gap-3 text-ink/80">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-clay" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className={cardBase}>
                <CardHead ringY="0%" className="items-start pt-7 text-left">
                  <Badge dark>The moment to watch</Badge>
                  <p className="mt-4 font-display text-2xl leading-snug">{project.highlight}</p>
                  {project.video ? (
                    <MomentLink
                      slug={project.slug}
                      moment={project.video.keyMoment}
                      dark
                      samePage
                      className="mt-4 -ml-1"
                    />
                  ) : null}
                </CardHead>
                <CardWave />
                <div className="px-6 pt-2 pb-6">
                  <dl className="space-y-3 text-[0.93rem]">
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink/70">Type</dt>
                      <dd className="text-right">{project.category}</dd>
                    </div>
                    {project.video ? (
                      <div className="flex justify-between gap-4">
                        <dt className="text-ink/70">Walkthrough</dt>
                        <dd>{project.video.duration}</dd>
                      </div>
                    ) : null}
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink/70">Source</dt>
                      <dd>
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-teal hover:underline"
                        >
                          GitHub <ArrowUpRight size={14} />
                        </a>
                      </dd>
                    </div>
                  </dl>
                  {related.length ? (
                    <div className="mt-6 border-t border-ink/10 pt-5">
                      <p className="text-[0.93rem] text-ink/70">Need something like this?</p>
                      <ul className="mt-3 space-y-2">
                        {related.map((c) => (
                          <li key={c.slug}>
                            <Link
                              href={`/services/${c.slug}`}
                              className="group flex items-center justify-between gap-3 rounded-full bg-sage/25 py-1.5 pr-1.5 pl-4 text-[0.93rem] font-medium text-teal"
                            >
                              {c.title}
                              <ArrowCircle className="size-8" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="surface-dark py-16 md:py-20">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl md:text-4xl">How it works</h2>
                <p className="mt-3 max-w-2xl text-cream/70">
                  The system end to end. Pick a stage to see what it does
                  {project.video ? " — and where it shows up in the walkthrough." : "."}
                </p>
              </div>
              <Link
                href="/systems"
                className="text-sage underline decoration-sage/40 underline-offset-4 hover:decoration-sage"
              >
                Compare it with every other system
              </Link>
            </div>
            <div className="mt-10">
              <SystemDiagram project={project} dark samePage />
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="container-page">
            <h2 className="text-3xl md:text-4xl">Decisions I&apos;d defend</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {project.decisions.map((d, i) => (
                <div key={d.title} className={cn(cardBase, "group reveal p-6 pt-8")}>
                  <CardTopBar />
                  <StepTile n={i + 1} />
                  <h3 className="mt-5 text-xl">{d.title}</h3>
                  <p className="mt-2 text-[0.97rem] text-ink/75">{d.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <nav aria-labelledby="next-case-study" className="border-t border-ink/10 py-16 md:py-20">
          <div className="container-page">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 id="next-case-study" className="text-3xl md:text-4xl">
                Next case study
              </h2>
              <ButtonLink href="/projects" variant="ghost">
                <Code size={18} /> All projects
              </ButtonLink>
            </div>
            <ProjectCard project={next} size="wide" />
          </div>
        </nav>
      </article>

      <ContactBand />
    </>
  );
}
