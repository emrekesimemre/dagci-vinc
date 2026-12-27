"use client";

import { useEffect, useRef } from "react";

export default function ScrollProgressBar() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame: number | undefined;

    function update() {
      frame = undefined;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
    }

    function schedule() {
      frame ??= requestAnimationFrame(update);
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      ref={bar}
      className="pointer-events-none fixed inset-x-0 top-0 z-60 h-[2px] origin-left bg-signal"
      style={{ transform: "scaleX(0)" }}
    />
  );
}
