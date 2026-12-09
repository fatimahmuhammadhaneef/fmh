/**
 * Project facts are taken from the walkthrough videos and Fatima's repositories.
 * Don't add numbers (accuracy, users, revenue) unless Fatima supplies them.
 * Chapter timestamps and poster frames were picked from timestamp-labelled frame sheets of each video.
 */

export type Chapter = { t: number; label: string };

export type Layer = "app" | "ai" | "data" | "automation";

export const layerLabels: Record<Layer, string> = { app: "App", ai: "AI", data: "Data", automation: "Automation" };

/** `t` links a stage to the video chapter that shows it — set only where a chapter really does. */
export type PipelineStage = { label: string; detail: string; layer: Layer; t?: number };

export type ProjectVideo = {
  src: string;
  /** Source width / height — reserves the player's space before metadata loads. */
  aspectRatio: number;
  preview: string;
  /** ISO 8601 duration for VideoObject JSON-LD. */
  isoDuration: string;
  /** Human-readable m:ss. */
  duration: string;
  uploadDate: string;
  chapters: Chapter[];
  /** The one moment that proves the project, picked from its chapters. */
  keyMoment: Chapter;
};

export type Project = {
  slug: string;
  title: string;
  category:
    | "Multi-Agent System"
    | "Human-in-the-Loop Agent"
    | "Research Agent"
    | "RAG Chatbot"
    | "Machine Learning"
    | "Deep Learning"
    | "Full-Stack MERN"
    | "AI Automation"
    | "Frontend";
  /** The category page it's listed on (/work/[group]) and its filter on /projects. */
  group: CategorySlug;
  tagline: string;
  summary: string;
  problem: string;
  built: string[];
  pipeline: PipelineStage[];
  decisions: { title: string; body: string }[];
  /** A single line that shows the project's best moment — used on cards. */
  highlight: string;
  stack: string[];
  repo: string;
  image: { src: string; alt: string; width: number; height: number };
  video?: ProjectVideo;
  featured: boolean;
  seoDescription: string;
};

export const projects: Project[] = [
  // The four agent builds below were recorded on 22 Nov 2026; facts come from Fatima's write-ups and the videos.
  {
    slug: "smart-farm-advisor",
    title: "Smart Farm Advisor",
    category: "Multi-Agent System",
    group: "ai-agents",
    tagline: "Farm advice by chat: a main agent hands each question to a specialist that checks live weather and cites its sources.",
    summary:
      "Farmers ask about crop choice, irrigation, weather timing, soil tests or crop problems. A main agent built with Google's Agent Development Kit passes each question to a specialist for crops, irrigation, soil or crop health. The specialist calls farm tools on an MCP server, checks live Open-Meteo weather and a curated knowledge base, and lists its sources under the answer.",
    problem:
      "Generic chatbot advice ignores the farm it's meant for: the crop, the soil, the place and this week's weather. And some questions — a chemical dose, a fast-spreading outbreak — shouldn't be answered by a chatbot at all.",
    built: [
      "A main agent that reads each question and hands it to a specialist: crops, irrigation, soil or crop health. The chat shows the hand-off as it happens (\"Asking the watering expert…\").",
      "Farm tools on an MCP server — crop water use, water need, likely pests and diseases, missing nutrients and the weather — called by the specialists and listed as each one runs.",
      "Answers grounded in live Open-Meteo weather and a curated knowledge base, with sources under every answer (in the demo, FAO-56 tables 12 and 22) and a \"How I got this\" panel.",
      "A farm profile (place, crop, farm size, irrigation, soil) that every answer takes into account, and saved conversations stored as SQLite sessions.",
      "Pages beyond the chat: a 7-, 14- or 16-day weather forecast, water-need estimates per crop and growth stage, a soil-pH reader with nutrient-shortage signs, a pest and disease checker, and crop guides.",
      "Safety checks: pesticide and fertiliser doses, mixing ratios and application rates are removed from answers, and serious outbreaks such as locusts are referred to the local extension officer.",
    ],
    pipeline: [
      { label: "Question + farm profile", detail: "Next.js chat", layer: "app", t: 20 },
      { label: "Main agent", detail: "Google ADK · picks a specialist", layer: "ai", t: 30 },
      { label: "Specialist agent", detail: "crops · irrigation · soil · health", layer: "ai", t: 65 },
      { label: "Farm tools", detail: "MCP server · Open-Meteo · knowledge base", layer: "data" },
      { label: "Safety check", detail: "no chemical doses · refer outbreaks", layer: "ai", t: 145 },
      { label: "Cited answer", detail: "FastAPI → chat · SQLite sessions", layer: "app", t: 35 },
    ],
    decisions: [
      {
        title: "Specialists, not one generalist",
        body: "Crops, irrigation, soil and crop health each get their own agent with their own tools. The main agent only decides who should answer, so each specialist stays focused — and the hand-off is visible in the chat.",
      },
      {
        title: "Sources under every answer",
        body: "Answers come from live weather and a curated knowledge base, and say where they came from. In the demo, a 16.9 mm weekly water need for wheat cites the Open-Meteo forecast and FAO-56 tables 12 and 22.",
      },
      {
        title: "Some questions go to a person",
        body: "The advisor never gives pesticide or fertiliser doses, mixing ratios or application rates, and removes them if they appear. Locust swarms and fast-spreading problems are sent to the local extension officer.",
      },
    ],
    highlight: "A main agent hands the question to a specialist, which answers with live weather and its sources.",
    stack: ["Google ADK", "Google Gemini", "MCP", "FastAPI", "Next.js", "TypeScript", "Python", "SQLite", "Open-Meteo"],
    repo: "https://github.com/Fatima-Haneef/evaluation-projects-2026/tree/main/ai-agent-google-agent-development-kit",
    image: {
      src: "/images/projects/smart-farm-advisor.webp",
      alt: "Smart Farm Advisor chat: an irrigation answer for wheat in Lahore with its sources, next to the farm details panel",
      width: 1600,
      height: 820,
    },
    video: {
      src: "/videos/smart-farm-advisor.mp4",
      aspectRatio: 1920 / 984,
      preview: "/videos/previews/smart-farm-advisor.mp4",
      isoDuration: "PT2M28S",
      duration: "2:28",
      uploadDate: "2026-11-22",
      keyMoment: { t: 30, label: "Hands the question to its watering expert" },
      chapters: [
        { t: 0, label: "Chat and farm location" },
        { t: 10, label: "Crop guides & safety at a glance" },
        { t: 20, label: "Ask: should I irrigate my wheat?" },
        { t: 30, label: "Main agent asks the watering expert" },
        { t: 35, label: "Answer with FAO-56 sources" },
        { t: 45, label: "Crop choice: when to grow blueberries" },
        { t: 60, label: "New chat: yellow leaves on carrots" },
        { t: 65, label: "Plant health expert checks pests, nutrients, weather" },
        { t: 70, label: "Likely causes & next steps" },
        { t: 80, label: "Weather forecast for any town" },
        { t: 95, label: "Water-need estimate" },
        { t: 100, label: "Soil pH & nutrient signs" },
        { t: 115, label: "Pests and diseases checker" },
        { t: 140, label: "Crop guide: maize" },
        { t: 145, label: "Safety and help" },
      ],
    },
    featured: true,
    seoDescription:
      "Smart Farm Advisor is a multi-agent farming assistant by Fatima Muhammad Hanif built with Google's Agent Development Kit, Gemini, an MCP tool server, FastAPI and Next.js — specialist agents answer with live weather and cited sources.",
  },
  {
    slug: "reconciliation-review",
    title: "Reconciliation Review",
    category: "Human-in-the-Loop Agent",
    group: "ai-agents",
    tagline: "Invoices matched to payments automatically — AI explains the unclear ones, and a reviewer makes every final call.",
    summary:
      "Upload a CSV of invoices and a CSV of payment transactions. A LangGraph workflow checks every row, matches payments to invoices and flags duplicates and mismatches. For unclear items, an LLM on Groq or Google Gemini suggests the likely cause in plain language — and nothing is final until a reviewer approves, rejects or defers it.",
    problem:
      "Matching invoices to payments by hand is slow, and the hard cases — a partial payment, a supplier paid twice, a payment with no invoice — are exactly where a fully automatic tool would quietly get it wrong. The AI had to help with judgement without taking the decision.",
    built: [
      "CSV upload for invoices and transactions. Every row is checked first; rows that can't be read are listed with how to fix them (e.g. a date that isn't YYYY-MM-DD).",
      "Matching on four signals — amount, date, vendor and reference. When all four agree, the pair is matched automatically; otherwise it's flagged as a partial or combined payment, a duplicate, or an unmatched invoice or payment.",
      "Opt-in AI suggestions on Groq or Gemini through LangChain: for each unclear item, the likely cause and next step in plain language, labelled \"A suggestion only. The decision is yours.\"",
      "A review workspace with filters, notes and keyboard shortcuts (a approve, r reject, d defer), and live progress over Server-Sent Events while files are processed.",
      "A finish step that locks confirmed decisions and lists anything undecided as still open, then a final report to download or export as a spreadsheet. Unfinished reviews can be resumed later.",
      "A plain-language guide: how matching works, why an item is flagged, what each recommended action and decision means.",
    ],
    pipeline: [
      { label: "Two CSV files", detail: "invoices · transactions", layer: "app", t: 20 },
      { label: "Row checks", detail: "rows to fix", layer: "data", t: 165 },
      { label: "Match & flag", detail: "LangGraph · amount, date, vendor, reference", layer: "data", t: 55 },
      { label: "AI suggestion", detail: "LangChain · Groq / Gemini", layer: "ai", t: 90 },
      { label: "Reviewer decides", detail: "approve · reject · defer", layer: "app", t: 70 },
      { label: "Final report", detail: "locked decisions · CSV", layer: "app", t: 160 },
    ],
    decisions: [
      {
        title: "The reviewer has the last word",
        body: "Every item waits for approve, reject or defer. AI suggestions are opt-in and labelled as suggestions, and finishing locks confirmed decisions while anything undecided is listed as still open.",
      },
      {
        title: "Rules first, AI only where it's unclear",
        body: "Pairs are matched on amount, date, vendor and reference. The model is asked only about items those rules can't settle, so it explains what the rules found instead of making the matches itself.",
      },
      {
        title: "Built for a long queue",
        body: "Single-key decisions, filters by status, decision and reason, an option to move to the next item automatically, and reviews that can be left and resumed later.",
      },
    ],
    highlight: "Rules match the clear pairs, AI explains the rest, and a person decides every item.",
    stack: ["LangGraph", "LangChain", "FastAPI", "Next.js", "Groq", "Google Gemini", "Python", "Radix UI", "Server-Sent Events"],
    repo: "https://github.com/Fatima-Haneef/evaluation-projects-2026/tree/main/ai-agent-langchain",
    image: {
      src: "/images/projects/reconciliation-review.webp",
      alt: "Reconciliation Review workspace: a queue of invoice–payment matches with approve, reject and defer buttons",
      width: 1600,
      height: 834,
    },
    video: {
      src: "/videos/reconciliation-review.mp4",
      aspectRatio: 1892 / 986,
      preview: "/videos/previews/reconciliation-review.mp4",
      isoDuration: "PT3M16S",
      duration: "3:16",
      uploadDate: "2026-11-22",
      keyMoment: { t: 90, label: "AI suggests why a payment has no invoice" },
      chapters: [
        { t: 0, label: "All reconciliations" },
        { t: 10, label: "A finished report" },
        { t: 20, label: "New reconciliation: two CSV files" },
        { t: 40, label: "Opt in to AI suggestions" },
        { t: 55, label: "Live progress while it matches" },
        { t: 70, label: "Review workspace" },
        { t: 80, label: "A duplicate payment, explained" },
        { t: 90, label: "AI suggestion for a payment with no invoice" },
        { t: 120, label: "Finish with items still open" },
        { t: 155, label: "Decisions locked & summary" },
        { t: 160, label: "Download the report" },
        { t: 165, label: "Rows to fix" },
        { t: 170, label: "Source records" },
        { t: 180, label: "How matching works" },
      ],
    },
    featured: true,
    seoDescription:
      "Reconciliation Review is a human-in-the-loop AI app by Fatima Muhammad Hanif that matches invoices to payments with LangGraph, LangChain, FastAPI and Next.js — Groq or Gemini suggest causes, and a reviewer decides every item.",
  },
  {
    slug: "literature-mapper",
    title: "Literature Mapper",
    category: "Research Agent",
    group: "ai-agents",
    tagline: "From a research question to a cited review — every claim backed by a real paper, every quote checked.",
    summary:
      "Researchers enter a topic, a list of paper IDs, or both. An orchestrator built with LangChain Deep Agents on LangGraph directs sub-agents that search arXiv, OpenAlex and Semantic Scholar, draft inclusion rules for approval, screen each paper and extract its key details — then write an evidence table and a thematic review.",
    problem:
      "Mapping a research field means weeks of searching, screening and note-taking, and language models are known to invent papers and quotes. An AI research assistant is only useful if every claim can be traced to a real paper.",
    built: [
      "Three ways in: search the literature by topic, use only your own paper IDs, or both.",
      "Search across arXiv, OpenAlex and Semantic Scholar.",
      "Criteria first: the AI drafts inclusion and exclusion rules, year range, language and document types. You edit and approve them, nothing is screened until you do, and they lock once screening starts.",
      "Screening with a reason for every include, exclude or unsure, and an evidence table of each paper's research question, method, data, key findings and limitations.",
      "A thematic review where each statement is tagged (finding, method comparison, agreement, gap), cites the papers behind it, and shows its supporting quotes.",
      "A built-in checker that rejects citations outside the search and quotes the paper doesn't contain.",
      "Live progress over Server-Sent Events through seven steps — find papers, criteria, approve, screen, read, review, downloads. Runs can be paused, cancelled and continued later.",
    ],
    pipeline: [
      { label: "Topic or paper IDs", detail: "Next.js", layer: "app", t: 20 },
      { label: "Find papers", detail: "arXiv · OpenAlex · Semantic Scholar", layer: "data", t: 40 },
      { label: "Draft criteria", detail: "orchestrator · you approve", layer: "ai", t: 50 },
      { label: "Screen + read", detail: "Deep Agents sub-agents", layer: "ai", t: 90 },
      { label: "Evidence table", detail: "key details per paper", layer: "data", t: 100 },
      { label: "Cited review", detail: "citation & quote checker", layer: "ai", t: 110 },
    ],
    decisions: [
      {
        title: "Rules approved before any screening",
        body: "The AI drafts the inclusion and exclusion criteria, but nothing is screened until they're approved — and once screening starts they're locked, so every paper is judged by the same rules.",
      },
      {
        title: "No citation without a source",
        body: "Each statement must name papers from this search and quote them. A checker rejects citations outside the search and quotes the paper doesn't contain, before the review is shown.",
      },
      {
        title: "AI work is labelled as AI work",
        body: "Screening decisions say they were made by AI and can be wrong, the evidence table says to check it before relying on it, and details an abstract doesn't give are marked \"not stated\" instead of guessed.",
      },
    ],
    highlight: "Every claim cites a real paper — invented citations and quotes are rejected.",
    stack: ["Deep Agents", "LangGraph", "LangChain", "Next.js", "Groq", "Google Gemini", "arXiv", "OpenAlex", "Semantic Scholar"],
    repo: "https://github.com/Fatima-Haneef/evaluation-projects-2026/tree/main/deep-agent",
    image: {
      src: "/images/projects/literature-mapper.webp",
      alt: "Literature Mapper review: statements on hallucination benchmarking, each tagged and citing the papers it comes from",
      width: 1600,
      height: 864,
    },
    video: {
      src: "/videos/literature-mapper.mp4",
      aspectRatio: 1820 / 982,
      preview: "/videos/previews/literature-mapper.mp4",
      isoDuration: "PT2M34S",
      duration: "2:34",
      uploadDate: "2026-11-22",
      keyMoment: { t: 110, label: "Every statement cites a paper from the search" },
      chapters: [
        { t: 0, label: "From a question to a cited review" },
        { t: 10, label: "How it works" },
        { t: 20, label: "New search: topic or paper IDs" },
        { t: 40, label: "Finding papers" },
        { t: 50, label: "Criteria wait for approval" },
        { t: 60, label: "Edit inclusion & exclusion rules" },
        { t: 70, label: "Approve and screen" },
        { t: 75, label: "Screening and reading" },
        { t: 85, label: "Criteria locked after screening" },
        { t: 90, label: "Screening decisions with reasons" },
        { t: 100, label: "Evidence table" },
        { t: 110, label: "Cited thematic review" },
        { t: 120, label: "Gaps & future directions" },
        { t: 130, label: "Download the review" },
      ],
    },
    featured: true,
    seoDescription:
      "Literature Mapper is an AI research agent by Fatima Muhammad Hanif built with LangChain Deep Agents on LangGraph — it searches arXiv, OpenAlex and Semantic Scholar, screens papers and writes a review where every claim cites a real paper.",
  },
  {
    slug: "codeloop",
    title: "CodeLoop",
    category: "Multi-Agent System",
    group: "ai-agents",
    tagline: "Describe a Python function in plain English; a team of AI agents specs it, tests it, writes it and reviews it.",
    summary:
      "A team of AI agents on Microsoft AutoGen AgentChat: an Analyst writes the spec, a Test Designer writes tests, a Coder writes the code and a Reviewer checks it. The tests really run with pytest in a sandbox, and a task is complete only when every test passes and no serious issues remain.",
    problem:
      "AI-written code often looks right and breaks on the first edge case. Code isn't done when it's written — it's done when tests drawn from the requirements pass and the code has been reviewed.",
    built: [
      "Four agents with separate jobs — Analyst, Test Designer, Coder and Reviewer — coordinated by an orchestrator on AutoGen AgentChat, running on Groq or Google Gemini.",
      "A spec with requirements, special cases (empty list, negatives, mixed int and float…) and \"What the AI assumed\" wherever the description left room for doubt.",
      "Tests that really run: pytest executes the generated tests against the code in a sandbox, attempt by attempt.",
      "A strict finish line — complete only when every test passes and the Reviewer finds no serious issues. The demo ends at \"All 18 tests passed\".",
      "A live progress tracker over Server-Sent Events, tabs for spec, tests, code and review, and downloads for the code and its tests.",
      "Task history with search and status filters (in progress, completed, needs work, failed, cancelled), plus light and dark mode.",
    ],
    pipeline: [
      { label: "Plain-English description", detail: "Next.js", layer: "app", t: 20 },
      { label: "Analyst", detail: "spec · assumptions", layer: "ai", t: 85 },
      { label: "Test Designer", detail: "pytest tests", layer: "ai", t: 50 },
      { label: "Coder", detail: "Python function", layer: "ai", t: 95 },
      { label: "Sandbox run", detail: "pytest · every test", layer: "data", t: 105 },
      { label: "Reviewer", detail: "bugs · edge cases", layer: "ai", t: 55 },
      { label: "Tested code", detail: "download .py + tests", layer: "app", t: 70 },
    ],
    decisions: [
      {
        title: "Tests before code",
        body: "The Test Designer works from the spec before any code exists, so the tests check what was asked for — not whatever the Coder happened to write.",
      },
      {
        title: "Passing means a real run",
        body: "pytest executes in a sandbox. \"All tests passed\" is the result of running them, not a model saying the code looks fine.",
      },
      {
        title: "Assumptions are shown",
        body: "Where a description is ambiguous — non-numeric items, which iterables to accept, which number types — the choice is listed under \"What the AI assumed\", with a button to try again with changes.",
      },
    ],
    highlight: "Done only when every test passes in a real pytest run and the Reviewer signs off.",
    stack: ["AutoGen AgentChat", "pytest", "FastAPI", "Next.js", "Groq", "Google Gemini", "Python", "TypeScript", "Server-Sent Events"],
    repo: "https://github.com/Fatima-Haneef/evaluation-projects-2026/tree/main/ai-agent-autogen",
    image: {
      src: "/images/projects/codeloop.webp",
      alt: "CodeLoop task page: 'All 18 tests passed' with the assumptions the AI made about the function",
      width: 1600,
      height: 858,
    },
    video: {
      src: "/videos/codeloop.mp4",
      aspectRatio: 1828 / 980,
      preview: "/videos/previews/codeloop.mp4",
      isoDuration: "PT2M20S",
      duration: "2:20",
      uploadDate: "2026-11-22",
      keyMoment: { t: 70, label: "All 18 tests pass before it's marked done" },
      chapters: [
        { t: 0, label: "From a plain description to working Python" },
        { t: 10, label: "Task history and filters" },
        { t: 20, label: "Describe the function" },
        { t: 40, label: "Start the task" },
        { t: 50, label: "Tests written, code running" },
        { t: 55, label: "Reviewer checks the code" },
        { t: 70, label: "All 18 tests passed" },
        { t: 85, label: "Spec: requirements, special cases, assumptions" },
        { t: 95, label: "Code from attempt 1" },
        { t: 105, label: "Test results" },
        { t: 115, label: "Back end: agents and orchestrator" },
        { t: 130, label: "Dark mode" },
        { t: 135, label: "How CodeLoop works" },
      ],
    },
    featured: true,
    seoDescription:
      "CodeLoop is a multi-agent coding app by Fatima Muhammad Hanif built with Microsoft AutoGen AgentChat, FastAPI and Next.js — AI agents write a spec, pytest tests, Python code and a review, and finish only when every test passes.",
  },
  {
    slug: "medibot",
    title: "MediBot",
    category: "RAG Chatbot",
    group: "ai-machine-learning",
    tagline: "A medical RAG assistant that answers only from its sources — and says \"I don't know\" when it should.",
    summary:
      "Medical question-answering over a curated document library. LangChain retrieves the most relevant passages from a Pinecone index, a local LLM served through Ollama writes the answer, and a strict system prompt stops it from inventing anything.",
    problem:
      "General-purpose chatbots answer health questions confidently even when they're wrong. For medical information a confident wrong answer is worse than no answer, so the bot had to be grounded in trusted documents and willing to decline.",
    built: [
      "Ingestion pipeline: medical PDFs are loaded, filtered to minimal documents, split into chunks and embedded with a Hugging Face sentence-embedding model (384-dimensional vectors).",
      "Vector store: a serverless Pinecone index (cosine similarity) holds the chunks; every question retrieves the top 3 matches.",
      "Generation: LangChain's retrieval chain stuffs those passages into a guarded prompt and calls a local LLM through Ollama, so prompts never go to a third-party model API.",
      "Product layer: a Flask API and a React chat interface with a landing page, how-it-works, health tips, safety and FAQ sections.",
    ],
    pipeline: [
      { label: "PDF library", detail: "load & filter", layer: "data", t: 0 },
      { label: "Chunk + embed", detail: "Hugging Face · 384-d", layer: "ai" },
      { label: "Pinecone", detail: "cosine · top-3", layer: "data" },
      { label: "Guarded prompt", detail: "LangChain retrieval chain", layer: "ai", t: 24 },
      { label: "Ollama LLM", detail: "local inference", layer: "ai" },
      { label: "Flask → React", detail: "chat UI", layer: "app", t: 60 },
    ],
    decisions: [
      {
        title: "Refuse instead of guess",
        body: "The system prompt allows only the retrieved context. If the answer isn't there, the bot must reply \"I don't know.\" In the demo, a question about adenomyosis — not in the index — gets exactly that, instead of a plausible-sounding paragraph.",
      },
      {
        title: "Short, plain answers",
        body: "Answers are capped at three sentences, avoid jargon, and never give personal advice or treatment suggestions beyond the source material.",
      },
      {
        title: "Local model, swappable stack",
        body: "Ollama keeps generation on the machine; because the chain is built with LangChain, the model or vector store can be swapped without rewriting the app.",
      },
    ],
    highlight: "Out-of-scope question? It answers \"I don't know\" instead of hallucinating.",
    stack: ["Python", "LangChain", "Pinecone", "Hugging Face", "Ollama", "Flask", "React"],
    repo: "https://github.com/Fatima-Haneef/MedicalChatbotWorkable",
    image: {
      src: "/images/projects/medibot.webp",
      alt: "MediBot landing page: 'Intelligent Medical Consulting' with a DNA helix illustration",
      width: 1600,
      height: 724,
    },
    video: {
      src: "/videos/medibot.mp4",
      aspectRatio: 1590 / 844,
      preview: "/videos/previews/medibot.mp4",
      isoDuration: "PT2M17S",
      keyMoment: { t: 70, label: "Refuses an out-of-scope question" },
      duration: "2:17",
      uploadDate: "2026-06-16",
      chapters: [
        { t: 0, label: "Ingestion & Pinecone index" },
        { t: 24, label: "Guardrailed system prompt" },
        { t: 36, label: "React front-end structure" },
        { t: 54, label: "Landing page" },
        { t: 60, label: "Chat: grounded answers" },
        { t: 70, label: "Out-of-scope question → \"I don't know\"" },
        { t: 78, label: "More grounded answers" },
        { t: 90, label: "Key capabilities" },
        { t: 96, label: "How it works & health tips" },
        { t: 108, label: "Safety & privacy" },
        { t: 124, label: "Final Q&A" },
      ],
    },
    featured: true,
    seoDescription:
      "MediBot is a retrieval-augmented medical chatbot by Fatima Muhammad Hanif built with LangChain, Pinecone, Hugging Face embeddings, Ollama, Flask and React — it answers only from source documents.",
  },
  {
    slug: "regiclass",
    title: "RegiClass",
    category: "Machine Learning",
    group: "ai-machine-learning",
    tagline: "Upload a CSV, pick a model family, get trained models, metrics and charts — no notebook required.",
    summary:
      "A full-stack ML platform covering 12 workflows — six for classification and six for regression. A React dashboard handles uploads and visualisation; a FastAPI back end trains scikit-learn and LightGBM models and returns evaluation metrics.",
    problem:
      "Trying a new dataset usually means a fresh notebook, the same boilerplate and charts rebuilt by hand — and teammates without ML experience can't do it at all.",
    built: [
      "Six classification workflows: binary, imbalanced, multi-class, multi-label, ordinal and one-vs-rest / one-vs-one.",
      "Six regression workflows: linear, multiple linear, spline, support vector, logistic and gamma regression.",
      "One consistent flow for every workflow: upload CSV → preview the dataset → train & predict → read metrics and charts.",
      "Back end built on scikit-learn pipelines (scaling, polynomial features), cross-validation and randomized hyper-parameter search, comparing Ridge, Random Forest and LightGBM side by side.",
      "Visual diagnostics: confusion matrices, label co-occurrence and label frequencies, top-15 feature importance and residual plots.",
      "Sign-in so each user works in their own dashboard.",
    ],
    pipeline: [
      { label: "CSV upload", detail: "React dashboard", layer: "app", t: 24 },
      { label: "FastAPI", detail: "endpoint per workflow", layer: "app", t: 360 },
      { label: "Preprocess", detail: "pandas · scaling", layer: "data" },
      { label: "Train + CV", detail: "scikit-learn · LightGBM", layer: "ai", t: 252 },
      { label: "Metrics", detail: "JSON response", layer: "ai", t: 72 },
      { label: "Charts", detail: "confusion matrix · R²", layer: "app", t: 96 },
    ],
    decisions: [
      {
        title: "Workflows, not one generic button",
        body: "Imbalanced, multi-label and ordinal problems need different models and metrics, so each gets its own page instead of a one-size-fits-all trainer.",
      },
      {
        title: "Cross-validated comparisons",
        body: "Regression models are compared on cross-validated R² against test R², which exposes overfitting that a single split would hide.",
      },
      {
        title: "Metrics people can read",
        body: "Accuracy, precision, recall, F1 and ROC-AUC appear as cards next to a confusion matrix; multi-label datasets get label co-occurrence and label-frequency charts.",
      },
    ],
    highlight: "12 ML workflows behind one upload → train → evaluate flow.",
    stack: ["React", "TypeScript", "FastAPI", "Python", "scikit-learn", "LightGBM", "pandas", "MongoDB", "Chart.js"],
    repo: "https://github.com/Fatima-Haneef/ML-FullStack-Project-Frontend-and-backend",
    image: {
      src: "/images/projects/regiclass.webp",
      alt: "RegiClass ML Models Platform dashboard with classification and regression workflows in the sidebar",
      width: 1600,
      height: 758,
    },
    video: {
      src: "/videos/regiclass.mp4",
      aspectRatio: 1598 / 758,
      preview: "/videos/previews/regiclass.mp4",
      isoDuration: "PT6M8S",
      keyMoment: { t: 252, label: "Compares models side by side" },
      duration: "6:08",
      uploadDate: "2026-06-16",
      chapters: [
        { t: 0, label: "Platform overview" },
        { t: 12, label: "Sign in" },
        { t: 24, label: "Binary classification: upload, preview, train" },
        { t: 48, label: "Imbalanced classification" },
        { t: 72, label: "Multi-class & confusion matrix" },
        { t: 96, label: "Multi-label analytics" },
        { t: 120, label: "Ordinal classification" },
        { t: 144, label: "OvR / OvO & feature importance" },
        { t: 180, label: "Linear regression" },
        { t: 204, label: "Back-end code tour" },
        { t: 252, label: "Model comparison" },
        { t: 264, label: "Multiple linear regression & residuals" },
        { t: 288, label: "Spline & support vector regression" },
        { t: 324, label: "Logistic & gamma regression" },
        { t: 360, label: "API routes" },
      ],
    },
    featured: true,
    seoDescription:
      "RegiClass is a full-stack machine-learning platform by Fatima Muhammad Hanif: 12 classification and regression workflows with React, FastAPI, scikit-learn and LightGBM.",
  },
  {
    slug: "vogue-ai",
    title: "Vogue AI",
    category: "Deep Learning",
    group: "ai-machine-learning",
    tagline: "Computer vision for fashion: upload a garment photo, get its category with honest confidence scores.",
    summary:
      "An apparel image-classification app. A FastAPI service runs a pretrained ResNet50 (TensorFlow / Keras) on each upload and returns the top-3 categories with confidence, which the React front end turns into a ranked, readable result.",
    problem:
      "Tagging clothing by hand is slow and inconsistent. Even a first-pass automatic label speeds up cataloguing for a store or a wardrobe app — as long as the app is honest about how sure it is.",
    built: [
      "Drag-and-drop upload for PNG, JPG and WebP images (up to 10 MB).",
      "A FastAPI /predict endpoint that loads ResNet50 ImageNet weights at start-up and classifies each image.",
      "Top-3 predictions with confidence bars, so an uncertain result looks uncertain (e.g. overskirt at 41.4% next to hoopskirt and gown) while a clear trench coat reads as clear.",
      "Deep-learning work spans a CNN trained on the Fashion-MNIST dataset and the pretrained ResNet50 used for real photos.",
    ],
    pipeline: [
      { label: "Image upload", detail: "React · drag & drop", layer: "app", t: 30 },
      { label: "FastAPI /predict", detail: "Python service", layer: "app" },
      { label: "Preprocess", detail: "resize · normalise", layer: "data" },
      { label: "ResNet50", detail: "TensorFlow / Keras", layer: "ai", t: 48 },
      { label: "Top-3 + confidence", detail: "JSON", layer: "ai", t: 42 },
      { label: "Result UI", detail: "ranked bars", layer: "app", t: 114 },
    ],
    decisions: [
      {
        title: "Show the runner-ups",
        body: "Returning the top three classes with scores instead of a single label lets people see when the model is torn between similar garments.",
      },
      {
        title: "Transfer learning over training from scratch",
        body: "A pretrained ResNet50 recognises real-world photos far better than a small network trained only on 28×28 Fashion-MNIST images.",
      },
      {
        title: "Model behind an API",
        body: "The model lives in its own FastAPI service, so the front end stays light and the model can be swapped without touching the UI.",
      },
    ],
    highlight: "Top-3 predictions with confidence — uncertainty is shown, not hidden.",
    stack: ["TensorFlow", "Keras", "ResNet50", "FastAPI", "Python", "React", "TypeScript", "Tailwind CSS"],
    repo: "https://github.com/Fatima-Haneef/dress-detective-deep-learning-updated",
    image: {
      src: "/images/projects/vogue-ai.webp",
      alt: "Vogue AI landing page: 'Computer Vision for Fashion — Apparel Understanding' with an upload button",
      width: 1600,
      height: 732,
    },
    video: {
      src: "/videos/vogue-ai.mp4",
      aspectRatio: 1598 / 732,
      preview: "/videos/previews/vogue-ai.mp4",
      isoDuration: "PT2M29S",
      keyMoment: { t: 114, label: "Shows when the model is unsure" },
      duration: "2:29",
      uploadDate: "2026-06-15",
      chapters: [
        { t: 0, label: "Landing page" },
        { t: 12, label: "How it works" },
        { t: 18, label: "Fashion categories" },
        { t: 30, label: "Upload an image" },
        { t: 42, label: "Top-3 predictions" },
        { t: 48, label: "FastAPI + ResNet50 back end" },
        { t: 72, label: "Classify a dress" },
        { t: 102, label: "Lab coat" },
        { t: 114, label: "An uncertain case" },
        { t: 132, label: "Trench coat" },
        { t: 144, label: "Inference logs" },
      ],
    },
    featured: true,
    seoDescription:
      "Vogue AI is a fashion image classifier by Fatima Muhammad Hanif: a ResNet50 deep-learning model served with FastAPI and a React front end showing top-3 predictions.",
  },
  {
    slug: "greencart",
    title: "GreenCart",
    category: "Full-Stack MERN",
    group: "full-stack",
    tagline: "A complete MERN grocery store — storefront, cart and checkout, plus a seller dashboard.",
    summary:
      "Grocery e-commerce on MongoDB, Express, React and Node.js. Shoppers browse categories, search and check out with cash on delivery or online payment through Stripe; sellers manage products, stock and orders from their own dashboard.",
    problem:
      "A small grocery seller needs more than a product grid: real carts, addresses, payments and a back office to keep stock accurate — without paying for a heavyweight platform.",
    built: [
      "Storefront with seven categories, best sellers, product search and ratings.",
      "Cart with quantity controls, saved delivery address and an order summary with tax and shipping.",
      "Checkout with cash on delivery or online payment via Stripe.",
      "Seller dashboard: add products with up to four images and offer prices, toggle stock per product, and review orders.",
      "JWT-based authentication for customers and the seller.",
    ],
    pipeline: [
      { label: "React storefront", detail: "Tailwind CSS", layer: "app", t: 4 },
      { label: "Express API", detail: "JWT auth", layer: "app" },
      { label: "MongoDB", detail: "products · orders", layer: "data" },
      { label: "Stripe", detail: "online payment", layer: "app", t: 20 },
      { label: "Seller dashboard", detail: "inventory · orders", layer: "app", t: 32 },
    ],
    decisions: [
      {
        title: "Two payment paths",
        body: "Cash on delivery is still common for groceries, so it sits alongside Stripe instead of being replaced by it.",
      },
      {
        title: "Stock as a toggle",
        body: "Sellers flip a product in or out of stock from the product list instead of editing it, which keeps the storefront accurate with one click.",
      },
      {
        title: "Separate seller space",
        body: "The seller dashboard has its own routes and auth, so store management never leaks into the customer experience.",
      },
    ],
    highlight: "Customer storefront + seller back office + Stripe, all on MERN.",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Stripe", "JWT", "Tailwind CSS"],
    repo: "https://github.com/Fatima-Haneef/Mern_Stack-Project",
    image: {
      src: "/images/projects/greencart.webp",
      alt: "GreenCart grocery storefront with the headline 'Freshness You Can Trust, Savings You will Love!'",
      width: 1600,
      height: 710,
    },
    video: {
      src: "/videos/greencart.mp4",
      aspectRatio: 1918 / 850,
      preview: "/videos/previews/greencart.mp4",
      isoDuration: "PT1M14S",
      keyMoment: { t: 56, label: "A seller adds a product and it goes live" },
      duration: "1:14",
      uploadDate: "2026-10-15",
      chapters: [
        { t: 0, label: "Storefront" },
        { t: 4, label: "Categories & best sellers" },
        { t: 12, label: "Search & add to cart" },
        { t: 20, label: "Cart, address & payment" },
        { t: 24, label: "My orders" },
        { t: 32, label: "Seller: stock toggles" },
        { t: 36, label: "Seller: add a product" },
        { t: 56, label: "New product live in the store" },
        { t: 60, label: "Checkout with cash on delivery" },
      ],
    },
    featured: true,
    seoDescription:
      "GreenCart is a MERN stack grocery e-commerce app by Fatima Muhammad Hanif with React, Node.js, Express, MongoDB, Stripe payments and a seller dashboard.",
  },
  {
    slug: "tracalo-ai",
    title: "Tracalo AI",
    category: "AI Automation",
    group: "ai-agents",
    tagline: "Snap a meal, get its nutrition — an n8n workflow and Gemini vision behind a Next.js app.",
    summary:
      "An AI meal analyser. The app sends one or more food photos into an n8n workflow, where an AI Agent node on Google Gemini identifies each dish and estimates its calories and macronutrients. A structured output parser returns clean data, which the app turns into per-dish results, meal totals and charts.",
    problem:
      "Logging meals by hand is the reason most people quit calorie tracking. A photo should be enough.",
    built: [
      "Upload several meal photos at once (JPG, PNG or HEIC); each one gets its own analysis with the dish named and its calories.",
      "An n8n workflow — webhook → AI Agent on a Google Gemini chat model → structured output parser — that returns predictable nutrition data.",
      "Meal totals for calories, protein, carbs and fat, with a macro breakdown and nutrient-density charts.",
      "A daily dashboard against your calorie goal with an AI insight, plus meal history, favourites and health insights over time.",
      "A profile with nutrition goals (daily calories, protein, carbs, fat) that the AI uses in its daily analysis.",
      "Sign-in, protected pages, and light and dark mode.",
    ],
    pipeline: [
      { label: "Meal photos", detail: "multi-photo upload", layer: "app", t: 12 },
      { label: "n8n workflow", detail: "webhook trigger", layer: "automation", t: 84 },
      { label: "Gemini AI Agent", detail: "image understanding", layer: "ai", t: 16 },
      { label: "Nutrition JSON", detail: "structured output parser", layer: "data", t: 24 },
      { label: "Totals + charts", detail: "Chart.js · dashboard", layer: "app", t: 32 },
    ],
    decisions: [
      {
        title: "Automation layer for the AI step",
        body: "Putting the model call in n8n keeps prompts and post-processing editable without redeploying the web app.",
      },
      {
        title: "Structured output",
        body: "A structured output parser makes the workflow return predictable JSON, so the app can total and chart it instead of parsing free text.",
      },
      {
        title: "Goals shape the analysis",
        body: "Daily calorie and macro goals live in the profile and are passed to the AI, so the dashboard shows progress against your targets, not just raw numbers.",
      },
    ],
    highlight: "Three meal photos in — calories and macros for each dish out.",
    stack: ["Next.js", "n8n", "Google Gemini", "Tailwind CSS", "Chart.js"],
    repo: "https://github.com/Fatima-Haneef/TracaloAI-FullStack-N8N-and-Nextjs-Project",
    image: {
      src: "/images/projects/tracalo-ai.webp",
      alt: "Tracalo AI meal history: scanned dishes with calories, protein, carbs and fat for each",
      width: 1600,
      height: 756,
    },
    video: {
      src: "/videos/tracalo-ai.mp4",
      aspectRatio: 2288 / 1080,
      preview: "/videos/previews/tracalo-ai.mp4",
      isoDuration: "PT1M35S",
      duration: "1:35",
      uploadDate: "2026-11-28",
      keyMoment: { t: 24, label: "Three meal photos → calories for each dish" },
      chapters: [
        { t: 0, label: "Landing page" },
        { t: 4, label: "How it works" },
        { t: 8, label: "Sign in" },
        { t: 12, label: "Upload several meal photos" },
        { t: 16, label: "Gemini analyses each photo" },
        { t: 24, label: "Calories per dish" },
        { t: 32, label: "Macro breakdown & nutrient density" },
        { t: 36, label: "Meal totals" },
        { t: 40, label: "Favourites" },
        { t: 44, label: "Health insights" },
        { t: 48, label: "Profile & nutrition goals" },
        { t: 56, label: "A new scan in dark mode" },
        { t: 68, label: "Daily dashboard vs goal" },
        { t: 72, label: "Meal history" },
        { t: 84, label: "The n8n workflow: webhook → AI Agent → Gemini" },
        { t: 88, label: "Front-end code" },
      ],
    },
    featured: true,
    seoDescription:
      "Tracalo AI is an AI calorie tracker by Fatima Muhammad Hanif built with Next.js, an n8n automation workflow and Google Gemini image understanding.",
  },
  {
    slug: "fitclub",
    title: "FitClub",
    category: "Frontend",
    group: "full-stack",
    tagline: "A bold, motion-rich fitness landing site built in React.",
    summary:
      "A responsive front-end fitness website with programmes, plans and nutrition tips, animated with Framer Motion and routed with React Router.",
    problem:
      "Fitness brands live on energy and first impressions; the site had to feel fast and alive on every screen size.",
    built: [
      "Hero, programmes, reasons-to-join, plans and testimonials sections.",
      "Scroll and entrance animations with Framer Motion.",
      "Responsive layouts with Tailwind CSS and client-side routing with React Router.",
      "Deployed on Netlify.",
    ],
    pipeline: [
      { label: "React", detail: "components", layer: "app" },
      { label: "React Router", detail: "pages", layer: "app" },
      { label: "Framer Motion", detail: "animation", layer: "app" },
      { label: "Netlify", detail: "deploy", layer: "app" },
    ],
    decisions: [
      {
        title: "Motion with restraint",
        body: "Animations are used for entrances and emphasis, not on every element, to keep the page responsive.",
      },
    ],
    highlight: "High-energy UI with Framer Motion.",
    stack: ["React", "Framer Motion", "Tailwind CSS", "React Router", "Netlify"],
    repo: "https://github.com/Fatima-Haneef/FitClub-Website",
    image: {
      src: "/images/projects/fitclub.webp",
      alt: "FitClub landing page: 'Shape your ideal body' with an athlete on an orange panel",
      width: 1600,
      height: 696,
    },
    featured: false,
    seoDescription:
      "FitClub is a responsive React fitness website by Fatima Muhammad Hanif with Framer Motion animations, Tailwind CSS and React Router.",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export type CategorySlug = "ai-agents" | "ai-machine-learning" | "full-stack";

/**
 * The three areas on Home. Each one opens /work/[slug], which lists its projects as video cards.
 * Three, not four, so no page is left with a single project: Tracalo AI's n8n flow runs an AI Agent node,
 * so it sits with the agents.
 */
export type ProjectCategory = {
  slug: CategorySlug;
  title: string;
  /** One line on the Home card. */
  short: string;
  /** The intro on the category page. */
  lead: string;
  seoTitle: string;
  seoDescription: string;
  /** Service pages for "Need something like this?". */
  services: string[];
  /** The project whose poster and hover preview front the category card. */
  cover: string;
};

export const categories: ProjectCategory[] = [
  {
    slug: "ai-agents",
    title: "AI agents & automation",
    short:
      "Multi-agent apps on Google ADK, LangGraph, Deep Agents and AutoGen — plus an n8n workflow with Gemini inside.",
    lead: "Builds where the AI does more than answer: specialist agents hand work to each other, call tools, cite their sources and run real tests — and a person makes the final call where it matters.",
    seoTitle: "AI agent projects — multi-agent systems & automation",
    seoDescription:
      "AI agent projects by Fatima Muhammad Hanif with walkthrough videos: multi-agent systems on Google ADK, LangGraph, LangChain Deep Agents and AutoGen, and an n8n + Gemini automation.",
    services: ["ai-agent-development", "ai-automation"],
    cover: "smart-farm-advisor",
  },
  {
    slug: "ai-machine-learning",
    title: "AI & machine learning",
    short: "A medical RAG chatbot, an ML platform with 12 training workflows, and a fashion image classifier.",
    lead: "Builds where the model is the product: a medical chatbot grounded in its documents, a platform that trains and compares ML models from a CSV, and a computer-vision classifier that shows its confidence.",
    seoTitle: "AI & machine learning projects — RAG, ML and computer vision",
    seoDescription:
      "AI and machine-learning projects by Fatima Muhammad Hanif with walkthrough videos: a LangChain + Pinecone RAG chatbot, a scikit-learn and LightGBM training platform, and a ResNet50 image classifier.",
    services: ["ai-chatbot-development", "machine-learning", "deep-learning"],
    cover: "medibot",
  },
  {
    slug: "full-stack",
    title: "Full-stack web apps",
    short: "A MERN grocery store with Stripe checkout and a seller dashboard, and a motion-rich React fitness site.",
    lead: "The product layer: a MERN grocery store with Stripe payments and its own seller back office, and a responsive React site built around motion.",
    seoTitle: "Full-stack web app projects — MERN, React & Stripe",
    seoDescription:
      "Full-stack web projects by Fatima Muhammad Hanif: a MERN grocery store with Stripe payments and a seller dashboard, and a React fitness website with Framer Motion.",
    services: ["web-development"],
    cover: "greencart",
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const projectsIn = (slug: CategorySlug) => projects.filter((p) => p.group === slug);

/** The chapter shown at a pipeline stage's timestamp. */
export const chapterAt = (project: Project, t: number) => project.video?.chapters.find((c) => c.t === t);

/** Chapters that show a pipeline stage, in pipeline order — the extra moments on a lead card. */
export const stageMoments = (project: Project): Chapter[] =>
  project.pipeline.flatMap((s) => {
    const chapter = s.t === undefined ? undefined : chapterAt(project, s.t);
    return chapter ? [chapter] : [];
  });

export const formatTimestamp = (t: number) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
