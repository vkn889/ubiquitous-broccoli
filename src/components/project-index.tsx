"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { categories, projects, projectsIn, statusLabel, type Category, type Project } from "@/data/work";
import { ProjectArt } from "@/components/project-art";
import { RevealWords } from "@/components/reveal-words";

/**
 * Every project as an editorial list, grouped by category. Hovering a row
 * floods it with the category color from the left, nudges the title, and a
 * floating specimen card follows the cursor, tilting with your speed.
 */
export function ProjectIndex({
  groups = ["research", "web", "games"],
  heading = "The Index",
  sub = "Everything else on the bench: research, websites and games, shipped and still growing.",
}: {
  groups?: Category[];
  heading?: string;
  sub?: string;
}) {
  const [hovered, setHovered] = useState<Project | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 22, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 180, damping: 22, mass: 0.5 });
  const vx = useVelocity(sx);
  const tilt = useTransform(vx, [-1600, 1600], [-14, 14], { clamp: true });

  const onMove = (e: React.PointerEvent) => {
    x.set(e.clientX);
    y.set(e.clientY);
  };

  const numbered = groups.flatMap((g) => projectsIn(g));
  const numberOf = (p: Project) => numbered.indexOf(p) + 1;

  return (
    <section id="index" className="relative mx-auto w-full max-w-[1440px] px-5 py-28 sm:px-8 lg:px-12" onPointerMove={onMove}>
      <header className="mb-16 grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
        <h2 className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.9] tracking-[-0.02em]">
          <RevealWords text={heading} />
        </h2>
        <p className="max-w-sm text-[15px] leading-relaxed text-muted md:justify-self-end">{sub}</p>
      </header>

      <div className="space-y-20">
        {groups.map((g) => {
          const cat = categories[g];
          const items = projectsIn(g);
          return (
            <div key={g} id={`cat-${g}`} className="scroll-mt-24">
              <div className="mb-3 flex items-baseline justify-between border-b border-line-strong pb-3">
                <h3 className="flex items-baseline gap-3 font-display text-3xl italic">
                  <span className="h-3 w-3 translate-y-[-2px] rounded-full" style={{ background: cat.color }} />
                  {cat.title}
                </h3>
                <span className="font-mono text-[11px] text-muted">{String(items.length).padStart(2, "0")}</span>
              </div>
              <ul>
                {items.map((p) => {
                  return (
                    <Row
                      key={p.slug}
                      project={p}
                      number={numberOf(p)}
                      color={cat.color}
                      onEnter={() => setHovered(p)}
                      onLeave={() => setHovered((h) => (h?.slug === p.slug ? null : h))}
                    />
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      {/* floating preview, fine pointers only */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[300px] [@media(pointer:fine)]:block"
        style={{ x: sx, y: sy, rotate: tilt, translateX: "24px", translateY: "-50%" }}
      >
        <AnimatePresence>
          {hovered && (
            <motion.div
              key="card"
              className="overflow-hidden rounded-[20px] p-3 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.35)]"
              style={{ background: hovered.palette.bg }}
              initial={{ opacity: 0, scale: 0.6, clipPath: "circle(0% at 0% 50%)" }}
              animate={{ opacity: 1, scale: 1, clipPath: "circle(150% at 0% 50%)" }}
              exit={{ opacity: 0, scale: 0.7, clipPath: "circle(0% at 0% 50%)" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectArt
                project={hovered}
                layout={projects.indexOf(hovered)}
                index={projects.indexOf(hovered)}
                labels={false}
                still
              />
              <div className="mt-2 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-wider text-[#141311]">
                <span>{hovered.title}</span>
                <span>{statusLabel[hovered.status]}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

function Row({
  project: p,
  number,
  color,
  onEnter,
  onLeave,
}: {
  project: Project;
  number: number;
  color: string;
  onEnter: () => void;
  onLeave: () => void;
}) {
  return (
    <motion.li
      className="relative border-b border-line"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/projects/${p.slug}`}
        data-cursor="View"
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        onFocus={onEnter}
        onBlur={onLeave}
        className="group relative grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-1 overflow-hidden py-5 sm:grid-cols-[3rem_1.1fr_1.4fr_auto] sm:py-6"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 origin-left scale-x-0 transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
          style={{ background: `color-mix(in srgb, ${color} 14%, transparent)` }}
        />
        <span className="relative font-mono text-[11px] text-muted">{String(number).padStart(2, "0")}</span>
        <span className="relative font-display text-[clamp(1.7rem,3.4vw,2.6rem)] leading-none transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:translate-x-3 group-hover:italic">
          {p.title}
        </span>
        <span className="relative col-start-2 text-[14px] leading-snug text-muted sm:col-start-auto">{p.brief}</span>
        <span className="relative col-start-3 row-start-1 flex items-center gap-3 justify-self-end sm:col-start-auto sm:row-start-auto">
          <span className="hidden rounded-full border border-line-strong px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider md:inline-block">
            {statusLabel[p.status]}
          </span>
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-full border border-line-strong transition-all duration-500 group-hover:-rotate-45 group-hover:border-transparent group-hover:bg-fg group-hover:text-page"
          >
            →
          </span>
        </span>
      </Link>
    </motion.li>
  );
}
