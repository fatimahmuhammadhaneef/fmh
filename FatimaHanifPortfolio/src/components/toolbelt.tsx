import Link from "next/link";
import { Badge, CardCta, CardHead, CardWave, IconTile, cardBase, cardHover } from "@/components/card";
import { type Capability, caseStudyLabel } from "@/content/capabilities";
import { CapabilityIcon } from "@/components/icons";
import { Chip } from "@/components/ui";
import { cn } from "@/lib/site";

/** Capability card: ringed head (icon, title, case-study badge) → wave → summary, tools, CTA. */
export function CapabilityCard({ capability }: { capability: Capability }) {
  const headline = capability.groups.flatMap((g) => g.items).slice(0, 4);
  return (
    <article className={cn(cardBase, cardHover)}>
      <CardHead ringY="34%" className="min-h-60 justify-center">
        <IconTile>
          <CapabilityIcon slug={capability.slug} size={28} />
        </IconTile>
        <h3 className="mt-5 text-2xl leading-tight">
          <Link href={`/services/${capability.slug}`} className="after:absolute after:inset-0">
            {capability.title}
          </Link>
        </h3>
        <span className="mt-3">
          <Badge dark>{caseStudyLabel(capability)}</Badge>
        </span>
      </CardHead>
      <CardWave />
      <div className="flex flex-1 flex-col px-6 pt-3 pb-6">
        <p className="text-ink/75">{capability.short}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${capability.title} tools`}>
          {headline.map((tool) => (
            <li key={tool}>
              <Chip>{tool}</Chip>
            </li>
          ))}
        </ul>
        <CardCta>Service details</CardCta>
      </div>
    </article>
  );
}

/** Full skill matrix for a capability — every group and item. */
export function SkillGroups({ capability, dark = false }: { capability: Capability; dark?: boolean }) {
  return (
    <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
      {capability.groups.map((group) => (
        <div key={group.label}>
          <dt className={`text-[0.8rem] font-medium tracking-[0.08em] uppercase ${dark ? "text-sage" : "text-teal"}`}>
            {group.label}
          </dt>
          <dd className="mt-2 flex flex-wrap gap-1.5">
            {group.items.map((item) => (
              <Chip key={item} dark={dark}>
                {item}
              </Chip>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
