import type { Metadata } from "next";
import Link from "next/link";
import { Badge, cardBase } from "@/components/card";
import { ContactBand } from "@/components/contact-band";
import { ArrowUpRight } from "@/components/icons";
import { LayerLegend } from "@/components/layer";
import { SystemDiagram } from "@/components/system-diagram";
import { JsonLd, SectionHeading } from "@/components/ui";
import { projects } from "@/content/projects";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl, cn } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Systems — how each project is built, stage by stage",
  description:
    "The architecture behind each of Fatima Muhammad Hanif's builds — multi-agent systems on Google ADK, LangGraph, Deep Agents and AutoGen, a RAG pipeline, an ML training service, a computer-vision API, an n8n + Gemini workflow and MERN apps — with an index of every tool and where it was used.",
  path: "/systems",
});

const linkClass = "text-teal underline decoration-teal/30 underline-offset-4 hover:decoration-teal";

const tools = [...new Set(projects.flatMap((p) => p.stack))]
  .sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }))
  .map((tool) => ({ tool, usedIn: projects.filter((p) => p.stack.includes(tool)) }));

export default function SystemsPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Systems",
            url: absoluteUrl("/systems"),
            mainEntity: {
              "@type": "ItemList",
              itemListElement: projects.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: p.title,
                url: absoluteUrl(`/projects/${p.slug}`),
              })),
            },
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Systems", path: "/systems" },
          ]),
        ]}
      />

      <section className="py-16 md:py-24">
        <div className="container-page">
          <SectionHeading
            as="h1"
            title="Systems"
            lead="Every build, drawn as the system it is. Pick a stage to see what it does — where a walkthrough shows that stage, the timestamp opens the video right there."
          />
          <LayerLegend />

          <div className="mt-12 divide-y divide-ink/10 border-t border-ink/10">
            {projects.map((project) => (
              <article
                key={project.slug}
                id={project.slug}
                aria-labelledby={`${project.slug}-title`}
                className="scroll-mt-20 py-12"
              >
                <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div className="max-w-2xl">
                    <Badge>{project.category}</Badge>
                    <h2 id={`${project.slug}-title`} className="mt-4 text-3xl">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-ink/75">{project.tagline}</p>
                  </div>
                  <ul className="flex shrink-0 flex-wrap gap-x-5 gap-y-2 text-[0.95rem]">
                    <li>
                      <Link href={`/projects/${project.slug}`} className={linkClass}>
                        Read the case study
                      </Link>
                    </li>
                    {project.video ? (
                      <li>
                        <Link href={`/projects/${project.slug}#walkthrough`} className={linkClass}>
                          Watch the {project.video.duration} walkthrough
                        </Link>
                      </li>
                    ) : null}
                    <li>
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(linkClass, "inline-flex items-center gap-1")}
                      >
                        Source on GitHub <ArrowUpRight size={14} />
                      </a>
                    </li>
                  </ul>
                </div>
                <SystemDiagram project={project} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="tools" className="scroll-mt-20 bg-sage/15 py-16 md:py-24">
        <div className="container-page">
          <SectionHeading
            title="Tool index"
            lead={`${tools.length} tools across ${projects.length} projects, A to Z. Each one links to the builds that use it.`}
          />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map(({ tool, usedIn }) => (
              <li key={tool} className={cn(cardBase, "p-4")}>
                <p className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-[0.9rem] font-medium">{tool}</span>
                  <span className="shrink-0 text-xs text-ink/70">
                    {usedIn.length} {usedIn.length === 1 ? "project" : "projects"}
                  </span>
                </p>
                <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[0.92rem]">
                  {usedIn.map((p) => (
                    <Link key={p.slug} href={`#${p.slug}`} className={linkClass}>
                      {p.title}
                    </Link>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
