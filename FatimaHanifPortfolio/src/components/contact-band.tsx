import { profile, socialHref } from "@/content/profile";
import { ArrowRight, Mail, SocialIcon } from "@/components/icons";
import { ButtonLink, buttonClasses } from "@/components/ui";

/** The closing ink band. `hire` speaks to hiring teams and routes them to email and LinkedIn. */
export function ContactBand({ variant = "project" }: { variant?: "project" | "hire" }) {
  const hire = variant === "hire";
  return (
    <section className="surface-dark bg-dots" aria-labelledby="contact-band-title">
      <div className="container-page py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <h2 id="contact-band-title" className="text-h2 max-w-2xl">
              {hire ? (
                <>
                  Hiring? <em className="text-sage">Let&apos;s talk.</em>
                </>
              ) : (
                <>
                  Have an agent, a chatbot or a MERN app in mind? <em className="text-sage">Let&apos;s build it.</em>
                </>
              )}
            </h2>
            <p className="mt-5 max-w-xl text-lg text-cream/75">
              {hire
                ? `${profile.availability}. Email or LinkedIn — whichever your team prefers.`
                : `${profile.availability}. Tell me what you're building and I'll reply with how I'd approach it.`}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            {hire ? (
              <>
                <a href={socialHref("email")} className={buttonClasses("primary")}>
                  <Mail size={18} /> Email me
                </a>
                <a
                  href={socialHref("linkedin")}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className={buttonClasses("ghost-dark")}
                >
                  <SocialIcon name="linkedin" size={16} /> LinkedIn
                </a>
              </>
            ) : (
              <>
                <ButtonLink href="/contact">
                  Start a project <ArrowRight size={18} />
                </ButtonLink>
                <a href={socialHref("email")} className={buttonClasses("ghost-dark")}>
                  <Mail size={18} /> Email me
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
