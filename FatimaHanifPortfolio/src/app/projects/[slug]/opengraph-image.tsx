import { ImageResponse } from "next/og";
import { getProject } from "@/content/projects";
import { OgFrame, ogSize } from "@/lib/og";

export const alt = "Project case study by Fatima Muhammad Hanif";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return new ImageResponse(
    (
      <OgFrame
        kicker={project ? `Case study · ${project.category}` : "Case study"}
        title={project?.title ?? "Project"}
        subtitle={project?.tagline ?? ""}
        chips={project?.stack.slice(0, 5) ?? []}
      />
    ),
    size,
  );
}
