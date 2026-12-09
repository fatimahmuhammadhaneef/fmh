import { CardCta, CardTopBar, cardBase, cardHover } from "@/components/card";
import { ArrowUpRight } from "@/components/icons";
import { type Post, formatDate } from "@/lib/medium";
import { cn } from "@/lib/site";

/** Compact cards for the latest posts (Home, /now). */
export function PostCards({ posts }: { posts: Post[] }) {
  return (
    // L6: 3-up only from lg — at md a third of the row is too narrow for the CTA pill. An odd last card spans the row.
    <ul className={cn("grid gap-5", posts.length > 1 && "sm:grid-cols-2 lg:grid-cols-3")}>
      {posts.map((post) => (
        <li key={post.url} className="flex sm:odd:last:col-span-2 lg:odd:last:col-span-1">
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(cardBase, cardHover, "p-6 pt-8")}
          >
            <CardTopBar />
            <time dateTime={post.date} className="font-mono text-[0.75rem] text-teal">
              {formatDate(post.date)}
            </time>
            <h3 className="mt-3 text-xl leading-snug">{post.title}</h3>
            {post.excerpt ? <p className="mt-3 line-clamp-3 text-[0.95rem] text-ink/70">{post.excerpt}</p> : null}
            <CardCta>Read on Medium</CardCta>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function PostList({ posts, showExcerpt = false }: { posts: Post[]; showExcerpt?: boolean }) {
  return (
    <ul className="divide-y divide-ink/10 border-y border-ink/10">
      {posts.map((post) => (
        <li key={post.url}>
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid gap-2 py-5 transition-colors hover:bg-ink/[0.03] sm:grid-cols-[8.5rem_1fr_auto] sm:items-baseline sm:gap-6 sm:px-2"
          >
            <time dateTime={post.date} className="font-mono text-[0.75rem] text-teal">
              {formatDate(post.date)}
            </time>
            <span>
              <span className="font-display text-xl leading-snug group-hover:underline group-hover:decoration-clay group-hover:decoration-2 group-hover:underline-offset-4">
                {post.title}
              </span>
              {showExcerpt && post.excerpt ? (
                <span className="mt-1.5 block text-[0.95rem] text-ink/65">{post.excerpt}</span>
              ) : null}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[0.72rem] text-ink/70">
              Medium <ArrowUpRight size={14} />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
