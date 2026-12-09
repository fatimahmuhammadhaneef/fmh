import Link from "next/link";
import { Play } from "@/components/icons";
import { type Chapter, formatTimestamp } from "@/content/projects";
import { cn } from "@/lib/site";

/**
 * "▶ 1:10 · Refuses an out-of-scope question" — opens the case study with the video at that second.
 * `relative z-10` lifts it above a card's stretched title link so both stay clickable.
 */
export function MomentLink({
  slug,
  moment,
  dark = false,
  samePage = false,
  className,
}: {
  slug: string;
  moment: Chapter;
  dark?: boolean;
  /** On the case study itself: the walkthrough player catches `data-seek` and jumps without a reload. */
  samePage?: boolean;
  className?: string;
}) {
  const classes = cn(
    "group/moment relative z-10 inline-flex max-w-full items-center gap-2.5 rounded-full py-1 pr-3 pl-1 text-[0.9rem] font-medium transition-colors",
    dark ? "text-cream hover:bg-cream/10" : "text-ink hover:bg-ink/5",
    className,
  );
  const content = (
    <>
      <span
        className={cn(
          "inline-flex size-7 shrink-0 items-center justify-center rounded-full transition-colors group-hover/moment:bg-clay group-hover/moment:text-ink",
          dark ? "bg-sage text-ink" : "bg-ink text-cream",
        )}
      >
        <Play size={11} />
      </span>
      <span className="min-w-0">
        <span className={cn("font-mono text-[0.8rem]", dark ? "text-sage" : "text-teal")}>
          {formatTimestamp(moment.t)}
        </span>
        <span aria-hidden="true"> · </span>
        {moment.label}
      </span>
    </>
  );

  if (samePage) {
    return (
      <a href={`?t=${moment.t}#walkthrough`} data-seek={moment.t} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link href={`/projects/${slug}?t=${moment.t}#walkthrough`} className={classes}>
      {content}
    </Link>
  );
}
