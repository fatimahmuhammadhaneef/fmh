import "server-only";
import { capabilities } from "@/content/capabilities";
import { formatUpdated, now } from "@/content/now";
import { fallbackPosts } from "@/content/posts";
import { certificate, hire, profile, proofPoints, socials, timeline } from "@/content/profile";
import { formatTimestamp, projects } from "@/content/projects";
import { contactSteps } from "@/lib/contact";

/**
 * Everything the portfolio agent may know: the site's own content modules, one chunk per page, each tagged with the
 * page that shows it so answers can cite it. Small enough to send whole in the system prompt — no vector database.
 */
export type Source = { path: string; title: string; text: string };

const lines = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join("\n");
const bullets = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

const tools = [...new Set(projects.flatMap((p) => p.stack))]
  .sort((a, b) => a.localeCompare(b))
  .map((tool) => `${tool}: ${projects.filter((p) => p.stack.includes(tool)).map((p) => p.title).join(", ")}`);

export const sources: Source[] = [
  {
    path: "/about",
    title: "About",
    text: lines(
      `${profile.name} (also known as ${profile.alternateNames.join(", ")}) is a ${profile.role} with ${profile.experienceYears} years of hands-on experience, based in ${profile.country}.`,
      `In her words: ${profile.intro}`,
      "She started out as a medical student before moving into building intelligent systems (her Medium article “From Medical Student to Building Intelligent Systems in Pakistan”).",
      "Experience and education:",
      bullets(
        timeline.map(
          (e) =>
            `${e.title} — ${e.org} (${e.period}${e.status ? `, ${e.status}` : ""}). ${e.summary}${e.points ? ` Modules: ${e.points.join("; ")}.` : ""}`,
        ),
      ),
      `Certificate: ${certificate.title}, ${certificate.issuer}, affiliated with ${certificate.affiliations}, ${certificate.duration}. ${certificate.results.map((r) => `${r.label}: ${r.value}`).join("; ")}.`,
    ),
  },
  {
    path: "/hire",
    title: "Hire",
    text: lines(
      `For hiring teams. Availability: ${profile.availability}.`,
      "At a glance:",
      bullets(proofPoints.map((p) => `${p.value} ${p.label}`)),
      hire.startDate && `Earliest start date: ${hire.startDate}.`,
      hire.workMode && `Work mode: ${hire.workMode}.`,
      hire.timezone && `Time zone: ${hire.timezone}.`,
    ),
  },
  {
    path: "/now",
    title: "Now",
    text: lines(
      `What she is focused on right now (updated ${formatUpdated(now.updated)}):`,
      bullets(now.items.map((i) => `${i.label}: ${i.value}`)),
    ),
  },
  {
    path: "/contact",
    title: "Contact",
    text: lines(
      `${profile.availability}. Email: ${profile.email}. The contact page also has a form.`,
      `Profiles: ${socials
        .filter((s) => s.professional && s.key !== "email")
        .map((s) => `${s.label} (${s.href})`)
        .join(", ")}.`,
      "What happens after you write:",
      bullets(contactSteps.map((s) => `${s.title}: ${s.body}`)),
    ),
  },
  {
    path: "/writing",
    title: "Writing",
    text: lines(
      "Articles on Medium (newest first):",
      bullets(fallbackPosts.map((p) => `${p.title} (${p.date.slice(0, 10)})`)),
      "She also publishes build videos on YouTube (@WebAndAIStudio) and notebooks on Kaggle (fatimamuhammadhaneef).",
    ),
  },
  {
    path: "/systems",
    title: "Systems",
    text: lines("Tool index — every tool in her projects and the projects that use it:", bullets(tools)),
  },
  ...projects.map((p) => ({
    path: `/projects/${p.slug}`,
    title: p.title,
    text: lines(
      `${p.title} — ${p.category} project. ${p.tagline}`,
      p.summary,
      `Problem: ${p.problem}`,
      "What she built:",
      bullets(p.built),
      `System, stage by stage: ${p.pipeline.map((s) => `${s.label} (${s.detail})`).join(" → ")}.`,
      "Decisions:",
      bullets(p.decisions.map((d) => `${d.title}: ${d.body}`)),
      `Stack: ${p.stack.join(", ")}. Source code: ${p.repo}.`,
      p.video &&
        `Walkthrough video: ${p.video.duration} long. Key moment at ${formatTimestamp(p.video.keyMoment.t)}: ${p.video.keyMoment.label}.`,
      "No live demo is published; the walkthrough video and the source code are the proof.",
    ),
  })),
  ...capabilities.map((c) => ({
    path: `/services/${c.slug}`,
    title: c.title,
    text: lines(
      `${c.title} (a service she offers). ${c.focus}`,
      `In her words: ${c.intro}`,
      `Tools: ${c.groups.map((g) => `${g.label}: ${g.items.join(", ")}`).join("; ")}.`,
      "Deliverables:",
      bullets(c.deliverables),
      `Process: ${c.process.map((s) => `${s.title} — ${s.body}`).join(" ")}`,
      "FAQ:",
      bullets(c.faqs.map((f) => `${f.q} ${f.a}`)),
      `Related case studies: ${c.relatedProjects.map((slug) => projects.find((p) => p.slug === slug)?.title).join(", ")}.`,
    ),
  })),
];

/** Page path → title, for the citation chips under each answer. */
export const askPages: Record<string, string> = Object.fromEntries(sources.map((s) => [s.path, s.title]));

export const corpusText = sources.map((s) => `### ${s.path} — ${s.title}\n${s.text}`).join("\n\n");
