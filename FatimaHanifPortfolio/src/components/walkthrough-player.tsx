"use client";

import { useEffect, useRef, useState } from "react";
import { type Chapter, formatTimestamp } from "@/content/projects";
import { CardTopBar, cardBase } from "@/components/card";
import { Play } from "@/components/icons";
import { cn } from "@/lib/site";

/** Full walkthrough with clickable chapters. Supports ?t=<seconds> deep links (used by VideoObject Clips). */
export function WalkthroughPlayer({
  src,
  poster,
  title,
  duration,
  chapters,
  aspectRatio,
}: {
  src: string;
  poster: string;
  title: string;
  duration: string;
  chapters: Chapter[];
  aspectRatio: number;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const t = Number(new URLSearchParams(window.location.search).get("t"));
    const video = ref.current;
    if (!video || !Number.isFinite(t) || t <= 0) return;
    const seekToParam = () => {
      video.currentTime = t;
    };
    if (video.readyState >= 1) {
      seekToParam();
      return;
    }
    video.addEventListener("loadedmetadata", seekToParam, { once: true });
    video.preload = "metadata";
    video.load();
    return () => video.removeEventListener("loadedmetadata", seekToParam);
  }, []);

  const seek = (t: number) => {
    const video = ref.current;
    if (!video) return;
    const go = () => {
      video.currentTime = t;
      void video.play().catch(() => undefined);
    };
    if (video.readyState >= 1) {
      go();
      return;
    }
    video.addEventListener("loadedmetadata", go, { once: true });
    video.preload = "metadata";
    video.load();
  };

  // Same-page moment links (`data-seek`, see MomentLink) jump the player instead of reloading the page.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest<HTMLElement>("[data-seek]");
      if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const t = Number(link.dataset.seek);
      history.replaceState(null, "", `?t=${t}#walkthrough`);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("walkthrough")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      seek(t);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const onTimeUpdate = () => {
    const now = ref.current?.currentTime ?? 0;
    const index = chapters.findLastIndex((c) => now >= c.t);
    if (index !== active) setActive(index);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_17rem] lg:items-start">
      <div className="overflow-hidden rounded-[1.75rem] border border-ink/15 bg-ink shadow-[0_18px_50px_-30px_rgb(20_43_47/0.4)]">
        <video
          ref={ref}
          src={src}
          poster={poster}
          controls
          playsInline
          preload="none"
          onTimeUpdate={onTimeUpdate}
          style={{ aspectRatio }}
          className="block w-full bg-ink object-contain"
          aria-label={`${title} walkthrough video (${duration})`}
        />
      </div>

      <div className={cn(cardBase, "p-4 pt-6")}>
        <CardTopBar />
        <p className="flex items-center justify-between text-[0.8rem] font-medium tracking-[0.08em] text-teal uppercase">
          Chapters <span className="font-mono text-[0.75rem] tracking-normal text-ink/70 normal-case">{duration}</span>
        </p>
        <ol className="mt-3 space-y-1">
          {chapters.map((c, i) => (
            <li key={c.t}>
              <button
                type="button"
                onClick={() => seek(c.t)}
                aria-current={active === i ? "step" : undefined}
                className={cn(
                  "flex w-full items-start gap-3 rounded-lg px-2.5 py-2 text-left text-[0.9rem] transition-colors",
                  active === i ? "bg-ink text-cream" : "hover:bg-ink/5",
                )}
              >
                <span
                  className={cn("mt-0.5 w-9 shrink-0 font-mono text-[0.75rem]", active === i ? "text-clay" : "text-teal")}
                >
                  {formatTimestamp(c.t)}
                </span>
                <span className="leading-snug">{c.label}</span>
                {active === i ? <Play size={12} className="mt-1 ml-auto shrink-0 text-clay" /> : null}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
