// Falls back to the URL Netlify provides (the production URL of the site) when NEXT_PUBLIC_SITE_URL is unset.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "https://fatimahanif.dev").replace(/\/$/, "");

const mediaBase = (process.env.NEXT_PUBLIC_MEDIA_BASE_URL ?? "").replace(/\/$/, "");

/** Prefixes heavy media (videos) with an optional CDN/bucket base URL. */
export const media = (path: string) => `${mediaBase}${path}`;

export const absoluteUrl = (path: string) => new URL(path, `${siteUrl}/`).toString();

export const nav = [
  { href: "/projects", label: "Work" },
  { href: "/systems", label: "Systems" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/writing", label: "Writing" },
];

export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");
