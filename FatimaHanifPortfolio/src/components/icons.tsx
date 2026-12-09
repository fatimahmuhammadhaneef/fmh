import type { JSX, SVGProps } from "react";
import type { SocialKey } from "@/content/profile";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const Stroke = ({ size = 20, children, ...props }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);

const Fill = ({ size = 20, children, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    {children}
  </svg>
);

export const ArrowRight = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Stroke>
);

export const ArrowUpRight = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Stroke>
);

export const Play = (p: IconProps) => (
  <Fill {...p}>
    <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
  </Fill>
);

export const Menu = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Stroke>
);

export const Close = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Stroke>
);

export const Check = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m5 12 5 5L20 7" />
  </Stroke>
);

export const Printer = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M7 9V3h10v6M7 18H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <path d="M7 14h10v7H7z" />
  </Stroke>
);

export const Code = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
  </Stroke>
);

export const Mail = (p: IconProps) => (
  <Stroke {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7 8 6 8-6" />
  </Stroke>
);

const AgentGraph = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M6.6 15.9 11 8.1M13 8.1l4.4 7.8M8.4 18h7.2" />
    <circle cx="12" cy="6" r="2.2" />
    <circle cx="5.5" cy="18" r="2.2" />
    <circle cx="18.5" cy="18" r="2.2" />
  </Stroke>
);

const BrowserCode = (p: IconProps) => (
  <Stroke {...p}>
    <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
    <path d="M3 9h18M10 12.5 8 14.5l2 2M14 12.5l2 2-2 2" />
  </Stroke>
);

export const ChatDots = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M20 11.5a7.5 7.5 0 0 1-10.9 6.7L4.5 19.5l1.2-4.1A7.5 7.5 0 1 1 20 11.5Z" />
    <path d="M9 11.5h.01M12.5 11.5h.01M16 11.5h.01" strokeWidth={2.6} />
  </Stroke>
);

const Bolt = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" />
  </Stroke>
);

const TrendChart = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M4 4v16h16" />
    <path d="m7.5 15 3.5-4 3 2.5 5-6.5" />
    <circle cx="19" cy="7" r="1.2" />
  </Stroke>
);

const NeuralNet = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M6.5 8.6 10.4 6.4M6.5 9.2l3.9 2.3M6.5 14.8l3.9-2.3M6.5 15.4l3.9 2.2M13.6 6.6l3.9 4.6M13.6 12h3.8M13.6 17.4l3.9-4.6" />
    <circle cx="5" cy="9" r="1.7" />
    <circle cx="5" cy="15" r="1.7" />
    <circle cx="12" cy="5.8" r="1.7" />
    <circle cx="12" cy="12" r="1.7" />
    <circle cx="12" cy="18.2" r="1.7" />
    <circle cx="19" cy="12" r="1.7" />
  </Stroke>
);

const capabilityIcons: Record<string, (p: IconProps) => JSX.Element> = {
  "ai-agent-development": AgentGraph,
  "web-development": BrowserCode,
  "ai-chatbot-development": ChatDots,
  "ai-automation": Bolt,
  "machine-learning": TrendChart,
  "deep-learning": NeuralNet,
};

export function CapabilityIcon({ slug, ...props }: IconProps & { slug: string }) {
  const Icon = capabilityIcons[slug] ?? AgentGraph;
  return <Icon {...props} />;
}

const GitHub = (p: IconProps) => (
  <Fill {...p}>
    <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-1.97c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
  </Fill>
);

const LinkedIn = (p: IconProps) => (
  <Fill {...p}>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.25c0-1.25-.02-2.86-1.75-2.86-1.75 0-2.02 1.37-2.02 2.77V21h-4z" />
  </Fill>
);

const YouTube = (p: IconProps) => (
  <Fill {...p}>
    <path d="M23 7.2a3 3 0 0 0-2.1-2.12C19.04 4.6 12 4.6 12 4.6s-7.04 0-8.9.48A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12c0 1.62.17 3.24.5 4.8a3 3 0 0 0 2.1 2.12c1.86.48 8.9.48 8.9.48s7.04 0 8.9-.48A3 3 0 0 0 23 16.8c.33-1.56.5-3.18.5-4.8s-.17-3.24-.5-4.8ZM9.75 15.02V8.98L15.5 12l-5.75 3.02Z" />
  </Fill>
);

const Medium = (p: IconProps) => (
  <Fill {...p}>
    <ellipse cx="6.75" cy="12" rx="6.25" ry="6.5" />
    <ellipse cx="17" cy="12" rx="3.1" ry="6.1" />
    <ellipse cx="22.4" cy="12" rx="1.1" ry="5.4" />
  </Fill>
);

const Kaggle = (p: IconProps) => (
  <Fill {...p}>
    <path d="M6.5 2h3v10.2L16.6 5h3.9l-7.3 7.4L21 22h-3.8l-6.2-7.9-1.5 1.5V22h-3z" />
  </Fill>
);

const Instagram = (p: IconProps) => (
  <Stroke {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </Stroke>
);

const Facebook = (p: IconProps) => (
  <Fill {...p}>
    <path d="M13.5 22v-8.2h2.77l.42-3.2H13.5V8.56c0-.93.26-1.56 1.6-1.56h1.7V4.13A22.6 22.6 0 0 0 14.32 4c-2.46 0-4.15 1.5-4.15 4.26v2.35H7.4v3.2h2.77V22z" />
  </Fill>
);

const Briefcase = (p: IconProps) => (
  <Stroke {...p}>
    <rect x="3" y="7" width="18" height="13" rx="2.5" />
    <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18" />
  </Stroke>
);

export function SocialIcon({ name, ...props }: IconProps & { name: SocialKey }): JSX.Element {
  switch (name) {
    case "github":
      return <GitHub {...props} />;
    case "linkedin":
      return <LinkedIn {...props} />;
    case "youtube":
      return <YouTube {...props} />;
    case "medium":
      return <Medium {...props} />;
    case "kaggle":
      return <Kaggle {...props} />;
    case "instagram":
      return <Instagram {...props} />;
    case "facebook":
      return <Facebook {...props} />;
    case "upwork":
      return <Briefcase {...props} />;
    case "email":
      return <Mail {...props} />;
  }
}
