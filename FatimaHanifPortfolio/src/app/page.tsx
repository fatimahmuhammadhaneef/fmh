import Link from "next/link";
import { CardTopBar, StatTile, StepTile, cardDark } from "@/components/card";
import { ContactBand } from "@/components/contact-band";
import { HeroStage } from "@/components/hero-stage";
import { ArrowRight, ArrowUpRight, SocialIcon } from "@/components/icons";
import { LayerLegend } from "@/components/layer";
import { LayerPanel } from "@/components/layer-panel";
import { PostCards } from "@/components/post-list";
import { CategoryCard } from "@/components/category-card";
import { ServicesRail } from "@/components/services-rail";
import { AvailabilityPill, ButtonLink, SectionHeading } from "@/components/ui";
import { toolCount } from "@/content/capabilities";
import { fallbackPosts } from "@/content/posts";
import { profile, proofPoints, socials } from "@/content/profile";
import { categories, getProject, projects } from "@/content/projects";
import { getPosts } from "@/lib/medium";
import { cn } from "@/lib/site";

const agentGuideUrl = fallbackPosts[0].url;

export const revalidate = 86400;

const method = [
  {
    title: "Map the job",
    body: "Define the task, the tools the agent may call and what a correct answer looks like — before any prompt is written.",
    tools: ["LangGraph state", "typed tools"],
  },
  {
    title: "Ground it",
    body: "Retrieval over your own documents, so answers come from sources — or the agent says it doesn't know.",
    tools: ["LangChain", "Pinecone", "Sentence Transformers"],
  },
  {
    title: "Give it tools & memory",
    body: "Stateful graphs with checkpointers and long-term memory, plus integrations over open protocols.",
    tools: ["Checkpointers", "LangMem", "MCP", "A2A"],
  },
  {
    title: "Measure it",
    body: "Trace every run and evaluate against real tasks, so improvements are evidence, not vibes.",
    tools: ["LangSmith", "Langfuse"],
  },
  {
    title: "Ship it",
    body: "Serve the agent behind an API and wire it into the product people actually use.",
    tools: ["FastAPI", "AWS", "Next.js / MERN"],
  },
];

export default async function HomePage() {
  const posts = await getPosts(3);
  const app = getProject("greencart")!;
  const ai = getProject("medibot")!;

  return (
    <>
      {/* Hero stage (ui.md §7.1) */}
      <section className="hero-dots overflow-hidden pb-28 md:pb-32">
        <div className="container-page grid gap-16 pt-12 md:pt-16 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pt-20">
          <div className="lg:col-span-7">
            <AvailabilityPill>{profile.availability}</AvailabilityPill>
            <h1 className="mt-6">
              <span className="block font-sans text-lg font-medium tracking-normal text-ink/70 md:text-xl">
                {profile.name}
              </span>
              <span className="text-h1 mt-3 block">
                I build the app — <em>and the agent</em> inside it.
              </span>
            </h1>
            <p className="prose-measure mt-6 text-lg text-ink/75 md:text-xl md:leading-relaxed">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="#work">
                Watch the work <ArrowRight size={18} />
              </ButtonLink>
              <ButtonLink href="/contact" variant="ghost">
                Start a project
              </ButtonLink>
              <ul className="ml-1 flex items-center gap-1" aria-label="Profiles">
                {socials
                  .filter((s) => ["linkedin", "github", "upwork", "kaggle"].includes(s.key))
                  .map((s) => (
                    <li key={s.key}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-label={s.label}
                        title={s.label}
                        className="inline-flex size-9 items-center justify-center rounded-full text-ink/70 transition-colors hover:bg-ink/5 hover:text-teal"
                      >
                        <SocialIcon name={s.key} size={18} />
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-5">
            <HeroStage />
          </div>
        </div>
      </section>

      {/* Proof rail — straddles the hero's edge (ui.md L10) */}
      <section aria-label="At a glance" className="relative z-10 -mt-16">
        <div className="container-page">
          <ul className="surface-dark grid grid-cols-2 gap-1 rounded-[1.75rem] p-2 shadow-[0_30px_80px_-30px_rgb(20_43_47/0.55)] sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-cream/10">
            {proofPoints.map((p, i) => (
              <li key={p.label} className={cn(i === proofPoints.length - 1 && "col-span-2 sm:col-span-1")}>
                <StatTile value={p.value} label={p.label} href={p.href} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Work by category — each card opens /work/[category], where the project video cards live */}
      <section id="work" className="scroll-mt-20 py-20 md:py-28">
        <div className="container-page">
          <SectionHeading
            title={
              <>
                Projects you can <em>watch</em>, not just read about.
              </>
            }
            lead="Pick an area. Each one opens its projects as video cards, and every card opens the full case study."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, i) => (
              <div key={category.slug} className={cn("reveal flex", i === 2 && "md:col-span-2 lg:col-span-1")}>
                <CategoryCard category={category} priority={i === 0} />
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <ButtonLink href="/projects" variant="ghost">
              Browse all {projects.length} projects <ArrowRight size={18} />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Thesis split (ui.md L5) */}
      <section className="bg-sage/15 py-20 md:py-28">
        <div className="container-page">
          <SectionHeading
            title="Two builds, taken apart."
            lead="The product people use and the AI that does the thinking — layer by layer, from two of my projects."
          />
          <div className="mb-8 -mt-4 md:-mt-6">
            <LayerLegend />
          </div>
          <div className="relative grid gap-6 lg:grid-cols-2 lg:gap-14">
            <div className="reveal flex">
              <LayerPanel title="The app" project={app} icon="web-development" />
            </div>
            <span
              aria-hidden="true"
              className="absolute top-[7.5rem] left-1/2 hidden w-14 -translate-x-1/2 items-center lg:flex"
            >
              <span className="h-px flex-1 bg-ink/25" />
              <span className="size-3 rounded-full bg-clay ring-4 ring-cream" />
              <span className="h-px flex-1 bg-ink/25" />
            </span>
            <div className="reveal flex">
              <LayerPanel title="The AI" project={ai} icon="ai-chatbot-development" />
            </div>
          </div>
          <div className="mt-10 flex justify-center">
            <ButtonLink href="/systems" variant="secondary">
              See every system <ArrowRight size={18} />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Services — colour panel rail (ui.md §6.10), deliberately not the card system */}
      <section className="py-20 md:py-28">
        <div className="container-page">
          <SectionHeading
            title="Six things I'm hired to build."
            lead={`A toolbelt of ${toolCount}+ tools, grouped the way the work actually happens. Open a service to see the work behind it, then its page for deliverables, process and FAQ.`}
          />
          <div className="reveal">
            <ServicesRail />
          </div>
        </div>
      </section>

      {/* Method — stepper (ui.md L8) */}
      <section className="surface-dark py-20 md:py-28">
        <div className="container-page">
          <SectionHeading
            dark
            title={
              <>
                How I take an agent from idea to <em className="text-clay">production</em>.
              </>
            }
            lead="Agents fail in boring ways: unclear goals, no grounding, no memory, no measurement. Each step below closes one of those gaps."
          />
          <ol className="no-scrollbar -mx-4 flex flex-col gap-4 px-4 sm:-mx-6 sm:px-6 md:snap-x md:snap-mandatory md:flex-row md:overflow-x-auto md:pb-2 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0">
            {method.map((step, i) => (
              <li
                key={step.title}
                className={cn(cardDark, "reveal p-5 pt-7 md:w-[17rem] md:shrink-0 md:snap-start lg:w-auto")}
              >
                <CardTopBar />
                <StepTile n={i + 1} dark />
                <h3 className="mt-4 text-xl">{step.title}</h3>
                <p className="mt-2 text-[0.95rem] text-cream/70">{step.body}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {step.tools.map((t) => (
                    <li key={t} className="rounded-full bg-sage/10 px-2.5 py-0.5 font-mono text-[0.7rem] text-sage">
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-cream/70">
            Want the long version? Read{" "}
            <a
              href={agentGuideUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sage underline decoration-sage/40 underline-offset-4 hover:decoration-sage"
            >
              my guide to building AI agents
            </a>{" "}
            or see the{" "}
            <Link
              href="/services/ai-agent-development"
              className="text-sage underline decoration-sage/40 underline-offset-4 hover:decoration-sage"
            >
              AI agent development
            </Link>{" "}
            service.
          </p>
        </div>
      </section>

      {/* Writing */}
      <section className="py-20 md:py-28">
        <div className="container-page">
          <SectionHeading
            title="I write and record what I learn."
            lead="Guides on AI agents and notes on learning tech in Pakistan on Medium, build videos on YouTube, notebooks on Kaggle."
          />
          <PostCards posts={posts} />
          <div className="mt-8 flex flex-wrap gap-3">
            {(["medium", "youtube", "kaggle"] as const).map((key) => {
              const s = socials.find((x) => x.key === key)!;
              return (
                <a
                  key={key}
                  href={s.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-[0.93rem] transition-colors hover:border-ink/40"
                >
                  <SocialIcon name={key} size={16} /> {s.label}
                  <span className="font-mono text-[0.72rem] text-ink/70">{s.handle}</span>
                  <ArrowUpRight size={14} className="text-ink/50" />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
