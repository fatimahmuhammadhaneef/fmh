/**
 * The six capabilities — skill lists copied exactly from Fatima's own breakdown.
 * Each capability doubles as a service landing page at /services/[slug].
 */

export type SkillGroup = { label: string; items: string[] };

export type Capability = {
  slug: string;
  title: string;
  short: string;
  focus: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  groups: SkillGroup[];
  deliverables: string[];
  process: { title: string; body: string }[];
  relatedProjects: string[];
  faqs: { q: string; a: string }[];
};

export const capabilities: Capability[] = [
  {
    slug: "ai-agent-development",
    title: "AI Agent Development",
    short: "Tool-using, stateful agents and multi-agent systems built on LangGraph.",
    focus:
      "Tool-using AI agents, stateful workflows, memory, external integrations, and multi-agent systems.",
    seoTitle: "AI Agent Developer — LangGraph, CrewAI & MCP",
    seoDescription:
      "Hire Fatima Muhammad Hanif to build AI agents with LangGraph and LangChain: tool use, memory, MCP integrations, multi-agent systems, LangSmith evaluation and FastAPI deployment.",
    intro:
      "An agent is only useful if it can act, remember and be trusted. I design the graph first — states, tools, hand-offs and the definition of done — then build it with LangGraph, give it memory and integrations, and trace every run so you can see why it did what it did.",
    groups: [
      { label: "Primary frameworks", items: ["LangGraph", "LangChain"] },
      {
        label: "Additional agent frameworks",
        items: ["Google Agent Development Kit (ADK)", "CrewAI", "AutoGen", "LlamaIndex Workflows", "PydanticAI"],
      },
      { label: "Protocols", items: ["MCP (Model Context Protocol)", "Agent2Agent (A2A) Protocol"] },
      {
        label: "Memory, state & storage",
        items: ["LangGraph Checkpointers", "LangMem", "Pinecone", "PostgreSQL", "MongoDB"],
      },
      { label: "Evaluation & observability", items: ["LangSmith", "Langfuse"] },
      { label: "Backend & deployment", items: ["FastAPI", "Flask", "AWS"] },
    ],
    deliverables: [
      "Agent graph design: states, nodes, tools and human-in-the-loop checkpoints",
      "Tool and API integrations, including MCP servers and A2A hand-offs",
      "Short- and long-term memory with checkpointers, LangMem or a vector store",
      "Tracing and evaluation set-up in LangSmith or Langfuse",
      "A FastAPI service ready to plug into your web app",
    ],
    process: [
      { title: "Map the job", body: "We define the task, the tools the agent may call, and what a correct result looks like." },
      { title: "Build the graph", body: "LangGraph nodes and edges with typed state, retries and clear stopping conditions." },
      { title: "Measure it", body: "Traces and test cases in LangSmith or Langfuse, so changes are judged by evidence." },
      { title: "Ship it", body: "Deployed behind a FastAPI endpoint and wired into your product's UI." },
    ],
    relatedProjects: ["smart-farm-advisor", "reconciliation-review", "literature-mapper", "codeloop"],
    faqs: [
      {
        q: "Which framework do you use for agents?",
        a: "LangGraph is my default because it makes state, branching and memory explicit — Reconciliation Review runs on it, and Literature Mapper uses LangChain Deep Agents on top of it. I pick others when they fit: Smart Farm Advisor is built on Google ADK, CodeLoop on AutoGen. I also work with CrewAI, LlamaIndex Workflows and PydanticAI.",
      },
      {
        q: "Can the agent connect to our existing tools?",
        a: "Yes. Agents call your APIs as tools, and I can expose or consume integrations through the Model Context Protocol (MCP) or the Agent2Agent (A2A) protocol.",
      },
      {
        q: "How do we know the agent is doing the right thing?",
        a: "Every run is traced, and I set up evaluation in LangSmith or Langfuse with test cases drawn from your real tasks.",
      },
    ],
  },
  {
    slug: "web-development",
    title: "Full-Stack Web Development",
    short: "MERN and Next.js products — front end, API, database, auth and payments.",
    focus: "Production-ready MERN and Next.js applications with auth, payments and clean APIs.",
    seoTitle: "MERN Stack & Next.js Developer",
    seoDescription:
      "Full-stack MERN and Next.js development by Fatima Muhammad Hanif: React front ends, Node.js/Express and FastAPI back ends, MongoDB, PostgreSQL, Firebase, Stripe payments and auth.",
    intro:
      "Most AI features fail because the product around them is shaky. I build the whole thing — React or Next.js front end, Node.js or Python API, database, auth and payments — so the smart parts have something solid to live in.",
    groups: [
      { label: "Languages", items: ["HTML5", "CSS3", "JavaScript", "TypeScript"] },
      { label: "Frameworks & libraries", items: ["React.js", "Next.js"] },
      { label: "Styling & UI", items: ["Tailwind CSS", "Bootstrap", "Chakra UI", "Material UI (MUI)", "shadcn/ui"] },
      { label: "Backend — JavaScript / TypeScript", items: ["Node.js", "Express.js", "NestJS"] },
      { label: "Backend — Python", items: ["FastAPI", "Django", "Flask"] },
      { label: "Databases & storage", items: ["MongoDB", "Firebase Firestore", "Redis", "PostgreSQL"] },
      { label: "Backend-as-a-Service", items: ["Firebase", "Supabase"] },
      { label: "Auth", items: ["Firebase Authentication", "Auth.js", "Clerk", "Auth0"] },
      { label: "State management", items: ["Redux Toolkit", "Zustand"] },
      { label: "Payments", items: ["Stripe"] },
      { label: "Deployment & cloud", items: ["Vercel", "Netlify", "Railway", "AWS"] },
      { label: "Version control", items: ["Git", "GitHub"] },
    ],
    deliverables: [
      "Responsive React or Next.js front end",
      "REST API in Express, NestJS or FastAPI",
      "Database design in MongoDB, PostgreSQL or Firestore",
      "Authentication, roles and Stripe payments",
      "Deployment on Vercel, Netlify, Railway or AWS",
    ],
    process: [
      { title: "Scope", body: "User flows and data model first, so the build has no surprises." },
      { title: "Build", body: "Front end and API in parallel, with auth and payments wired in early." },
      { title: "Harden", body: "Validation, error states, loading states and responsive checks." },
      { title: "Launch", body: "Deployed, documented and handed over with a clean repo." },
    ],
    relatedProjects: ["greencart", "regiclass", "fitclub"],
    faqs: [
      {
        q: "MERN or Next.js?",
        a: "Next.js when SEO and server rendering matter (marketing sites, stores); a MERN SPA when it's an app behind a login. I'm comfortable with both and with Python back ends.",
      },
      {
        q: "Can you add payments and user accounts?",
        a: "Yes — Stripe for payments, and Firebase Authentication, Auth.js, Clerk or Auth0 for accounts, depending on your stack.",
      },
      {
        q: "Do you work on existing codebases?",
        a: "Yes. I can extend an existing React/Node.js or Python project, or add an AI feature to it.",
      },
    ],
  },
  {
    slug: "ai-chatbot-development",
    title: "AI Chatbot Development",
    short: "RAG chatbots that answer from your documents — and admit when they can't.",
    focus:
      "Custom RAG chatbots that retrieve relevant information from documents and provide context-aware answers, alongside platform-based chatbot development.",
    seoTitle: "RAG Chatbot Developer — LangChain, Pinecone & Dialogflow",
    seoDescription:
      "Custom RAG and document Q&A chatbots by Fatima Muhammad Hanif using LangChain, Hugging Face, Sentence Transformers, Pinecone and FastAPI, plus Dialogflow CX, Manychat and Zendesk AI bots.",
    intro:
      "A chatbot that sounds confident and is wrong is worse than no chatbot. I build retrieval-augmented bots that answer from your own documents, cite what they used, and say \"I don't know\" when the answer isn't there.",
    groups: [
      {
        label: "Custom AI chatbots",
        items: ["LangChain", "Hugging Face Transformers", "Sentence Transformers", "Pinecone", "FastAPI", "Flask"],
      },
      { label: "Chatbot platforms", items: ["Dialogflow CX", "Manychat", "Zendesk AI"] },
      { label: "Core capabilities", items: ["RAG-based chatbots", "Document question-answering (Q&A) chatbots"] },
    ],
    deliverables: [
      "Document ingestion: PDFs and docs split, embedded and indexed",
      "Vector search in Pinecone with tuned retrieval",
      "Guardrailed prompts: answer from context or decline",
      "Chat UI or integration into your site, WhatsApp/Instagram (Manychat) or help desk (Zendesk)",
      "A FastAPI or Flask API you own",
    ],
    process: [
      { title: "Collect", body: "Gather the documents and the questions real users ask." },
      { title: "Index", body: "Chunk, embed and store in a vector database, then test retrieval quality." },
      { title: "Guard", body: "Write the system prompt and refusal rules; test with out-of-scope questions." },
      { title: "Deploy", body: "Ship the API and chat UI, or connect it to the platform you already use." },
    ],
    relatedProjects: ["medibot", "smart-farm-advisor"],
    faqs: [
      {
        q: "What is a RAG chatbot?",
        a: "Retrieval-augmented generation: before answering, the bot searches your documents and gives the model only the relevant passages, so answers are grounded in your content instead of the model's memory.",
      },
      {
        q: "Which language model does it use?",
        a: "It depends on privacy, cost and quality needs. I've shipped with local models through Ollama and with hosted APIs such as Google Gemini; LangChain keeps the model swappable.",
      },
      {
        q: "Can you build on Dialogflow, Manychat or Zendesk instead?",
        a: "Yes. When a platform bot fits better than a custom one, I build on Dialogflow CX, Manychat or Zendesk AI.",
      },
    ],
  },
  {
    slug: "ai-automation",
    title: "AI Automation",
    short: "n8n, Zapier and Make workflows with AI steps that remove repetitive work.",
    focus: "AI-powered workflows, business process automation, and integrations between applications.",
    seoTitle: "AI Automation Expert — n8n, Zapier & Make",
    seoDescription:
      "AI-powered business automation by Fatima Muhammad Hanif with n8n, Zapier and Make: workflow design, app integrations and LLM steps that classify, summarise and route work.",
    intro:
      "The best automation is the one nobody notices. I map the repetitive part of a process, connect the apps involved with n8n, Zapier or Make, and add AI steps only where judgement is needed — classify, extract, summarise, route.",
    groups: [{ label: "Workflow automation platforms", items: ["n8n", "Zapier", "Make"] }],
    deliverables: [
      "Process map of what to automate (and what not to)",
      "Workflows in n8n, Zapier or Make with error handling",
      "AI steps: extraction, classification, summarisation, image understanding",
      "Integrations between your apps via webhooks and APIs",
      "Hand-over notes so your team can edit the workflow",
    ],
    process: [
      { title: "Observe", body: "Walk through the manual process and find the repeatable steps." },
      { title: "Design", body: "Sketch triggers, branches, AI steps and failure paths." },
      { title: "Build", body: "Implement in n8n, Zapier or Make and test with real data." },
      { title: "Hand over", body: "Monitor the first runs and document how to change it." },
    ],
    relatedProjects: ["tracalo-ai"],
    faqs: [
      {
        q: "n8n, Zapier or Make — which should we use?",
        a: "n8n when you want self-hosting, code steps or heavier AI logic; Zapier for the widest app catalogue; Make for visual, branching scenarios at lower cost.",
      },
      {
        q: "Can automations include AI?",
        a: "Yes — for example Tracalo AI uses an n8n workflow with Google Gemini to analyse meal photos and return nutrition data to a Next.js app.",
      },
      {
        q: "Will my team be able to maintain it?",
        a: "Yes. Workflows stay in your account with notes on every step, so non-developers can adjust them.",
      },
    ],
  },
  {
    slug: "machine-learning",
    title: "Machine Learning",
    short: "Regression, classification and clustering — evaluated honestly and visualised clearly.",
    focus:
      "ML model development, regression, classification, clustering and other unsupervised-learning tasks, model evaluation, and data visualization.",
    seoTitle: "Machine Learning Engineer — scikit-learn, XGBoost & LightGBM",
    seoDescription:
      "Machine-learning development by Fatima Muhammad Hanif in Python: regression, classification and clustering with scikit-learn, XGBoost, LightGBM and CatBoost, with clear evaluation and visualisation.",
    intro:
      "A model is only as good as its evaluation. I clean the data, pick the right family of models, compare them with cross-validation, and present results in charts a non-ML stakeholder can read.",
    groups: [
      { label: "Language", items: ["Python"] },
      { label: "ML approaches", items: ["Supervised learning", "Unsupervised learning"] },
      { label: "Data processing", items: ["NumPy", "pandas", "SciPy"] },
      {
        label: "ML libraries",
        items: ["scikit-learn", "XGBoost", "LightGBM", "CatBoost", "statsmodels", "imbalanced-learn"],
      },
      { label: "Data visualization", items: ["Matplotlib", "Seaborn", "Plotly"] },
    ],
    deliverables: [
      "Data cleaning and exploratory analysis",
      "Model selection and tuning with cross-validation",
      "Evaluation reports: confusion matrices, ROC-AUC, R², error analysis",
      "Handling imbalanced data",
      "Model served behind an API or a dashboard",
    ],
    process: [
      { title: "Explore", body: "Understand the data, the target and what 'good' means for the business." },
      { title: "Baseline", body: "A simple model first, so every improvement is measurable." },
      { title: "Compare", body: "Tuned candidates compared with cross-validation, not a single lucky split." },
      { title: "Explain & serve", body: "Charts and metrics people can read, and an API to use the model." },
    ],
    relatedProjects: ["regiclass"],
    faqs: [
      {
        q: "What kinds of problems do you take on?",
        a: "Regression (predicting numbers), classification (binary, multi-class, multi-label, imbalanced, ordinal) and clustering or other unsupervised tasks.",
      },
      {
        q: "How do you evaluate models?",
        a: "With cross-validation and the metric that fits the problem — accuracy, precision, recall, F1, ROC-AUC for classification; R² and error metrics for regression.",
      },
      {
        q: "Can non-technical people use the model?",
        a: "Yes. RegiClass is an example: upload a CSV, train, and read the metrics and charts in a web dashboard.",
      },
    ],
  },
  {
    slug: "deep-learning",
    title: "Deep Learning",
    short: "CNNs, RNNs/LSTMs and transformers for vision and language tasks.",
    focus:
      "Neural network architectures, NLP, transformer-based models, and deep-learning model development.",
    seoTitle: "Deep Learning Engineer — PyTorch, TensorFlow & Transformers",
    seoDescription:
      "Deep-learning development by Fatima Muhammad Hanif with PyTorch, TensorFlow and Keras: CNNs for computer vision, RNNs/LSTMs, Hugging Face transformers, spaCy NLP and vLLM serving.",
    intro:
      "From image classifiers to transformer-based NLP, I build and fine-tune neural networks with PyTorch, TensorFlow and Hugging Face, and serve them behind APIs that a front end can actually use.",
    groups: [
      { label: "Frameworks", items: ["PyTorch", "TensorFlow", "Keras"] },
      {
        label: "Architectures",
        items: [
          "Convolutional Neural Networks (CNNs)",
          "Recurrent Neural Networks (RNNs)",
          "Long Short-Term Memory Networks (LSTMs)",
        ],
      },
      {
        label: "Training & development",
        items: [
          "PyTorch Lightning",
          "Hugging Face Transformers",
          "Hugging Face Accelerate",
          "Hugging Face Datasets",
        ],
      },
      {
        label: "NLP & language-model tooling",
        items: ["spaCy", "Sentence Transformers", "Hugging Face Tokenizers", "vLLM"],
      },
    ],
    deliverables: [
      "Image classification with CNNs and transfer learning",
      "Sequence models (RNN/LSTM) and transformer fine-tuning",
      "NLP pipelines with spaCy and Hugging Face",
      "Efficient inference with vLLM or an optimised API",
      "A web front end to try the model",
    ],
    process: [
      { title: "Data", body: "Collect, label and split the dataset; check for leakage and imbalance." },
      { title: "Model", body: "Start from a pretrained backbone where possible; fine-tune for the task." },
      { title: "Evaluate", body: "Per-class metrics and failure cases, not just one accuracy number." },
      { title: "Serve", body: "FastAPI inference endpoint and a UI that shows confidence honestly." },
    ],
    relatedProjects: ["vogue-ai"],
    faqs: [
      {
        q: "PyTorch or TensorFlow?",
        a: "Both. PyTorch (often with Lightning) for research-style iteration and transformers; TensorFlow/Keras when a project already uses it — Vogue AI runs a Keras ResNet50.",
      },
      {
        q: "Do you train models from scratch?",
        a: "When it makes sense, but usually transfer learning from a pretrained model is faster, cheaper and more accurate.",
      },
      {
        q: "Can you serve a language model ourselves?",
        a: "Yes — with vLLM or Ollama for self-hosted models, behind a FastAPI service.",
      },
    ],
  },
];

export const getCapability = (slug: string) => capabilities.find((c) => c.slug === slug);

export const caseStudyLabel = (c: Capability) =>
  `${c.relatedProjects.length} case ${c.relatedProjects.length === 1 ? "study" : "studies"}`;

export const toolCount = new Set(capabilities.flatMap((c) => c.groups.flatMap((g) => g.items))).size;
