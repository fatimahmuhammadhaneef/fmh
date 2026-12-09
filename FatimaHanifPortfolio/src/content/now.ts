/**
 * Feeds /now and the "Right now" card on About.
 * TODO(fatima): refresh monthly and bump `updated`. Add a "Learning" item once you've said what you're learning.
 */
export const now = {
  updated: "2026-11-28",
  items: [
    {
      label: "Building",
      value: "Multi-agent systems — most recently on Google ADK, LangGraph, LangChain Deep Agents and AutoGen.",
    },
    { label: "Writing", value: "Practical guides on AI agents and learning tech, published on Medium." },
    { label: "Studying", value: "BSCS student, specializing in AI." },
  ],
};

export const formatUpdated = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(iso),
  );
