"use client";

import { useEffect, useRef } from "react";

/**
 * Process frame: three short The Office clips in a row, as one muted MP4 loop
 * (public/process/office-sequence.mp4, built from Sarah's GIFs). Decorative.
 * With reduced motion it stays on the poster frame.
 */
export default function ProcessClip() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (mq.matches) v.pause();
      else v.play().catch(() => {});
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <video
      ref={ref}
      className="process-clip"
      src="/process/office-sequence.mp4"
      poster="/process/office-sequence-poster.webp"
      width={480}
      height={400}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
    />
  );
}
