import Link from "next/link";
import { capabilities } from "@/content/capabilities";
import { profile, socials } from "@/content/profile";
import { projects } from "@/content/projects";
import { SocialIcon } from "@/components/icons";
import { LogoMark } from "@/components/logo";
import { ask } from "@/lib/ask/config";
import { nav } from "@/lib/site";

const year = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="surface-dark no-print">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="flex items-center gap-3">
            <LogoMark size={36} />
            <span className="font-display text-xl">{profile.name}</span>
          </Link>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Profiles">
            {socials
              .filter((s) => s.professional)
              .map((s) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target={s.key === "email" ? undefined : "_blank"}
                    rel={s.key === "email" ? undefined : "me noopener noreferrer"}
                    aria-label={s.label}
                    title={s.label}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:border-sage hover:text-sage"
                  >
                    <SocialIcon name={s.key} size={18} />
                  </a>
                </li>
              ))}
          </ul>
        </div>

        <FooterList
          title="Site"
          links={[
            { href: "/", label: "Home" },
            ...nav,
            ...(ask.enabled ? [{ href: "/ask", label: "Ask" }] : []),
            { href: "/now", label: "Now" },
            { href: "/hire", label: "Hire me" },
            { href: "/resume", label: "Resume" },
            { href: "/contact", label: "Contact" },
          ]}
        />
        <FooterList
          title="Case studies"
          links={projects.map((p) => ({ href: `/projects/${p.slug}`, label: p.title }))}
        />
        <FooterList
          title="Services"
          links={capabilities.map((c) => ({ href: `/services/${c.slug}`, label: c.title }))}
        />
      </div>

      <div className="border-t border-cream/10">
        <div className="container-page py-6 text-sm text-cream/60">
          <p>
            © {year} {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="text-[0.8rem] font-medium tracking-[0.08em] text-sage uppercase">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-cream/75 transition-colors hover:text-cream">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
