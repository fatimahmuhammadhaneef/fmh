import type { Metadata } from "next";
import { ContactBand } from "@/components/contact-band";
import { ArrowUpRight } from "@/components/icons";
import { ProjectGrid } from "@/components/project-grid";
import { JsonLd, SectionHeading } from "@/components/ui";
import { socialHref } from "@/content/profile";
import { projects } from "@/content/projects";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Projects — AI agents, RAG chatbots, ML & MERN apps",
  description:
    "Case studies by Fatima Muhammad Hanif with walkthrough videos: MediBot (RAG chatbot), RegiClass (ML platform), Vogue AI (computer vision), GreenCart (MERN e-commerce), Tracalo AI (n8n automation) and more.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: projects.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: absoluteUrl(`/projects/${p.slug}`),
              name: p.title,
            })),
          },
        ]}
      />
      <section className="py-16 md:py-24">
        <div className="container-page">
          <SectionHeading
            as="h1"
            title="Work, with the receipts."
            lead={`${projects.length} builds across multi-agent systems, RAG, machine learning, deep learning, automation and full-stack MERN. The featured ones come with full walkthrough videos; all of them link to their source code.`}
          />
          <ProjectGrid projects={projects} />
          <p className="mt-12 text-ink/70">
            More experiments and notebooks live on{" "}
            <a
              href={socialHref("github")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-teal underline decoration-teal/30 underline-offset-4 hover:decoration-teal"
            >
              GitHub <ArrowUpRight size={14} />
            </a>{" "}
            and{" "}
            <a
              href={socialHref("kaggle")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-teal underline decoration-teal/30 underline-offset-4 hover:decoration-teal"
            >
              Kaggle <ArrowUpRight size={14} />
            </a>
            .
          </p>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
