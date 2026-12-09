import type { Metadata } from "next";
import { ArrowRight } from "@/components/icons";
import { ButtonLink, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-dots">
      <div className="container-page py-24 md:py-32">
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="text-h1 mt-4 max-w-2xl">This page doesn&apos;t exist.</h1>
        <p className="mt-4 max-w-xl text-lg text-ink/70">
          The link may be old or mistyped. The work, the services and the contact form are all one click away.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/projects">
            See the projects <ArrowRight size={18} />
          </ButtonLink>
          <ButtonLink href="/" variant="ghost">
            Home
          </ButtonLink>
          <ButtonLink href="/contact" variant="ghost">
            Contact
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
