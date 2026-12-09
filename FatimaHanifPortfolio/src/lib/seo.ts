import type { Metadata } from "next";
import { profile, socials } from "@/content/profile";
import type { Capability } from "@/content/capabilities";
import type { Project } from "@/content/projects";
import { absoluteUrl, media, siteUrl } from "@/lib/site";

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

/** Per-page metadata with canonical + Open Graph + Twitter, sharing one shape everywhere. */
export function pageMetadata({
  title,
  description,
  path,
  images,
}: {
  title: string;
  description: string;
  path: string;
  images?: string[];
}): Metadata {
  // Pages without their own opengraph-image file reuse the root one explicitly,
  // so overriding `openGraph` never drops the preview image.
  const ogImages = images ?? ["/opengraph-image"];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      siteName: profile.name,
      images: ogImages,
    },
    twitter: { card: "summary_large_image", title, description, images: ogImages },
  };
}

export function personJsonLd() {
  return {
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    alternateName: profile.alternateNames,
    url: siteUrl,
    email: `mailto:${profile.email}`,
    jobTitle: profile.roles,
    description: profile.description,
    knowsAbout: profile.knowsAbout,
    nationality: { "@type": "Country", name: profile.country },
    address: { "@type": "PostalAddress", addressCountry: "PK" },
    alumniOf: { "@type": "EducationalOrganization", name: "NexSkill" },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: "Web Development with AI — Micro Degree Program",
      credentialCategory: "Diploma",
      recognizedBy: { "@type": "Organization", name: "NexSkill" },
    },
    sameAs: socials.filter((s) => s.key !== "email").map((s) => s.href),
  };
}

export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personJsonLd(),
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: profile.name,
        alternateName: profile.alternateNames,
        description: profile.description,
        publisher: { "@id": personId },
        inLanguage: "en",
      },
    ],
  };
}

export function profilePageJsonLd(path = "/about") {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl(path),
    mainEntity: { "@id": personId },
    isPartOf: { "@id": websiteId },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function projectJsonLd(project: Project) {
  const url = absoluteUrl(`/projects/${project.slug}`);
  const graph: Record<string, unknown>[] = [
    {
      "@type": "CreativeWork",
      "@id": `${url}#work`,
      name: project.title,
      headline: `${project.title} — ${project.tagline}`,
      description: project.seoDescription,
      url,
      image: absoluteUrl(project.image.src),
      creator: { "@id": personId },
      author: { "@id": personId },
      keywords: project.stack.join(", "),
      genre: project.category,
      sameAs: project.repo,
      ...(project.video ? { video: { "@id": `${url}#video` } } : {}),
    },
  ];

  if (project.video) {
    graph.push({
      "@type": "VideoObject",
      "@id": `${url}#video`,
      name: `${project.title} walkthrough — ${profile.name}`,
      description: project.seoDescription,
      thumbnailUrl: [absoluteUrl(project.image.src)],
      uploadDate: project.video.uploadDate,
      duration: project.video.isoDuration,
      contentUrl: absoluteUrl(media(project.video.src)),
      embedUrl: url,
      creator: { "@id": personId },
      hasPart: project.video.chapters.map((c, i, all) => ({
        "@type": "Clip",
        name: c.label,
        startOffset: c.t,
        ...(all[i + 1] ? { endOffset: all[i + 1].t } : {}),
        url: `${url}?t=${c.t}`,
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function serviceJsonLd(capability: Capability) {
  const url = absoluteUrl(`/services/${capability.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: capability.title,
        serviceType: capability.title,
        description: capability.seoDescription,
        url,
        provider: { "@id": personId },
        areaServed: "Worldwide",
      },
      {
        "@type": "FAQPage",
        mainEntity: capability.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
