import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AskChat } from "@/components/ask-chat";
import { Badge, CardHead, CardTopBar, CardWave, IconTile, StepTile, cardBase } from "@/components/card";
import { ContactBand } from "@/components/contact-band";
import { ChatDots } from "@/components/icons";
import { MomentLink } from "@/components/moment-link";
import { JsonLd, SectionHeading } from "@/components/ui";
import { getProject } from "@/content/projects";
import { ask } from "@/lib/ask/config";
import { askPages } from "@/lib/ask/corpus";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Ask the portfolio — sourced answers about my work",
  description:
    "Ask about Fatima Muhammad Hanif's projects, skills, services and availability. The assistant answers from this site's pages only, links its sources, and says so when it doesn't know.",
  path: "/ask",
});

/** Each one is answerable from the corpus — the eval (scripts/ask-eval.mjs) covers the same ground. */
const suggestions = [
  "What does MediBot do when it doesn't know an answer?",
  "Which projects use FastAPI?",
  "Is Fatima open to full-time roles?",
  "What did she study, and how did she do?",
];

const promises = [
  { title: "Only this site", body: "It reads the same pages you can — projects, services, experience and writing. Nothing else." },
  { title: "Sources on every answer", body: "Each answer links the pages it came from, so you can check it in one click." },
  { title: "“I don't know” is allowed", body: "If the site doesn't say, it tells you so and points you to email instead of guessing." },
];

export default async function AskPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  if (!ask.enabled) notFound();
  const { q } = await searchParams;
  const medibot = getProject("medibot")!;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Ask", path: "/ask" },
        ])}
      />


      <section className="py-16 md:py-24">
        <div className="container-page">
          <SectionHeading
            as="h1"
            title={
              <>
                Ask about my work. <em>Check every answer.</em>
              </>
            }
            lead="An assistant that answers from this site's own pages, links the pages it used, and says so when the site doesn't have the answer."
          />

          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className={cn(cardBase, "lg:col-span-8")}>
              <CardHead ringY="38%" className="pb-10">
                <IconTile>
                  <ChatDots size={28} />
                </IconTile>
                <h2 className="mt-5 text-2xl leading-tight">Ask the portfolio</h2>
                <span className="mt-3">
                  <Badge dark>Answers from this site only</Badge>
                </span>
              </CardHead>
              <CardWave />
              <AskChat pages={askPages} suggestions={suggestions} initialQuestion={typeof q === "string" ? q : ""} />
            </div>

            <aside aria-label="How the assistant answers" className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
              {promises.map((p, i) => (
                <div key={p.title} className={cn(cardBase, "p-5 pt-7")}>
                  <CardTopBar />
                  <div className="flex items-start gap-4">
                    <StepTile n={i + 1} />
                    <div>
                      <h3 className="text-lg leading-snug">{p.title}</h3>
                      <p className="mt-1 text-[0.95rem] text-ink/75">{p.body}</p>
                    </div>
                  </div>
                </div>
              ))}
              <div className="rounded-[1.75rem] border border-ink/10 p-5">
                <p className="text-[0.95rem] text-ink/75">The same rule I built into MediBot:</p>
                <MomentLink slug={medibot.slug} moment={medibot.video!.keyMoment} className="mt-2" />
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
