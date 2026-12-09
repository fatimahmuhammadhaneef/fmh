import { type Layer, layerLabels } from "@/content/projects";
import { cn } from "@/lib/site";

const fill: Record<Layer, string> = {
  app: "bg-teal",
  ai: "bg-clay",
  data: "bg-sage",
  automation: "bg-ink",
};

/** Colour is a second cue only — every dot sits next to its layer name. */
export function LayerDot({ layer, dark = false, className }: { layer: Layer; dark?: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block size-2.5 shrink-0 rounded-full",
        dark && layer === "automation" ? "bg-cream" : fill[layer],
        dark ? "ring-2 ring-cream/25" : "ring-2 ring-ink/10",
        className,
      )}
    />
  );
}

export function LayerLegend() {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Layers">
      {(Object.keys(layerLabels) as Layer[]).map((layer) => (
        <li key={layer} className="inline-flex items-center gap-2 rounded-full border border-ink/12 px-3 py-1 text-sm">
          <LayerDot layer={layer} />
          {layerLabels[layer]}
        </li>
      ))}
    </ul>
  );
}
