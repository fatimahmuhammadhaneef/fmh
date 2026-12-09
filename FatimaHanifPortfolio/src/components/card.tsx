import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { cn } from "@/lib/site";

/**
 * Card system: dark ringed head → palette wave → light body → pill CTA.
 * Every card on the site is assembled from these pieces so they move and read the same way.
 */

export const cardBase =
  "relative flex w-full flex-col overflow-hidden rounded-[1.75rem] border border-ink/10 bg-cream shadow-[0_18px_50px_-30px_rgb(20_43_47/0.4)]";

export const cardHover =
  "group transition-all duration-300 hover:border-ink/20 hover:shadow-[0_34px_70px_-30px_rgb(20_43_47/0.55)] motion-safe:hover:-translate-y-1.5";

export const cardDark =
  "group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-cream/12 bg-cream/[0.04] transition-all duration-300 hover:border-sage/40 hover:bg-cream/[0.07] motion-safe:hover:-translate-y-1.5";

/** Ink head with glow and concentric rings. `ringY` moves the ring centre to sit behind the icon. */
export function CardHead({
  children,
  className,
  ringY,
}: {
  children: ReactNode;
  className?: string;
  ringY?: string;
}) {
  return (
    <div
      className={cn("card-rings flex flex-col items-center px-6 pt-6 pb-9 text-center text-cream", className)}
      style={ringY ? ({ "--ring-y": ringY } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}

/** The palette band between head and body; its lower edge is a soft wave. */
export function CardWave({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("card-wave relative -mt-px h-6 shrink-0", className)}>
      <svg
        viewBox="0 0 400 24"
        preserveAspectRatio="none"
        className="absolute -inset-px h-[calc(100%+2px)] w-[calc(100%+2px)] fill-cream"
      >
        <path d="M0 24V15C70 4 150 0 240 5s130 13 160 6v13Z" />
      </svg>
    </div>
  );
}

/** A thin palette bar along the top edge of a card. */
export function CardTopBar() {
  return <span aria-hidden="true" className="card-wave absolute inset-x-0 top-0 h-1.5" />;
}

export function IconTile({ children, size = "lg" }: { children: ReactNode; size?: "lg" | "sm" }) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center border border-cream/15 bg-ink text-sage shadow-[0_14px_30px_-12px_rgb(20_43_47/0.9)] transition-transform duration-300 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-105",
        size === "lg" ? "size-16 rounded-[1.1rem]" : "size-12 rounded-2xl",
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "absolute rounded-full border-2 border-ink bg-clay",
          size === "lg" ? "-right-1 -bottom-1 size-3.5" : "-right-0.5 -bottom-0.5 size-3",
        )}
      />
    </span>
  );
}

/** Numbered tile for steps, decisions and promises. */
export function StepTile({ n, dark = false }: { n: number; dark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex size-12 shrink-0 items-center justify-center rounded-2xl font-display text-xl transition-transform duration-300 motion-safe:group-hover:-rotate-6",
        dark ? "border border-sage/25 bg-sage/10 text-sage" : "bg-ink text-sage",
      )}
    >
      {String(n).padStart(2, "0")}
    </span>
  );
}

export function Badge({
  children,
  dark = false,
  caps = true,
}: {
  children: ReactNode;
  dark?: boolean;
  caps?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 font-mono text-[0.7rem] leading-none",
        caps ? "tracking-[0.14em] uppercase" : "tracking-wide",
        dark ? "border-sage/30 bg-sage/10 text-sage" : "border-teal/25 bg-teal/[0.06] text-teal",
      )}
    >
      {children}
    </span>
  );
}

/** Round arrow that turns clay and swings from ↗ to → when its card is hovered. */
export function ArrowCircle({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-ink text-cream transition-all duration-300 group-hover:bg-clay group-hover:text-ink motion-safe:-rotate-45 motion-safe:group-hover:rotate-0",
        className,
      )}
    >
      <ArrowRight size={16} />
    </span>
  );
}

/** A number with a plain label, linking to the page that proves it. */
export function StatTile({
  value,
  label,
  href,
  dark = true,
}: {
  value: string;
  label: string;
  href: string;
  dark?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col gap-2 rounded-2xl p-4 transition-colors duration-200 sm:p-5",
        dark ? "hover:bg-cream/[0.06]" : "hover:bg-ink/[0.04]",
      )}
    >
      <span className={cn("font-display text-3xl leading-none md:text-4xl", dark ? "text-sage" : "text-ink")}>
        {value}
      </span>
      <span
        className={cn("flex items-end justify-between gap-3 text-sm leading-snug", dark ? "text-cream/70" : "text-ink/70")}
      >
        {label}
        <ArrowUpRight
          size={14}
          className={cn(
            "shrink-0 transition-colors",
            dark ? "text-cream/40 group-hover:text-sage" : "text-ink/40 group-hover:text-teal",
          )}
        />
      </span>
    </Link>
  );
}

/** Footer call-to-action pill. Decorative: the card's own link carries the action. */
export function CardCta({ children }: { children: ReactNode }) {
  return (
    <div className="mt-auto pt-6">
      <div className="border-t border-ink/10 pt-5">
        <span className="flex items-center justify-between gap-3 rounded-full bg-sage/25 py-1.5 pr-1.5 pl-5 text-[0.93rem] font-medium text-teal">
          {children}
          <ArrowCircle />
        </span>
      </div>
    </div>
  );
}
