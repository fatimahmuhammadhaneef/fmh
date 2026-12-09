import type { MetadataRoute } from "next";
import { capabilities } from "@/content/capabilities";
import { categories, projects } from "@/content/projects";
import { ask } from "@/lib/ask/config";
import { absoluteUrl, media } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/projects", priority: 0.9, changeFrequency: "monthly" },
    { path: "/hire", priority: 0.85, changeFrequency: "monthly" },
    { path: "/systems", priority: 0.8, changeFrequency: "monthly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services", priority: 0.8, changeFrequency: "monthly" },
    { path: "/now", priority: 0.5, changeFrequency: "weekly" },
    { path: "/resume", priority: 0.7, changeFrequency: "monthly" },
    { path: "/writing", priority: 0.6, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.6, changeFrequency: "monthly" },
    ...(ask.enabled ? [{ path: "/ask", priority: 0.5, changeFrequency: "monthly" as const }] : []),
  ];

  return [
    ...staticRoutes.map(({ path, ...rest }) => ({ url: absoluteUrl(path), lastModified: now, ...rest })),
    ...projects.map((p) => ({
      url: absoluteUrl(`/projects/${p.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p.featured ? 0.85 : 0.6,
      images: [absoluteUrl(p.image.src)],
      ...(p.video
        ? {
            videos: [
              {
                title: `${p.title} walkthrough`,
                thumbnail_loc: absoluteUrl(p.image.src),
                description: p.seoDescription,
                content_loc: absoluteUrl(media(p.video.src)),
                publication_date: p.video.uploadDate,
              },
            ],
          }
        : {}),
    })),
    ...categories.map((c) => ({
      url: absoluteUrl(`/work/${c.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...capabilities.map((c) => ({
      url: absoluteUrl(`/services/${c.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
