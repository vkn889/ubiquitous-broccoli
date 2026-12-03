"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export type IntroTarget = {
  /** center and size of the landing tile this cell becomes, in viewport px */
  cx: number;
  cy: number;
  w: number;
  h: number;
  color: string;
};

const DURATION = 2.9;
// keyframe times, shared by every property of every cell
const TIMES = [0, 0.1, 0.17, 0.24, 0.31, 0.42, 0.53, 0.9, 1];

/**
 * Opening animation. One cell fades up and beats twice like a heart, divides
 * into two, then into seven, each taking on a startup's color. The seven fly
 * out and stretch into the exact pills of the landing mosaic, so the intro
 * hands straight over to the page. A goo filter makes the divisions look
 * organic; it switches off before the cells reach full size so neighbouring
 * pills don't fuse.
 */
export function Intro({ targets, onDone }: { targets: IntroTarget[]; onDone: () => void }) {
  const [goo, setGoo] = useState(true);
  const [ink] = useState(() =>
    getComputedStyle(document.documentElement).getPropertyValue("--fg").trim() || "#141311",
  );

  useEffect(() => {
    const id = setTimeout(() => setGoo(false), DURATION * 0.62 * 1000);
    return () => clearTimeout(id);
  }, []);

  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const ring = Math.min(110, window.innerWidth * 0.18);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[91]">
      <svg className="absolute h-0 w-0">
        <defs>
          <filter id="intro-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix in="blur" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
      <div className="absolute inset-0" style={{ filter: goo ? "url(#intro-goo)" : "none" }}>
        {targets.map((t, i) => {
          const side = i < 4 ? -1 : 1; // first division: left and right daughter cells
          const a = -Math.PI / 2 + (i / targets.length) * Math.PI * 2;
          const rx = cx + Math.cos(a) * ring;
          const ry = cy + Math.sin(a) * ring;
          return (
            <motion.span
              key={i}
              className="absolute left-0 top-0 rounded-full"
              style={{ translateX: "-50%", translateY: "-50%" }}
              initial={{ x: cx, y: cy, width: 0, height: 0, backgroundColor: ink }}
              animate={{
                x: [cx, cx, cx, cx, cx, cx + side * 46, rx, t.cx, t.cx],
                y: [cy, cy, cy, cy, cy, cy, ry, t.cy, t.cy],
                width: [0, 70, 58, 84, 66, 56, 46, t.w, t.w],
                height: [0, 70, 58, 84, 66, 56, 46, t.h, t.h],
                backgroundColor: [ink, ink, ink, ink, ink, ink, t.color, t.color, t.color],
              }}
              transition={{
                duration: DURATION,
                times: TIMES,
                ease: [
                  "easeOut",
                  "easeInOut",
                  "easeOut",
                  "easeInOut",
                  "easeInOut",
                  [0.34, 1.4, 0.64, 1],
                  [0.76, 0, 0.24, 1],
                  "linear",
                ],
                delay: i === 0 ? 0 : 0.012 * i,
              }}
              onAnimationComplete={i === targets.length - 1 ? onDone : undefined}
            />
          );
        })}
      </div>
    </div>
  );
}
