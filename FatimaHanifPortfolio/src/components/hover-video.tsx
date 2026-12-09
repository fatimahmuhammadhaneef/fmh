"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/site";

/**
 * Silent preview that plays while its card (closest <article>) is hovered or focused.
 * Listening on the card matters: the card's stretched link sits on top of the media.
 */
export function HoverVideo({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    const card = video?.closest("article");
    if (!video || !card) return;

    const start = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      video.play().then(
        () => setPlaying(true),
        () => setPlaying(false),
      );
    };
    const stop = () => {
      video.pause();
      video.currentTime = 0;
      setPlaying(false);
    };

    card.addEventListener("pointerenter", start);
    card.addEventListener("pointerleave", stop);
    card.addEventListener("focusin", start);
    card.addEventListener("focusout", stop);
    return () => {
      card.removeEventListener("pointerenter", start);
      card.removeEventListener("pointerleave", stop);
      card.removeEventListener("focusin", start);
      card.removeEventListener("focusout", stop);
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className={cn(
        "pointer-events-none absolute inset-0 size-full object-cover object-left-top transition-opacity duration-300",
        playing ? "opacity-100" : "opacity-0",
        className,
      )}
    />
  );
}
