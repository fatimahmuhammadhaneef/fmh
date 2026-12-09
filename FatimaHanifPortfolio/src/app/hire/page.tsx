import type { Metadata } from "next";
import { StatTile } from "@/components/card";
import { CertificateCard } from "@/components/certificate-card";
import { ContactBand } from "@/components/contact-band";
import { ArrowRight, Mail, SocialIcon } from "@/components/icons";
import { MomentCard } from "@/components/moment-card";
import { PortraitArch } from "@/components/portrait-arch";
import { Timeline } from "@/components/timeline";
import { CapabilityCard } from "@/components/toolbelt";
import { AvailabilityPill, ButtonLink, Eyebrow, JsonLd, SectionHeading, buttonClasses } from "@/components/ui";
import { getCapability } from "@/content/capabilities";
import { certificate, hire, profile, socialHref, timeline } from "@/content/profile";
import { type Project, projects } from "@/content/projects";
import { breadcrumbJsonLd, pageMetadata, profilePageJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Hire Fatima Muhammad Hanif — full-stack and AI engineer",
  description:
    "For hiring teams: Fatima Muhammad Hanif's walkthrough videos, credentials, experience and résumé in one place — React, Node.js, Next.js, RAG chatbots and LangGraph agents. Open to full-time roles.",
  path: "/hire",
});

const withVideo = projects.filter((p): p is Project & { video: NonNullable<Project["video"]> } => Boolean(p.video));

const teamWork = ["ai-agent-development", "web-development", "ai-chatbot-development"].map((slug) => getCapability(slug)!);

const credentials = [
  { value: certificate.results[0].value, label: "technical assessment, Web Dev with AI diploma" },
  { value: certificate.results[1].value, label: "attendance across the 12-month diploma" },
  { value: "6 mo", label: "internship at P2P Clouds, completed" },
  { value: "BSCS", label: "student · AI specialization" },
];

export default function HirePage() {
  const faq = [
    { q: "When can you start?", a: hire.startDate },
    { q: "Remote or on-site?", a: hire.workMode },
    { q: "Which time zone do you work in?", a: hire.timezone },
  ].filter((f): f is { q: string; a: string } => Boolean(f.a));

  return (
    <>
      <JsonLd
        data={[
          profilePageJsonLd("/hire"),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Hire", path: "/hire" },
          ]),
        ]}
      />

      <section className="border-b border-ink/10 py-16 md:py-24">
        <div className="container-page grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>For hiring teams</Eyebrow>
            <h1 className="text-h1 mt-4">{profile.name}</h1>
            <p className="prose-measure mt-5 text-xl text-ink/80">
              {profile.role} with {profile.experienceYears} years of hands-on building, based in {profile.country}.
            </p>
            <div className="mt-6">
              <AvailabilityPill>{profile.availability}</AvailabilityPill>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/resume">
                View resume <ArrowRight size={18} />
              </ButtonLink>
              <a href={socialHref("email")} className={buttonClasses("ghost")}>
                <Mail size={18} /> Email me
              </a>
              <a
                href={socialHref("linkedin")}
                target="_blank"
                rel="me noopener noreferrer"
                className={buttonClasses("ghost")}
              >
                <SocialIcon name="linkedin" size={16} /> LinkedIn
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <PortraitArch priority className="mx-auto w-[70%] max-w-xs" sizes="(min-width: 1024px) 300px, 70vw" />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-page">
          <SectionHeading
            title="Four moments that prove it."
            lead="One from each of my four AI agent builds. Each card opens the case study with the video at that exact second."
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {withVideo.filter((p) => p.group === "ai-agents" && p.category !== "AI Automation").map((project) => (
              <li key={project.slug} className="flex">
                <MomentCard project={project} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-ink/10 py-16 md:py-24">
        <div className="container-page">
          <SectionHeading
            title="What I'd own on your team."
            lead="Work I can take from a blank repo to production, each backed by the case studies behind it."
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {teamWork.map((capability) => (
              <li key={capability.slug} className="flex">
                <CapabilityCard capability={capability} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="surface-dark py-14 md:py-20">
        <div className="container-page">
          <SectionHeading dark title="Credentials" />
          <ul className="grid grid-cols-2 gap-1 lg:grid-cols-4 lg:divide-x lg:divide-cream/10">
            {credentials.map((c) => (
              <li key={c.label}>
                <StatTile value={c.value} label={c.label} href="#path" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="path" className="scroll-mt-20 py-16 md:py-24">
        <div className="container-page">
          <SectionHeading title="Path so far" />
          <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr]">
            <Timeline entries={timeline} />
            <div className="lg:sticky lg:top-24 lg:self-start">
              <CertificateCard />
            </div>
          </div>
        </div>
      </section>

      {faq.length ? (
        <section className="border-t border-ink/10 py-16 md:py-20">
          <div className="container-page">
            <SectionHeading title="Hiring questions" />
            <dl className="prose-measure divide-y divide-ink/10 border-y border-ink/10">
              {faq.map((f) => (
                <div key={f.q} className="py-5">
                  <dt className="font-display text-xl">{f.q}</dt>
                  <dd className="mt-2 text-ink/75">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}

      <ContactBand variant="hire" />
    </>
  );
}
