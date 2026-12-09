import Image from "next/image";
import type { CSSProperties } from "react";
import { profile } from "@/content/profile";
import { cn } from "@/lib/site";

/**
 * The portrait in an arch, with the ringed ink arch offset behind it — the card-head language at portrait scale.
 * TODO(fatima): with a transparent cut-out, let the head rise past the arch's top edge.
 */
export function PortraitArch({
  priority = false,
  sizes = "(min-width: 1024px) 340px, 80vw",
  className,
}: {
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <div
        aria-hidden="true"
        className="card-rings rings-enter absolute inset-0 translate-x-4 -translate-y-4 rounded-t-full rounded-b-[1.75rem] sm:translate-x-6 sm:-translate-y-6"
        style={{ "--ring-y": "38%" } as CSSProperties}
      />
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[1.75rem] border-4 border-cream bg-ink shadow-[0_30px_80px_-30px_rgb(20_43_47/0.55)]">
        <Image
          src="/images/fatima.webp"
          alt={profile.name}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-[58%_40%]"
        />
      </div>
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 size-4 -translate-x-1/2 translate-y-1/2 rounded-full bg-clay ring-4 ring-cream"
      />
    </div>
  );
}
