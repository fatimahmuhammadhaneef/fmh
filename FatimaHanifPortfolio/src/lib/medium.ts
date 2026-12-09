import { fallbackPosts } from "@/content/posts";

export type Post = {
  title: string;
  url: string;
  date: string;
  tags: string[];
  excerpt?: string;
};

const FEED_URL = "https://fatimamuhammadhanif.medium.com/feed";

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&#8217;/g, "’")
    .replace(/&#8230;/g, "…")
    .trim();

const readTag = (xml: string, tag: string) => {
  const match = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return match ? decode(match[1]) : "";
};

const toExcerpt = (html: string) => {
  const text = html
    .replace(/<figure[\s\S]*?<\/figure>/g, " ")
    .replace(/<h[1-6][\s\S]*?<\/h[1-6]>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > 180 ? `${text.slice(0, 177).trimEnd()}…` : text || undefined;
};

function parseItem(item: string): Post | null {
  const title = readTag(item, "title");
  const link = readTag(item, "link").split("?")[0];
  const pubDate = readTag(item, "pubDate");
  if (!title || !link) return null;
  const tags = [...item.matchAll(/<category>([\s\S]*?)<\/category>/g)].map((m) => decode(m[1]));
  return {
    title,
    url: link,
    date: pubDate ? new Date(pubDate).toISOString() : "",
    tags,
    excerpt: toExcerpt(readTag(item, "content:encoded")),
  };
}

/** Medium posts from RSS, refreshed daily. Falls back to a static list if the feed is unreachable. */
export async function getPosts(limit?: number): Promise<Post[]> {
  let posts = fallbackPosts;
  try {
    const res = await fetch(FEED_URL, { next: { revalidate: 60 * 60 * 24 } });
    if (res.ok) {
      const xml = await res.text();
      const parsed = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
        .map((m) => parseItem(m[1]))
        .filter((p): p is Post => p !== null);
      if (parsed.length) posts = parsed;
    }
  } catch {
    // Network unavailable during build — keep the fallback list.
  }
  return limit ? posts.slice(0, limit) : posts;
}

export const formatDate = (iso: string) =>
  iso
    ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(
        new Date(iso),
      )
    : "";
