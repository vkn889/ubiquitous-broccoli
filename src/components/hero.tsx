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
  type MotionValue,
} from "framer-motion";
import { categories, projectsIn, type Category } from "@/data/work";

/**
 * Hero. Big serif name that rises in word by word (CSS, so it runs before
 * hydration), and four "cells", one per category, that drift, get pulled
 * toward the cursor, and merge with a cursor blob through an SVG goo filter.
 * Labels live on a second, unfiltered layer driven by the same motion values.
 */

type CellSpec = { id: Category; x: number; y: number; r: number; phase: number };

// positions are fractions of the field box, r in px at desktop size
const CELLS: CellSpec[] = [
  { id: "startups", x: 0.34, y: 0.36, r: 92, phase: 0 },
  { id: "research", x: 0.7, y: 0.28, r: 64, phase: 1.7 },
  { id: "web", x: 0.62, y: 0.7, r: 76, phase: 3.1 },
  { id: "games", x: 0.24, y: 0.76, r: 54, phase: 4.4 },
];

export function Hero() {
  const fieldRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const fieldScale = useTransform(scrollYProgress, [0, 1], [1, 0.75]);
  const fieldOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // pointer, relative to the field, plus whether it's inside
  const px = useMotionValue(-999);
  const py = useMotionValue(-999);
  const inside = useMotionValue(0);
  const bx = useSpring(px, { stiffness: 140, damping: 18 });
  const by = useSpring(py, { stiffness: 140, damping: 18 });
  const blobScale = useSpring(inside, { stiffness: 160, damping: 20 });

  const xs = [useMotionValue(0), useMotionValue(0), useMotionValue(0), useMotionValue(0)];
  const ys = [useMotionValue(0), useMotionValue(0), useMotionValue(0), useMotionValue(0)];
  const ss = [useMotionValue(1), useMotionValue(1), useMotionValue(1), useMotionValue(1)];
  const hover = useRef<number>(-1);

  useAnimationFrame((time) => {
    const el = fieldRef.current;
    if (!el) return;
    const w = el.clientWidth;
    const h = el.clientHeight;
    const k = Math.min(1, w / 560);
    const t = reduced ? 0 : time / 1000;
    CELLS.forEach((c, i) => {
      let x = c.x * w + Math.sin(t * 0.6 + c.phase) * 14 * k;
      let y = c.y * h + Math.cos(t * 0.5 + c.phase * 1.3) * 12 * k;
      // magnetic pull toward the pointer when it's close
      const dx = bx.get() - x;
      const dy = by.get() - y;
      const d = Math.hypot(dx, dy);
      const reach = 220 * k;
      if (inside.get() > 0.5 && d < reach) {
        const f = (1 - d / reach) * 0.35;
        x += dx * f;
        y += dy * f;
      }
      xs[i].set(x);
      ys[i].set(y);
      const target = (hover.current === i ? 1.18 : 1) * k;
      ss[i].set(ss[i].get() + (target - ss[i].get()) * 0.12);
    });
  });

  function onMove(e: React.PointerEvent) {
    const rect = fieldRef.current?.getBoundingClientRect();
    if (!rect) return;
    px.set(e.clientX - rect.left);
    py.set(e.clientY - rect.top);
  }

  const words = ["Viraat", "Nellutla"];

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto grid min-h-svh w-full max-w-[1440px] grid-rows-[1fr_auto] px-5 pt-24 sm:px-8 lg:px-12"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <motion.div style={{ y: titleY }}>
          <p className="intro-fade mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted" style={{ "--d": "0ms" } as React.CSSProperties}>
            Specimen No. 001 &nbsp;/&nbsp; Portfolio 2026
          </p>
          <h1 className="font-display text-[clamp(4.2rem,13vw,11.5rem)] leading-[0.82] tracking-[-0.03em]">
            {words.map((w, i) => (
              <span key={w} className="block overflow-hidden pb-[0.08em]">
                <span className="intro-word" style={{ "--i": i * 2 } as React.CSSProperties}>
                  {i === 1 ? <em className="italic">{w}</em> : w}
                </span>
              </span>
            ))}
          </h1>
          <p
            className="intro-fade mt-8 max-w-md text-[15px] leading-relaxed text-muted"
            style={{ "--d": "350ms" } as React.CSSProperties}
          >
            I build <span className="text-fg">startups, research tools, websites and games</span>, mostly
            where biology meets code. Right now that means Aethel and CrossBind, and research at the
            University of Washington.
          </p>
          <div
            className="intro-fade mt-8 flex flex-wrap gap-3"
            style={{ "--d": "500ms" } as React.CSSProperties}
          >
            <Magnetic href="#work" primary>
              See the work
            </Magnetic>
            <Magnetic href="#contact">Say hi</Magnetic>
          </div>
        </motion.div>

        <div
          className="intro-fade w-full max-w-[560px] justify-self-center lg:justify-self-end"
          style={{ "--d": "200ms" } as React.CSSProperties}
        >
        <motion.div
          ref={fieldRef}
          onPointerMove={onMove}
          onPointerEnter={() => inside.set(1)}
          onPointerLeave={() => inside.set(0)}
          style={{ scale: fieldScale, opacity: fieldOpacity }}
          className="relative aspect-square w-full"
        >
          <svg className="absolute h-0 w-0" aria-hidden="true">
            <defs>
              <filter id="goo">
                <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="blur" />
                <feColorMatrix in="blur" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11" result="goo" />
                <feComposite in="SourceGraphic" in2="goo" operator="atop" />
              </filter>
            </defs>
          </svg>

          {/* goo layer */}
          <div className="absolute inset-0" style={{ filter: "url(#goo)" }} aria-hidden="true">
            {CELLS.map((c, i) => (
              <Blob key={c.id} x={xs[i]} y={ys[i]} s={ss[i]} r={c.r} color={categories[c.id].color} />
            ))}
            <Blob x={bx} y={by} s={blobScale} r={26} color="var(--fg)" />
          </div>

          {/* label layer */}
          <nav aria-label="Jump to a category" className="absolute inset-0">
            {CELLS.map((c, i) => (
              <CellLabel
                key={c.id}
                id={c.id}
                x={xs[i]}
                y={ys[i]}
                onEnter={() => (hover.current = i)}
                onLeave={() => (hover.current = -1)}
              />
            ))}
          </nav>

          <span className="absolute -bottom-2 left-0 font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
            fig. 01 &nbsp; four cultures, one petri dish
          </span>
        </motion.div>
        </div>
      </div>

      <div className="intro-fade flex items-end justify-between pb-6 pt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-muted" style={{ "--d": "700ms" } as React.CSSProperties}>
        <span>Biology / Code / People</span>
        <span className="flex items-center gap-2">
          Scroll
          <motion.span
            className="inline-block h-6 w-px bg-current"
            animate={reduced ? undefined : { scaleY: [0, 1, 0], originY: [0, 0, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </div>
    </section>
  );
}

function Blob({
  x,
  y,
  s,
  r,
  color,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  s: MotionValue<number>;
  r: number;
  color: string;
}) {
  return (
    <motion.span
      className="absolute left-0 top-0 rounded-full"
      style={{
        x,
        y,
        scale: s,
        width: r * 2,
        height: r * 2,
        marginLeft: -r,
        marginTop: -r,
        background: color,
      }}
    />
  );
}

function CellLabel({
  id,
  x,
  y,
  onEnter,
  onLeave,
}: {
  id: Category;
  x: MotionValue<number>;
  y: MotionValue<number>;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const cat = categories[id];
  const count = projectsIn(id).length;
  return (
    <motion.a
      href={id === "startups" ? "#work" : `#cat-${id}`}
      data-cursor="Open"
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      className="absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center"
      style={{ x, y, color: id === "web" ? "#141311" : "#ffffff" }}
    >
      <span className="font-display text-xl italic leading-none sm:text-2xl">{cat.label}</span>
      <span className="mt-1 font-mono text-[10px] tracking-widest opacity-70">
        {String(count).padStart(2, "0")}
      </span>
    </motion.a>
  );
}

function Magnetic({ href, children, primary }: { href: string; children: React.ReactNode; primary?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useSpring(0, { stiffness: 200, damping: 14 });
  const my = useSpring(0, { stiffness: 200, damping: 14 });
  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x: mx, y: my }}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        mx.set((e.clientX - r.left - r.width / 2) * 0.3);
        my.set((e.clientY - r.top - r.height / 2) * 0.4);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className={
        primary
          ? "group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-fg px-6 py-3 text-[13px] font-medium text-page"
          : "group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-line-strong px-6 py-3 text-[13px] font-medium"
      }
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 translate-y-full rounded-full bg-startups transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:translate-y-0"
      />
      <span className="relative transition-colors duration-300 group-hover:text-white">{children}</span>
      <span aria-hidden="true" className="relative transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white">
        →
      </span>
    </motion.a>
  );
}
