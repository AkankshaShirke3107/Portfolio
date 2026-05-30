"use client";

import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Animate counter from 0 to 100
    const duration = 1800;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(Math.floor((elapsed / duration) * 100), 100);
      setProgress(pct);

      if (pct < 100) {
        requestAnimationFrame(tick);
      } else {
        // Hold at 100 briefly, then fade out
        setTimeout(() => setVisible(false), 300);
      }
    };

    requestAnimationFrame(tick);
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-bg transition-opacity duration-500 ${
        progress >= 100 ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Logo */}
      <div className="mb-8">
        <span
          className="text-h1 font-bold tracking-tight"
          style={{
            opacity: progress > 10 ? 1 : 0,
            transform: `translateY(${progress > 10 ? 0 : 10}px)`,
            transition: "opacity 0.5s ease, transform 0.5s ease",
          }}
        >
          A<span className="gradient-text">.</span>
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-48 h-[2px] bg-border rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-100 ease-linear"
          style={{
            width: `${progress}%`,
            background: "linear-gradient(90deg, var(--color-accent), var(--color-accent-purple))",
          }}
        />
      </div>

      {/* Counter */}
      <span className="text-mono text-text-muted text-xs mt-4 tabular-nums">
        {progress}%
      </span>
    </div>
  );
}
