import type { Metadata } from "next";
import Link from "next/link";
import { ArrowCircle, Badge, CardHead, CardTopBar, IconTile, cardBase, cardHover } from "@/components/card";
import { CertificateCard } from "@/components/certificate-card";
import { ContactBand } from "@/components/contact-band";
import { ArrowRight, SocialIcon } from "@/components/icons";
import { PortraitArch } from "@/components/portrait-arch";
import { Timeline } from "@/components/timeline";
import { ButtonLink, JsonLd, SectionHeading } from "@/components/ui";
import { formatUpdated, now } from "@/content/now";
import { storyPostUrl } from "@/content/posts";
import { profile, socials, timeline } from "@/content/profile";
import { breadcrumbJsonLd, pageMetadata, profilePageJsonLd } from "@/lib/seo";
import { cn } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About Fatima Muhammad Hanif",
  description:
    "About Fatima Muhammad Hanif (Fatima Hanif): MERN stack developer and agentic AI engineer from Pakistan with 2 years of experience, a Web Development with AI diploma (A+), a P2P Clouds internship, and now a BSCS student specializing in AI.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          profilePageJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />

      <section className="border-b border-ink/10 py-16 md:py-24">
        <div className="container-page grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h1 className="text-h1">Hi, I&apos;m Fatima Muhammad Hanif.</h1>
            <div className="prose-measure mt-8 space-y-5 text-lg text-ink/80">
              <p>
                I&apos;m a MERN stack developer and agentic AI engineer based in {profile.country}, with{" "}
                {profile.experienceYears} years of hands-on building behind me. I work on both
                halves of modern software: the full-stack product people use, and the AI inside it that does the
                thinking.
              </p>
              <p>
                My route into tech wasn&apos;t a straight line — I started out as a medical student before moving into
                intelligent systems. I wrote about that switch in{" "}
                <a
                  href={storyPostUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal underline decoration-teal/30 underline-offset-4 hover:decoration-teal"
                >
                  “From Medical Student to Building Intelligent Systems in Pakistan”
                </a>
                .
              </p>
              <p>
                I completed a 12-month Diploma in Web Development with AI at NexSkill — full-stack development,
                generative AI, chatbots and agentic AI — and finished with an A+ technical assessment. A six-month
                internship at P2P Clouds put those skills to work in a professional setting, and a customer-facing
                role at the Arfa Karim Technology Incubator taught me to listen to what people need before I build.
              </p>
              <p>
                Today I ship MERN and Next.js products and the AI layer around them, and I&apos;m a BSCS student
                specializing in AI — so these years are about going deeper on the fundamentals while I keep
                shipping.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/resume">
                View resume <ArrowRight size={18} />
              </ButtonLink>
              <ButtonLink href="/projects" variant="ghost">
                See the work
              </ButtonLink>
              <ButtonLink href="/systems#tools" variant="ghost">
                Every tool, and where I used it
              </ButtonLink>
            </div>
          </div>

          <aside className="space-y-14 lg:pt-6">
            <PortraitArch className="mx-auto w-[72%] max-w-xs" sizes="(min-width: 1024px) 300px, 70vw" />
            <div className={cn(cardBase, "group border-ink")}>
              <CardTopBar />
              <CardHead ringY="0%" className="items-stretch px-6 pt-8 pb-7 text-left sm:px-7">
                <span>
                  <Badge dark>Right now</Badge>
                </span>
                <dl className="mt-5 space-y-5">
                  {now.items.map((item) => (
                    <div key={item.label}>
                      <dt className="text-[0.8rem] font-medium tracking-[0.08em] text-clay uppercase">{item.label}</dt>
                      <dd className="mt-1 text-cream/85">{item.value}</dd>
                    </div>
                  ))}
                </dl>
                <Link
                  href="/now"
                  className="mt-6 text-sm text-sage underline decoration-sage/40 underline-offset-4 hover:decoration-sage"
                >
                  Updated {formatUpdated(now.updated)} — see the Now page
                </Link>
              </CardHead>
            </div>
          </aside>
        </div>
      </section>

      <section id="experience" className="scroll-mt-20 py-16 md:py-24">
        <div className="container-page">
          <SectionHeading title="Experience & education" />
          <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr]">
            <Timeline entries={timeline} />
            <div className="lg:sticky lg:top-24 lg:self-start">
              <CertificateCard />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 py-16 md:py-24">
        <div className="container-page">
          <SectionHeading title="Find me elsewhere" />
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {socials.map((s) => (
              <li key={s.key}>
                <a
                  href={s.href}
                  target={s.key === "email" ? undefined : "_blank"}
                  rel={s.key === "email" ? undefined : "me noopener noreferrer"}
                  className={cn(cardBase, cardHover, "flex-row items-center gap-4 p-3 pr-4")}
                >
                  <IconTile size="sm">
                    <SocialIcon name={s.key} size={19} />
                  </IconTile>
                  <span className="min-w-0">
                    <span className="block font-medium">{s.label}</span>
                    <span className="block truncate font-mono text-[0.75rem] text-ink/70">{s.handle}</span>
                  </span>
                  <ArrowCircle className="ml-auto" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
