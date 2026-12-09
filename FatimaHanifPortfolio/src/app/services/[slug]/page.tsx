import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowCircle, Badge, IconTile, cardBase, cardHover } from "@/components/card";
import { ContactBand } from "@/components/contact-band";
import { ArrowRight, CapabilityIcon, Check } from "@/components/icons";
import { ProjectCard } from "@/components/project-card";
import { SkillGroups } from "@/components/toolbelt";
import { Breadcrumbs, ButtonLink, Eyebrow, JsonLd } from "@/components/ui";
import { capabilities, caseStudyLabel, getCapability } from "@/content/capabilities";
import { projects } from "@/content/projects";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { cn } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return capabilities.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const capability = getCapability(slug);
  if (!capability) return {};
  return pageMetadata({
    title: capability.seoTitle,
    description: capability.seoDescription,
    path: `/services/${capability.slug}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const capability = getCapability(slug);
  if (!capability) notFound();

  const related = projects.filter((p) => capability.relatedProjects.includes(p.slug));
  const others = capabilities.filter((c) => c.slug !== capability.slug);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: capability.title, path: `/services/${capability.slug}` },
  ];

  return (
    <>
      <JsonLd data={[serviceJsonLd(capability), breadcrumbJsonLd(crumbs)]} />

      <section className="border-b border-ink/10 py-12 md:py-20">
        <div className="container-page">
          <Breadcrumbs items={crumbs} />
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <IconTile>
              <CapabilityIcon slug={capability.slug} size={28} />
            </IconTile>
            <Badge>{caseStudyLabel(capability)}</Badge>
          </div>
          <h1 className="text-h1 mt-6 max-w-4xl">{capability.title}</h1>
          <p className="prose-measure mt-6 text-xl text-ink/75">{capability.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact">
              Discuss your project <ArrowRight size={18} />
            </ButtonLink>
            {related.length ? (
              <ButtonLink href="#proof" variant="ghost">
                See related work
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-page grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl">What you get</h2>
            <ul className="mt-6 space-y-3">
              {capability.deliverables.map((d) => (
                <li key={d} className="flex gap-3">
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-sage/40 text-ink">
                    <Check size={14} />
                  </span>
                  <span className="text-ink/85">{d}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl">How we work</h2>
            <ol className="mt-6 space-y-4">
              {capability.process.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="font-display text-2xl text-teal">{i + 1}</span>
                  <span>
                    <span className="block font-medium">{step.title}</span>
                    <span className="block text-ink/70">{step.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="surface-dark py-16 md:py-20">
        <div className="container-page">
          <h2 className="text-3xl md:text-4xl">The toolbelt</h2>
          <p className="mt-3 max-w-2xl text-cream/70">{capability.focus}</p>
          <div className="mt-10">
            <SkillGroups capability={capability} dark />
          </div>
        </div>
      </section>

      {related.length ? (
        <section id="proof" className="scroll-mt-20 py-16 md:py-20">
          <div className="container-page">
            <h2 className="text-3xl md:text-4xl">Related work</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {related.map((project) => (
                <div key={project.slug} className="flex">
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-t border-ink/10 py-16 md:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-3xl md:text-4xl">Questions clients ask</h2>
            <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
              {capability.faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="font-mono text-lg text-teal transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="prose-measure mt-3 text-ink/75">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div>
            <Eyebrow>Other services</Eyebrow>
            <ul className="mt-4 space-y-2">
              {others.map((c) => (
                <li key={c.slug}>
                  <Link href={`/services/${c.slug}`} className={cn(cardBase, cardHover, "flex-row items-center gap-4 p-3 pr-4")}>
                    <IconTile size="sm">
                      <CapabilityIcon slug={c.slug} size={22} />
                    </IconTile>
                    <span className="min-w-0">
                      <span className="block font-medium">{c.title}</span>
                      <span className="block text-sm text-ink/70">{caseStudyLabel(c)}</span>
                    </span>
                    <ArrowCircle className="ml-auto" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
