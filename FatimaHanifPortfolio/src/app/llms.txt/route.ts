import { categories, projectsIn } from "@/content/projects";
import { ask } from "@/lib/ask/config";

export const dynamic = "force-static";

/** llms.txt for AI crawlers. A route rather than a file in public/, so /ask is listed only while it's live. */
export function GET() {
  // Generated from the content, so a new project or category can't be missed here.
  const work = categories.flatMap((c) => [
    `- [${c.title}](/work/${c.slug}): ${c.short}`,
    ...projectsIn(c.slug).map(
      (p) => `  - [${p.title}](/projects/${p.slug}): ${p.category} — ${p.stack.slice(0, 6).join(", ")}`,
    ),
  ]);
  const pages = [
    "- [Projects](/projects): every case study, most with a walkthrough video",
    ...work,
    "- [Systems](/systems): the architecture of every project, stage by stage, plus an index of every tool and where it was used",
    "- [Services](/services): AI agents, AI chatbots, AI automation, full-stack web, machine learning, deep learning",
    "- [Hire](/hire): for hiring teams — video proof, credentials, experience and résumé",
    "- [Now](/now): what she is building and writing at the moment",
    ask.enabled &&
      "- [Ask](/ask): an assistant that answers questions about her work from this site's pages only, citing the pages it used",
    "- [About](/about) · [Resume](/resume) · [Writing](/writing) · [Contact](/contact)",
  ].filter(Boolean);

  const body = `# Fatima Muhammad Hanif

> MERN Stack Developer & Agentic AI Engineer (2 years' experience, Pakistan). Builds full-stack MERN / Next.js products and the AI inside them: RAG chatbots, LangGraph agents with tools and memory, ML/DL models served via FastAPI, and n8n/Zapier/Make automations. Also known as Fatima Hanif, Fatima Haneef, FMH.

## Key facts
- Diploma: Web Development with AI (12-month Micro Degree), NexSkill — technical assessment A+, attendance 97%.
- Internship: 6 months at P2P Clouds (completed).
- Experience: Customer Service Representative, Arfa Karim Technology Incubator (2 months).
- Education now: BSCS student, AI specialization.
- Open to full-time roles and freelance projects.

## Pages
${pages.join("\n")}

## Profiles
- GitHub: https://github.com/Fatima-Haneef
- LinkedIn: https://www.linkedin.com/in/webdeveloperfatimamuhammadhanif/
- Kaggle: https://www.kaggle.com/fatimamuhammadhaneef
- Medium: https://fatimamuhammadhanif.medium.com/
- YouTube: https://www.youtube.com/@WebAndAIStudio
- Email: FatimaMuhammadHanif@outlook.com
`;

  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
