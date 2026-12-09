import { ImageResponse } from "next/og";
import { OgFrame, ogSize } from "@/lib/og";

export const alt = "Fatima Muhammad Hanif — MERN Stack Developer & Agentic AI Engineer";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <OgFrame
        kicker="Portfolio"
        title="Fatima Muhammad Hanif"
        subtitle="I build the app — and the agent inside it. RAG chatbots, LangGraph agents, ML models and MERN products."
        chips={["LangGraph", "RAG", "MERN", "Next.js", "n8n"]}
      />
    ),
    size,
  );
}
