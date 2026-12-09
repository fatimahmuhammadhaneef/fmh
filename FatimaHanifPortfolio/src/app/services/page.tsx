import type { Metadata } from "next";
import { CardTopBar, StepTile, cardBase } from "@/components/card";
import { ContactBand } from "@/components/contact-band";
import { CapabilityCard } from "@/components/toolbelt";
import { JsonLd, SectionHeading } from "@/components/ui";
import { capabilities } from "@/content/capabilities";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Services — AI agents, RAG chatbots, automation, ML & MERN development",
  description:
    "Hire Fatima Muhammad Hanif for AI agent development (LangGraph), RAG chatbot development, n8n/Zapier/Make automation, machine learning, deep learning and full-stack MERN / Next.js web apps.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <section className="py-16 md:py-24">
        <div className="container-page">
          <SectionHeading
            as="h1"
            title="What I can build for you."
            lead="Six capabilities, one person who can take them from prototype to product. Pick the closest match — or combine them, which is where most real projects end up."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((capability) => (
              <div key={capability.slug} className="flex">
                <CapabilityCard capability={capability} />
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "One builder, whole stack",
                body: "The agent, the API and the interface come from the same person, so nothing gets lost between hand-offs.",
              },
              {
                title: "Grounded, not guessed",
                body: "AI features answer from your data and say when they don't know — the MediBot principle, applied everywhere.",
              },
              {
                title: "Yours to keep",
                body: "Clean repos, documented workflows and deployments in your accounts. No lock-in.",
              },
            ].map((item, i) => (
              <div key={item.title} className={cn(cardBase, "group p-6 pt-8")}>
                <CardTopBar />
                <StepTile n={i + 1} />
                <h2 className="mt-5 text-xl">{item.title}</h2>
                <p className="mt-2 text-ink/75">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
