"use client";

import { useEffect, useRef, useState } from "react";

interface ProjectVideoProps {
  src: string;
  poster: string;
  label: string;
  /** False while another panel fully covers this one. */
  active?: boolean;
}

/** Muted looping preview. Loads and plays only on screen, and stays a still image
 *  for visitors who prefer reduced motion or are saving data. */
export default function ProjectVideo({ src, poster, label, active = true }: ProjectVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [wanted, setWanted] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setWanted(!reduced && !saveData);

    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (wanted && inView && active) video.play().catch(() => setWanted(false));
    else video.pause();
  }, [wanted, inView, active]);

  return (
    <>
      <video ref={ref} className="show-video" src={src} poster={poster} aria-label={label} muted loop playsInline preload="none" />
      <button
        type="button"
        className="show-video-toggle"
        onClick={() => setWanted((value) => !value)}
        aria-label={`${wanted ? "Pause" : "Play"} ${label}`}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
          {wanted ? <path d="M2 1h3v10H2zM7 1h3v10H7z" /> : <path d="M2.5 1l8 5-8 5z" />}
        </svg>
      </button>
    </>
  );
}
