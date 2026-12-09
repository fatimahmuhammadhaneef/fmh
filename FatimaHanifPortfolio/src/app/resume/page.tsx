import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/print-button";
import { Eyebrow, JsonLd } from "@/components/ui";
import { capabilities } from "@/content/capabilities";
import { certificate, profile, socials, timeline } from "@/content/profile";
import { projects } from "@/content/projects";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Resume — MERN Stack Developer & Agentic AI Engineer",
  description:
    "Resume of Fatima Muhammad Hanif: MERN stack developer and agentic AI engineer — skills, projects (RAG, ML, computer vision, MERN), P2P Clouds internship and Web Development with AI diploma.",
  path: "/resume",
});

const contactLine = socials.filter((s) => ["email", "linkedin", "github", "kaggle"].includes(s.key));

export default function ResumePage() {
  const experience = timeline.filter((t) => t.kind === "experience");
  const education = timeline.filter((t) => t.kind === "education");

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resume", path: "/resume" },
        ])}
      />
      <div className="container-page py-12 md:py-16">
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
          <Eyebrow>Resume · web version</Eyebrow>
          <PrintButton />
        </div>

        <article className="print-flat rounded-3xl border border-ink/10 p-6 sm:p-10 md:p-14">
          <header className="border-b border-ink/15 pb-8">
            <h1 className="text-4xl md:text-5xl">{profile.name}</h1>
            <p className="mt-2 text-xl text-teal">{profile.role}</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[0.93rem] text-ink/75">
              <li>{profile.country}</li>
              {contactLine.map((s) => (
                <li key={s.key}>
                  <a href={s.href} className="hover:text-teal">
                    {s.key === "email" ? s.handle : `${s.label}: ${s.handle}`}
                  </a>
                </li>
              ))}
              <li>
                <a href={absoluteUrl("/")} className="hover:text-teal">
                  {absoluteUrl("/").replace(/^https?:\/\//, "").replace(/\/$/, "")}
                </a>
              </li>
            </ul>
          </header>

          <ResumeSection title="Summary">
            <p className="text-ink/85">
              {profile.role} with {profile.experienceYears} years of experience building full-stack MERN and Next.js
              applications and the AI inside them: retrieval-augmented chatbots, LangGraph agents with tools and memory,
              machine-learning and deep-learning models served through FastAPI, and n8n automations. Completed a
              12-month Web Development with AI diploma (A+) and a 6-month internship at P2P Clouds; currently a BSCS
              student specializing in AI.
            </p>
          </ResumeSection>

          <ResumeSection title="Skills">
            <dl className="grid gap-x-8 gap-y-3 md:grid-cols-2">
              {capabilities.map((c) => (
                <div key={c.slug}>
                  <dt className="font-medium">{c.title}</dt>
                  <dd className="text-[0.93rem] text-ink/75">
                    {c.groups
                      .flatMap((g) => g.items)
                      .slice(0, 12)
                      .join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </ResumeSection>

          <ResumeSection title="Projects">
            <ul className="space-y-4">
              {projects.map((p) => (
                <li key={p.slug} className="break-inside-avoid">
                  <p>
                    <Link href={`/projects/${p.slug}`} className="font-medium hover:text-teal">
                      {p.title}
                    </Link>{" "}
                    <span className="text-ink/70">— {p.category}</span>
                  </p>
                  <p className="text-[0.95rem] text-ink/80">{p.summary}</p>
                  <p className="mt-0.5 font-mono text-[0.72rem] text-teal">{p.stack.join(" · ")}</p>
                </li>
              ))}
            </ul>
          </ResumeSection>

          <ResumeSection title="Experience">
            <ul className="space-y-4">
              {experience.map((e) => (
                <li key={e.title} className="break-inside-avoid">
                  <p className="flex flex-wrap justify-between gap-2">
                    <span className="font-medium">
                      {e.title} — {e.org}
                    </span>
                    <span className="font-mono text-[0.78rem] text-ink/70">{e.period}</span>
                  </p>
                  <p className="text-[0.95rem] text-ink/80">{e.summary}</p>
                </li>
              ))}
            </ul>
          </ResumeSection>

          <ResumeSection title="Education & certification">
            <ul className="space-y-4">
              {education.map((e) => (
                <li key={e.title} className="break-inside-avoid">
                  <p className="flex flex-wrap justify-between gap-2">
                    <span className="font-medium">
                      {e.title} — {e.org}
                    </span>
                    <span className="font-mono text-[0.78rem] text-ink/70">{e.period}</span>
                  </p>
                  <p className="text-[0.95rem] text-ink/80">{e.summary}</p>
                </li>
              ))}
              <li>
                <p className="font-medium">
                  Certificate of completion — {certificate.title}, {certificate.issuer}
                </p>
                <p className="text-[0.95rem] text-ink/80">
                  {certificate.results.map((r) => `${r.label}: ${r.value}`).join(" · ")}
                </p>
              </li>
            </ul>
          </ResumeSection>
        </article>
      </div>
    </>
  );
}

function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-b border-ink/10 py-7 last:border-b-0 md:grid-cols-[11rem_1fr] md:gap-8">
      <h2 className="text-[0.8rem] font-medium tracking-[0.08em] text-teal uppercase md:pt-1">{title}</h2>
      <div>{children}</div>
    </section>
  );
}
