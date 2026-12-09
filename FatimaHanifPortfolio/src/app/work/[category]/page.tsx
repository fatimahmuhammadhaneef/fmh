import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowCircle, Badge } from "@/components/card";
import { CategoryCard } from "@/components/category-card";
import { ContactBand } from "@/components/contact-band";
import { ArrowRight } from "@/components/icons";
import { ProjectCardGrid } from "@/components/project-card-grid";
import { Breadcrumbs, ButtonLink, JsonLd } from "@/components/ui";
import { getCapability } from "@/content/capabilities";
import { categories, getCategory, projectsIn } from "@/content/projects";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return pageMetadata({
    title: category.seoTitle,
    description: category.seoDescription,
    path: `/work/${category.slug}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const list = projectsIn(category.slug);
  const videos = list.filter((p) => p.video).length;
  const services = category.services.map((s) => getCapability(s)!);
  const others = categories.filter((c) => c.slug !== category.slug);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: category.title, path: `/work/${category.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: category.title,
            description: category.seoDescription,
            url: absoluteUrl(`/work/${category.slug}`),
            mainEntity: {
              "@type": "ItemList",
              itemListElement: list.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: p.title,
                url: absoluteUrl(`/projects/${p.slug}`),
              })),
            },
          },
          breadcrumbJsonLd(crumbs),
        ]}
      />

      <section className="py-12 md:py-16">
        <div className="container-page">
          <Breadcrumbs items={crumbs} />
          <div className="mt-8">
            <Badge>
              {list.length} {list.length === 1 ? "project" : "projects"} · {videos}{" "}
              {videos === 1 ? "walkthrough" : "walkthroughs"}
            </Badge>
            <h1 className="text-h1 mt-4 max-w-3xl">{category.title}</h1>
            <p className="prose-measure mt-5 text-xl text-ink/75">{category.lead}</p>
            <p className="mt-3 text-ink/70">
              Hover a card to preview it; open one for the full case study — video, chapters, system and decisions.
            </p>
          </div>
        </div>
      </section>

      <section aria-label={`${category.title} projects`} className="pb-20 md:pb-28">
        <div className="container-page">
          <ProjectCardGrid projects={list} />

          <div className="mt-12 flex flex-col gap-4 rounded-[1.75rem] bg-sage/15 p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div>
              <p className="font-display text-2xl">Need something like this built?</p>
              <p className="mt-1 text-ink/70">What I deliver, how I work and what it takes:</p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex items-center gap-3 rounded-full bg-cream py-1.5 pr-1.5 pl-4 text-[0.93rem] font-medium text-teal shadow-[0_18px_50px_-30px_rgb(20_43_47/0.45)]"
                  >
                    {s.title}
                    <ArrowCircle className="size-8" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 py-16 md:py-20">
        <div className="container-page">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl md:text-4xl">More of my work</h2>
            <ButtonLink href="/projects" variant="ghost">
              All projects <ArrowRight size={18} />
            </ButtonLink>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {others.map((c) => (
              <div key={c.slug} className="flex">
                <CategoryCard category={c} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
