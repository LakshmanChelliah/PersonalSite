"use client";
import { useEffect, useRef, useState } from "react";

/** Silent product clip. Plays while on screen, unless the visitor paused it or prefers less motion. */
export function Clip({ src, poster, label }: { src: string; poster: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const wanted = useRef(true);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const el = video.current!;
    wanted.current = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && wanted.current) void el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.4 },
    );
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return (
    <div className="clip">
      <video
        ref={video}
        src={src}
        poster={poster}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={() => {
          wanted.current = !playing;
          if (playing) video.current!.pause();
          else void video.current!.play();
        }}
      >
        {playing ? "Pause" : "Play"}
        <span className="sr-only"> {label}</span>
      </button>
    </div>
  );
}
