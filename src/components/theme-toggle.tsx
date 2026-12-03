"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Sun/moon that morphs: the moon's "bite" slides in over the sun, and the
 * whole page flips theme with a circular reveal that grows from the button
 * (View Transitions API, with a plain swap as the fallback).
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const next = isDark ? "light" : "dark";
    const root = document.documentElement;
    const apply = () => {
      root.classList.toggle("dark", next === "dark");
      root.style.colorScheme = next;
      setTheme(next);
    };

    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || reduced) {
      apply();
      return;
    }
    const { clientX: x, clientY: y } = e;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty("--vt-x", `${x}px`);
    root.style.setProperty("--vt-y", `${y}px`);
    root.style.setProperty("--vt-r", `${r}px`);
    doc.startViewTransition(apply);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn("relative grid h-8 w-8 place-items-center", className)}
    >
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] overflow-visible" aria-hidden="true">
        <mask id="moon-bite">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <motion.circle
            r="7"
            fill="black"
            initial={false}
            animate={{ cx: isDark ? 17 : 30, cy: isDark ? 7 : -6 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          />
        </mask>
        <motion.circle
          cx="12"
          cy="12"
          fill="currentColor"
          mask="url(#moon-bite)"
          initial={false}
          animate={{ r: isDark ? 8 : 5 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
        />
        <motion.g
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={false}
          animate={{ opacity: isDark ? 0 : 1, rotate: isDark ? -60 : 0, scale: isDark ? 0.5 : 1 }}
          style={{ originX: "12px", originY: "12px" }}
          transition={{ duration: 0.4 }}
        >
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            return (
              <line
                key={i}
                x1={12 + Math.cos(a) * 8.5}
                y1={12 + Math.sin(a) * 8.5}
                x2={12 + Math.cos(a) * 10.5}
                y2={12 + Math.sin(a) * 10.5}
              />
            );
          })}
        </motion.g>
      </svg>
    </button>
  );
}
