export const contactTopics = [
  "AI agent",
  "RAG / chatbot",
  "AI automation",
  "Full-stack web app",
  "ML / deep learning",
  "Job opportunity",
  "Something else",
] as const;

export const budgets = ["Not sure yet", "< $500", "$500 – $2k", "$2k – $5k", "$5k+", "Full-time role"] as const;

/** "What happens next" on /contact — also part of the /ask corpus. */
export const contactSteps = [
  { title: "You send the brief", body: "A few sentences on what you're building and what done looks like." },
  { title: "I reply with an approach", body: "How I'd build it, which tools I'd use, and any questions." },
  { title: "We agree scope & start", body: "Milestones you can see, in your repo and your accounts." },
];

export type ContactField = "name" | "email" | "topic" | "budget" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<ContactField, string[]>>;
  /** Echoed back so a failed submit doesn't wipe what the visitor typed (React resets forms after actions). */
  values?: Partial<Record<ContactField, string>>;
  /** Increments per submit; used as the form key so inputs remount with `values`. */
  attempt?: number;
};

export const initialContactState: ContactState = { status: "idle" };
