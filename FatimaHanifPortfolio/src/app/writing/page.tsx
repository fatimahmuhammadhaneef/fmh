import type { Metadata } from "next";
import { Badge, CardCta, CardHead, CardWave, IconTile, cardBase, cardHover } from "@/components/card";
import { ContactBand } from "@/components/contact-band";
import { SocialIcon } from "@/components/icons";
import { PostList } from "@/components/post-list";
import { JsonLd, SectionHeading } from "@/components/ui";
import { socials } from "@/content/profile";
import { getPosts } from "@/lib/medium";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = pageMetadata({
  title: "Writing & videos — AI agents, careers and learning tech",
  description:
    "Articles by Fatima Muhammad Hanif on Medium about building AI agents, learning tech skills in Pakistan and careers, plus build videos on YouTube (Web & AI Studio) and notebooks on Kaggle.",
  path: "/writing",
});

const channels = [
  {
    key: "youtube" as const,
    title: "Web & AI Studio",
    body: "Build walkthroughs and tutorials on web development and AI.",
  },
  {
    key: "kaggle" as const,
    title: "Kaggle",
    body: "Notebooks and experiments in machine learning and data analysis.",
  },
  {
    key: "medium" as const,
    title: "Medium",
    body: "Long-form guides and essays — follow for new posts.",
  },
];

export default async function WritingPage() {
  const posts = await getPosts();
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Writing", path: "/writing" },
        ])}
      />
      <section className="py-16 md:py-24">
        <div className="container-page">
          <SectionHeading
            as="h1"
            title="Writing & videos"
            lead="I write to understand things properly — AI agents end to end, how to learn tech skills in Pakistan, and what actually moved my career forward."
          />
          <PostList posts={posts} showExcerpt />

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {channels.map((channel) => {
              const s = socials.find((x) => x.key === channel.key)!;
              return (
                <a
                  key={channel.key}
                  href={s.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className={cn(cardBase, cardHover)}
                >
                  <CardHead ringY="34%" className="min-h-56 justify-center">
                    <IconTile>
                      <SocialIcon name={channel.key} size={26} />
                    </IconTile>
                    <span className="mt-5 font-display text-2xl">{channel.title}</span>
                    <span className="mt-3">
                      <Badge dark caps={false}>
                        {s.handle}
                      </Badge>
                    </span>
                  </CardHead>
                  <CardWave />
                  <div className="flex flex-1 flex-col px-6 pt-3 pb-6">
                    <p className="text-ink/75">{channel.body}</p>
                    <CardCta>Open {s.label}</CardCta>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
