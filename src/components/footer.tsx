"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { siteConfig } from "@/data/site-config";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/**
 * A marquee of the name that speeds up and skews with scroll velocity and
 * flips direction when you scroll back up.
 */
export function Footer() {
  const reduced = useReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [-1000, 0, 1000], [-4, 0, 4], { clamp: false });
  const skew = useTransform(smooth, [-2000, 2000], [8, -8], { clamp: true });
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduced) return;
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    let v = dir.current * -2.2 * (delta / 1000);
    v += v * Math.abs(f);
    base.set(wrap(-50, 0, base.get() + v));
  });

  const x = useTransform(base, (v) => `${v}%`);

  return (
    <footer className="relative overflow-hidden border-t border-line pt-16">
      <motion.div
        className="flex whitespace-nowrap font-display text-[clamp(5rem,16vw,15rem)] leading-[0.95] tracking-[-0.03em]"
        style={{ x, skewX: skew }}
        aria-hidden="true"
      >
        {[0, 1].map((copy) => (
          <span key={copy} className="flex">
            {["var(--c-startups)", "var(--c-research)", "var(--c-web)", "var(--c-games)"].map((c) => (
              <span key={c} className="flex items-center pr-[0.3em]">
                {siteConfig.name}
                <span className="ml-[0.3em] inline-block h-[0.42em] w-[0.42em] rounded-full" style={{ background: c }} />
              </span>
            ))}
          </span>
        ))}
      </motion.div>

      <div className="mx-auto mt-10 flex w-full max-w-[1440px] flex-col gap-3 px-5 pb-8 font-mono text-[11px] uppercase tracking-[0.14em] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <span>© {new Date().getFullYear()} {siteConfig.name}</span>
        <span>Set in Instrument Serif &amp; Inter</span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })}
          className="group inline-flex items-center gap-2 self-start uppercase sm:self-auto"
        >
          Back to top
          <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:-translate-y-1">
            ↑
          </span>
        </button>
      </div>
    </footer>
  );
}
