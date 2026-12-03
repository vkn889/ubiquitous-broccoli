"use client";

import { useEffect } from "react";

/**
 * Fixed, living backdrop: four soft color cells (one per category) that drift,
 * breathe and change shape, lean gently toward the pointer, and get washed
 * over by the hovered project's color. A faint grid and grain sit on top.
 */
export function SiteBackground() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        root.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
        root.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-cells">
        <span className="bg-cell bg-cell--a" />
        <span className="bg-cell bg-cell--b" />
        <span className="bg-cell bg-cell--c" />
        <span className="bg-cell bg-cell--d" />
      </div>
      <div className="bg-tint" />
      <div className="lab-grid absolute inset-0" />
      <div className="grain absolute inset-0" />
    </div>
  );
}
