import { projects } from "@/content/projects";

export type SocialKey =
  | "linkedin"
  | "github"
  | "kaggle"
  | "youtube"
  | "medium"
  | "upwork"
  | "instagram"
  | "facebook"
  | "email";

export type Social = {
  key: SocialKey;
  label: string;
  handle: string;
  href: string;
  /** Professional profiles go in the footer/hero; personal ones only on About. */
  professional: boolean;
};

export type TimelineEntry = {
  kind: "experience" | "education";
  title: string;
  org: string;
  period: string;
  status?: "upcoming" | "current" | "completed";
  summary: string;
  points?: string[];
};

export const profile = {
  name: "Fatima Muhammad Hanif",
  shortName: "Fatima Hanif",
  alternateNames: ["Fatima Hanif", "Fatima Haneef", "FMH"],
  initials: "FMH",
  role: "MERN Stack Developer & Agentic AI Engineer",
  roles: ["MERN Stack Developer", "Agentic AI Engineer"],
  experienceYears: 2,
  country: "Pakistan",
  email: "FatimaMuhammadHanif@outlook.com",
  headline: "I build the app — and the agent inside it.",
  intro:
    "MERN stack developer and agentic AI engineer with two years of hands-on building. I ship React and Node.js products, then wire in the part that thinks: RAG chatbots that refuse to guess, LangGraph agents with tools and memory, ML models behind clean APIs, and n8n automations that take busywork off a team's plate.",
  description:
    "Fatima Muhammad Hanif is a MERN stack developer and agentic AI engineer from Pakistan building full-stack web apps, RAG chatbots, LangGraph AI agents, machine-learning tools and n8n automations.",
  availability: "Open to full-time roles and freelance projects",
  knowsAbout: [
    "MERN stack",
    "Next.js",
    "AI agents",
    "Multi-agent systems",
    "LangGraph",
    "Google Agent Development Kit",
    "AutoGen",
    "LangChain",
    "Retrieval-augmented generation",
    "Model Context Protocol",
    "n8n automation",
    "Machine learning",
    "Deep learning",
    "FastAPI",
    "Firebase",
  ],
};

export const socials: Social[] = [
  {
    key: "linkedin",
    label: "LinkedIn",
    handle: "webdeveloperfatimamuhammadhanif",
    href: "https://www.linkedin.com/in/webdeveloperfatimamuhammadhanif/",
    professional: true,
  },
  {
    key: "github",
    label: "GitHub",
    handle: "Fatima-Haneef",
    href: "https://github.com/Fatima-Haneef",
    professional: true,
  },
  {
    key: "upwork",
    label: "Upwork",
    handle: "Hire on Upwork",
    href: "https://www.upwork.com/freelancers/~01411bcbb0439e13ed",
    professional: true,
  },
  {
    key: "kaggle",
    label: "Kaggle",
    handle: "fatimamuhammadhaneef",
    href: "https://www.kaggle.com/fatimamuhammadhaneef",
    professional: true,
  },
  {
    key: "medium",
    label: "Medium",
    handle: "fatimamuhammadhanif",
    href: "https://fatimamuhammadhanif.medium.com/",
    professional: true,
  },
  {
    key: "youtube",
    label: "YouTube",
    handle: "@WebAndAIStudio",
    href: "https://www.youtube.com/@WebAndAIStudio",
    professional: true,
  },
  {
    key: "instagram",
    label: "Instagram",
    handle: "fatimamuhammadhanif_",
    href: "https://www.instagram.com/fatimamuhammadhanif_/",
    professional: false,
  },
  {
    key: "facebook",
    label: "Facebook",
    handle: "fatimamuhammadhaniff",
    href: "https://www.facebook.com/fatimamuhammadhaniff/",
    professional: false,
  },
  {
    key: "email",
    label: "Email",
    handle: "FatimaMuhammadHanif@outlook.com",
    href: "mailto:FatimaMuhammadHanif@outlook.com",
    professional: true,
  },
];

export const socialHref = (key: SocialKey) => socials.find((s) => s.key === key)!.href;

export const timeline: TimelineEntry[] = [
  {
    kind: "education",
    title: "BSCS — Artificial Intelligence specialization",
    org: "Bachelor's programme",
    // TODO(fatima): add the university name if you want it public.
    period: "In progress",
    status: "current",
    summary:
      "BSCS student on a four-year computer science degree specializing in AI, going deeper on the fundamentals behind the systems I already build.",
  },
  {
    kind: "experience",
    title: "Intern",
    org: "P2P Clouds",
    period: "6 months",
    status: "completed",
    // TODO(fatima): replace with 2–3 concrete things you shipped or learned at P2P Clouds.
    summary:
      "Six-month internship applying web and AI development in a professional software environment.",
  },
  {
    kind: "education",
    title: "Diploma — Web Development with AI (Micro Degree)",
    org: "NexSkill · affiliated with PSDA & NAVTTC",
    period: "12 months",
    status: "completed",
    summary:
      "Year-long programme across full-stack development and applied AI. Finished with an A+ technical assessment, 97% attendance and a submitted final project.",
    points: [
      "Agentic AI · 2 months",
      "Generative AI · 2 months",
      "Full Stack Web App Developer · 2 months",
      "Chatbot & AI Agent · 2 months",
      "Full Stack Web & AI Application Developer · 4 months",
    ],
  },
  {
    kind: "experience",
    title: "Customer Service Representative",
    org: "Arfa Karim Technology Incubator",
    period: "2 months",
    status: "completed",
    summary:
      "Front-line client communication: understanding what people actually need before anyone writes code — a habit I bring to every project brief.",
  },
];

export const certificate = {
  title: "Web Development with AI — Micro Degree Program",
  issuer: "NexSkill",
  affiliations: "PSDA & NAVTTC",
  duration: "1 year",
  image: "/images/certificates/nexskill-web-development-with-ai.webp",
  imageWidth: 2480,
  imageHeight: 3508,
  results: [
    { label: "Technical assessment", value: "A+" },
    { label: "Attendance", value: "97%" },
    { label: "Final project", value: "Submitted" },
  ],
};

/** Each stat links to the page that proves it. */
export const proofPoints = [
  { value: "2 yrs", label: "of hands-on building", href: "/about" },
  { value: "A+", label: "technical assessment, Web Dev with AI diploma", href: "/about#experience" },
  { value: "6 mo", label: "internship at P2P Clouds, completed", href: "/about#experience" },
  { value: String(projects.length), label: "projects with public source code", href: "/projects" },
  { value: "BSCS", label: "student · AI specialization", href: "/about#experience" },
];

/**
 * Answers for the /hire FAQ. Each question renders only once its answer is filled in.
 * TODO(fatima): earliest start date, remote / on-site, time zone.
 */
export const hire: { startDate?: string; workMode?: string; timezone?: string } = {};
