import type { Metadata } from "next";
import Link from "next/link";
import { ArrowCircle, Badge, CardTopBar, cardBase, cardHover } from "@/components/card";
import { PostCards } from "@/components/post-list";
import { JsonLd, SectionHeading } from "@/components/ui";
import { formatUpdated, now } from "@/content/now";
import { getPosts } from "@/lib/medium";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = pageMetadata({
  title: "Now — what I'm focused on",
  description:
    "What Fatima Muhammad Hanif is building, writing and preparing for right now, with the date it was last updated.",
  path: "/now",
});

const routes = [
  { href: "/hire", label: "Hiring?", meta: "Proof, credentials and résumé in one place" },
  { href: "/systems", label: "Systems", meta: "How each build works, stage by stage" },
  { href: "/about", label: "About", meta: "The longer story" },
];

export default async function NowPage() {
  const posts = await getPosts(1);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Now", path: "/now" },
        ])}
      />

      <section className="py-16 md:py-24">
        <div className="container-page">
          <SectionHeading
            as="h1"
            eyebrow={`Updated ${formatUpdated(now.updated)}`}
            title="Now"
            lead="What has my attention this month. When it changes, this page does."
          />
          <ul className="grid gap-5 md:grid-cols-3">
            {now.items.map((item) => (
              <li key={item.label} className={cn(cardBase, "group p-6 pt-8")}>
                <CardTopBar />
                <span>
                  <Badge>{item.label}</Badge>
                </span>
                <p className="mt-4 font-display text-2xl leading-snug">{item.value}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-ink/10 py-16 md:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-3xl md:text-4xl">Latest writing</h2>
            <div className="mt-8">
              <PostCards posts={posts} />
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl">Where to next</h2>
            <ul className="mt-8 space-y-3">
              {routes.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className={cn(cardBase, cardHover, "flex-row items-center gap-4 p-4 pl-5")}>
                    <span className="min-w-0">
                      <span className="block font-medium">{r.label}</span>
                      <span className="block text-sm text-ink/70">{r.meta}</span>
                    </span>
                    <ArrowCircle className="ml-auto" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
