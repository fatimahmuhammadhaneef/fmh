import type { Metadata } from "next";
import { CardTopBar } from "@/components/card";
import { ContactForm } from "@/components/contact-form";
import { ArrowUpRight, SocialIcon } from "@/components/icons";
import { Eyebrow, JsonLd } from "@/components/ui";
import { profile, socials } from "@/content/profile";
import { contactSteps } from "@/lib/contact";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact — hire a MERN & agentic AI engineer",
  description:
    "Contact Fatima Muhammad Hanif about AI agents, RAG chatbots, n8n automation, machine learning or full-stack MERN / Next.js projects — or a full-time role.",
  path: "/contact",
});

const direct = socials.filter((s) => ["email", "linkedin", "upwork"].includes(s.key));

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <section className="bg-dots py-16 md:py-24">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <h1 className="text-h1">
              Let&apos;s build the <em>smart part</em>.
            </h1>
            <p className="prose-measure mt-6 text-lg text-ink/75">
              {profile.availability}. Whether it&apos;s an agent, a chatbot, an automation or a full MERN app, tell me
              about it — messages go straight to my inbox.
            </p>

            <ol className="mt-10 space-y-5">
              {contactSteps.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[2.25rem_1fr] gap-3">
                  <span className="inline-flex size-8 items-center justify-center rounded-full bg-ink font-mono text-[0.78rem] text-cream">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-medium">{step.title}</span>
                    <span className="block text-ink/70">{step.body}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-10">
              <Eyebrow>Prefer a direct line?</Eyebrow>
              <ul className="mt-3 space-y-2">
                {direct.map((s) => (
                  <li key={s.key}>
                    <a
                      href={s.href}
                      target={s.key === "email" ? undefined : "_blank"}
                      rel={s.key === "email" ? undefined : "me noopener noreferrer"}
                      className="group inline-flex max-w-full items-center gap-3 text-ink/85 hover:text-teal"
                    >
                      <SocialIcon name={s.key} size={18} className="shrink-0" />
                      <span className="min-w-0 [overflow-wrap:anywhere]">{s.key === "email" ? s.handle : s.label}</span>
                      <ArrowUpRight size={14} className="shrink-0 text-ink/40 group-hover:text-teal" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[1.75rem] border border-ink/10 bg-cream p-6 pt-8 shadow-[0_30px_80px_-40px_rgb(20_43_47/0.35)] sm:p-8 sm:pt-10 md:p-10 md:pt-12">
            <CardTopBar />
            <h2 className="text-2xl">Send a message</h2>
            <p className="mt-1 mb-6 text-[0.95rem] text-ink/65">All fields except budget are required.</p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
