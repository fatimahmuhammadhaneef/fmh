import Image from "next/image";
import { Badge, CardWave, cardBase } from "@/components/card";
import { certificate } from "@/content/profile";
import { cn } from "@/lib/site";

export function CertificateCard() {
  return (
    <figure className={cn(cardBase, "group")}>
      <a
        href={certificate.image}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-[4/3] overflow-hidden bg-ink/5"
        aria-label="Open the full certificate image"
      >
        <Image
          src={certificate.image}
          alt={`${certificate.issuer} certificate of completion — ${certificate.title}, awarded to Fatima Muhammad Hanif`}
          fill
          sizes="(min-width: 1024px) 420px, 100vw"
          className="object-cover object-[50%_28%] transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute right-3 bottom-3 rounded-full bg-ink/85 px-2.5 py-1 font-mono text-[0.7rem] text-cream">
          View full certificate ↗
        </span>
      </a>
      <CardWave />
      <figcaption className="px-5 pt-2 pb-5">
        <Badge>
          {certificate.issuer} · {certificate.duration}
        </Badge>
        <p className="mt-3 font-display text-xl leading-snug">{certificate.title}</p>
        <p className="mt-1 text-sm text-ink/70">Affiliated with {certificate.affiliations}</p>
        {/* Flex-wrap, not a fixed 3-col grid: a tile never shrinks below its longest word ("Submitted"). */}
        <dl className="mt-4 flex flex-wrap gap-2">
          {certificate.results.map((r) => (
            <div key={r.label} className="flex-auto rounded-2xl border border-sage/60 bg-sage/20 px-3 py-2.5">
              <dt className="text-[0.72rem] leading-tight text-ink/70">{r.label}</dt>
              <dd className="mt-1 font-display text-2xl">{r.value}</dd>
            </div>
          ))}
        </dl>
      </figcaption>
    </figure>
  );
}
