import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CapabilityIcon } from "@/components/icons";
import { capabilities, caseStudyLabel } from "@/content/capabilities";
import { getProject } from "@/content/projects";
import { cn } from "@/lib/site";

/**
 * Text/background pairs (CLAUDE.md §4): cream on ink 14:1 · cream on teal 5.2:1 · ink on clay 5.4:1 · ink on sage 9:1.
 * Muted text is only used on ink and sage — cream or ink at partial opacity drops below 4.5:1 on teal and clay.
 */
const themes = [
  { panel: "bg-ink text-cream", muted: "text-cream/75", tile: "bg-cream/10 text-sage", arrow: "bg-sage text-ink" },
  { panel: "bg-teal text-cream", muted: "text-cream", tile: "bg-ink/30 text-cream", arrow: "bg-cream text-ink" },
  { panel: "bg-clay text-ink", muted: "text-ink", tile: "bg-ink text-clay", arrow: "bg-ink text-cream" },
  { panel: "bg-sage text-ink", muted: "text-ink/80", tile: "bg-ink text-sage", arrow: "bg-ink text-cream" },
];
// Clay is the one warm accent per view (ui.md §5.1), so it appears once; ink and teal repeat.
const order = [0, 1, 2, 3, 0, 1];

/**
 * Home services: six colour panels instead of six identical cards. From lg they share one row and the
 * hovered/focused panel opens (globals.css "Services rail"); below lg each panel is a full band.
 * Each panel shows the case-study count as its big number and a real screenshot from its lead project.
 */
export function ServicesRail() {
  return (
    <ul className="svc-rail grid gap-4 sm:grid-cols-2">
      {capabilities.map((capability, i) => {
        const t = themes[order[i % order.length]];
        const proof = getProject(capability.relatedProjects[0]);
        const tools = capability.groups.flatMap((g) => g.items).slice(0, 4);
        const count = capability.relatedProjects.length;

        return (
          <li
            key={capability.slug}
            className={cn(
              "svc-panel group relative flex overflow-hidden rounded-[1.75rem]",
              "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-ink",
              t.panel,
            )}
          >
            {/* Open view — always in the DOM, so screen readers and search engines get every panel in full. */}
            <div className="svc-open flex w-full flex-col p-6 lg:p-7">
              <div className="flex items-center gap-3">
                <span className={cn("inline-flex size-11 shrink-0 items-center justify-center rounded-2xl", t.tile)}>
                  <CapabilityIcon slug={capability.slug} size={22} />
                </span>
                <span className="font-mono text-[0.72rem] tracking-[0.14em] uppercase">{caseStudyLabel(capability)}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "ml-auto inline-flex size-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300 motion-safe:-rotate-45 motion-safe:group-hover:rotate-0",
                    t.arrow,
                  )}
                >
                  <ArrowRight size={16} />
                </span>
              </div>

              <h3 className="mt-6 font-display text-[1.85rem] leading-[1.1]">
                <Link
                  href={`/services/${capability.slug}`}
                  className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none"
                >
                  {capability.title}
                </Link>
              </h3>
              <p className={cn("mt-3 text-[0.97rem] leading-relaxed", t.muted)}>{capability.short}</p>
              <p className="mt-4 font-mono text-[0.72rem] leading-relaxed">{tools.join(" · ")}</p>

              {proof ? (
                <div className="mt-auto pt-6">
                  <div className="svc-peek relative -mb-[4.25rem] aspect-[16/10] w-full overflow-hidden rounded-t-xl shadow-[0_-18px_40px_-20px_rgb(20_43_47/0.55)] ring-1 ring-ink/15">
                    <Image
                      src={proof.image.src}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 360px, (min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
                      className="object-cover object-left-top"
                    />
                  </div>
                </div>
              ) : null}
            </div>

            {/* Closed view (lg only): icon, vertical title, the case-study count as the big number. */}
            <div
              aria-hidden="true"
              className={cn("svc-closed pointer-events-none absolute inset-0 flex-col items-center justify-between py-6", t.panel)}
            >
              <span className={cn("inline-flex size-11 items-center justify-center rounded-2xl", t.tile)}>
                <CapabilityIcon slug={capability.slug} size={22} />
              </span>
              <span className="rotate-180 font-display text-[1.25rem] whitespace-nowrap [writing-mode:vertical-rl]">
                {capability.title}
              </span>
              <span className="flex flex-col items-center">
                <span className="font-display text-5xl leading-none">{count}</span>
                <span className={cn("mt-1 text-[0.7rem]", t.muted)}>{count === 1 ? "case study" : "case studies"}</span>
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
