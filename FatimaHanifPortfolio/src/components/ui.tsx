import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/site";

type Variant = "primary" | "secondary" | "ghost" | "ghost-dark";

const variants: Record<Variant, string> = {
  // clay + ink = 5.4:1 · teal + cream = 5.2:1 · hovering to teal/90 would drop below 4.5:1, so it goes to ink
  primary: "bg-clay text-ink hover:bg-clay/85",
  secondary: "bg-teal text-cream hover:bg-ink",
  ghost: "border border-ink/20 text-ink hover:border-ink/45 hover:bg-ink/5",
  "ghost-dark": "border border-cream/25 text-cream hover:border-cream/50 hover:bg-cream/5",
};

export const buttonClasses = (variant: Variant = "primary", className?: string) =>
  cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[0.95rem] font-medium transition-colors duration-200",
    variants[variant],
    className,
  );

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={buttonClasses(variant, className)} {...props} />;
}

/** The one pulse on a page (ui.md M1): availability, from its single source in profile.ts. */
export function AvailabilityPill({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-teal/25 bg-teal/[0.06] px-3 py-1.5 text-sm text-teal">
      <span className="relative flex size-2" aria-hidden="true">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal/50 motion-reduce:animate-none" />
        <span className="relative inline-flex size-2 rounded-full bg-teal" />
      </span>
      {children}
    </p>
  );
}

/** Only for information the title doesn't already give (ui.md §6.3) — never a number or a code token. */
export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={cn("text-[0.8rem] font-medium tracking-[0.08em] uppercase", dark ? "text-sage" : "text-teal")}>
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  dark = false,
  as: Tag = "h2",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  dark?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <header className="mb-10 md:mb-14">
      {eyebrow ? <Eyebrow dark={dark}>{eyebrow}</Eyebrow> : null}
      <Tag className={cn("max-w-3xl", eyebrow ? "mt-4" : null, Tag === "h1" ? "text-h1" : "text-h2")}>{title}</Tag>
      {lead ? (
        <p className={cn("prose-measure mt-4 text-lg", dark ? "text-cream/75" : "text-ink/70")}>{lead}</p>
      ) : null}
    </header>
  );
}

export function Chip({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[0.72rem] leading-5",
        dark ? "bg-sage/10 text-sage" : "bg-sage/35 text-ink",
      )}
    >
      {children}
    </span>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD must be raw JSON; escape "<" so it can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-ink/70">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => (
          <li key={item.path} className="flex items-center gap-2">
            {i > 0 ? <span aria-hidden="true">/</span> : null}
            {i === items.length - 1 ? (
              <span aria-current="page" className="text-ink">
                {item.name}
              </span>
            ) : (
              <Link href={item.path} className="hover:text-teal">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
