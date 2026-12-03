"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { categories, projectsIn, statusLabel } from "@/data/work";
import { ProjectArt } from "@/components/project-art";

const EASE = [0.645, 0.045, 0.355, 1] as const;

/**
 * "The Main Event". A pinned stage: as you scroll, the startups take turns.
 * The stage color, the mosaic layout, the title (letter by letter) and the
 * counter all change together. Clicking a tick jumps to that project.
 */
export function MainEvent() {
  const items = projectsIn("startups");
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const dial = useTransform(bar, [0, 1], [0, 360]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(items.length - 1, Math.max(0, Math.floor(v * items.length)));
    setActive((prev) => (prev === i ? prev : i));
  });

  const p = items[active];

  function jump(i: number) {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (span * (i + 0.5)) / items.length, behavior: "smooth" });
  }

  return (
    <section
      id="work"
      ref={ref}
      aria-label={categories.startups.title}
      className="relative"
      style={{ height: `${items.length * 90 + 10}vh` }}
    >
      {/* crawlers + screen readers get the whole list, not just the visible slide */}
      <ul className="sr-only">
        {items.map((it) => (
          <li key={it.slug}>
            <Link href={`/projects/${it.slug}`}>
              {it.title}: {it.brief}
            </Link>
          </li>
        ))}
      </ul>

      <div
        className="stage sticky top-0 flex h-svh flex-col overflow-hidden transition-colors duration-700"
        style={
          {
            "--stage-l": p.palette.bg,
            "--stage-d": p.palette.bgDark,
          } as React.CSSProperties
        }
        aria-hidden="true"
      >
        <div className="mx-auto grid h-full w-full max-w-[1440px] grid-rows-[auto_1fr_auto] px-5 pb-6 pt-20 sm:px-8 lg:px-12">
          {/* top row */}
          <div className="flex items-baseline justify-between gap-6 border-b border-line pb-4">
            <div className="flex items-baseline gap-3">
              <span className="h-2.5 w-2.5 translate-y-[-1px] rounded-full bg-startups" />
              <h2 className="font-display text-2xl italic sm:text-3xl">{categories.startups.title}</h2>
            </div>
            <div className="flex items-baseline gap-1 font-mono text-xs tabular-nums text-muted">
              <span className="relative inline-block h-[1.2em] w-[2ch] overflow-hidden text-fg">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.span
                    key={active}
                    className="absolute inset-0"
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    {String(active + 1).padStart(2, "0")}
                  </motion.span>
                </AnimatePresence>
              </span>
              / {String(items.length).padStart(2, "0")}
            </div>
          </div>

          {/* body */}
          <div className="grid min-h-0 items-center gap-6 py-6 lg:grid-cols-[0.9fr_1.2fr] lg:gap-14">
            <div className="order-2 lg:order-1">
              <div className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                <StatusDot live={p.status === "live"} />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={p.slug}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 6 }}
                    transition={{ duration: 0.3 }}
                  >
                    {statusLabel[p.status]}
                  </motion.span>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={p.slug}>
                  <h3 className="font-display text-[clamp(3.2rem,8.5vw,8rem)] leading-[0.9] tracking-[-0.02em]">
                    {Array.from(p.title).map((ch, i) => (
                      <span key={i} className="inline-block overflow-hidden align-bottom">
                        <motion.span
                          className="inline-block"
                          initial={{ y: "105%", rotate: 8 }}
                          animate={{ y: "0%", rotate: 0 }}
                          exit={{ y: "-105%", rotate: -8 }}
                          transition={{ duration: 0.55, ease: EASE, delay: i * 0.025 }}
                        >
                          {ch === " " ? " " : ch}
                        </motion.span>
                      </span>
                    ))}
                  </h3>
                  <motion.p
                    className="mt-5 max-w-md text-[15px] leading-relaxed text-muted"
                    initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
                    transition={{ duration: 0.45, delay: 0.15 }}
                  >
                    {p.brief}
                  </motion.p>
                  <motion.ul
                    className="mt-5 flex flex-wrap gap-1.5"
                    initial="h"
                    animate="s"
                    exit="h"
                    variants={{ s: { transition: { staggerChildren: 0.04, delayChildren: 0.25 } } }}
                  >
                    {p.tags.slice(0, 4).map((tag) => (
                      <motion.li
                        key={tag}
                        variants={{ h: { opacity: 0, scale: 0.8 }, s: { opacity: 1, scale: 1 } }}
                        className="rounded-full border border-line-strong px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider"
                      >
                        {tag}
                      </motion.li>
                    ))}
                  </motion.ul>
                </motion.div>
              </AnimatePresence>
            </div>

            <Link
              href={`/projects/${p.slug}`}
              tabIndex={-1}
              data-cursor="Open"
              className="order-1 block w-full max-w-[52vh] justify-self-center lg:order-2 lg:max-w-none"
            >
              <ProjectArt project={p} layout={active} index={active} still />
            </Link>
          </div>

          {/* ticks */}
          <div className="pointer-events-auto flex items-center gap-4">
            <div className="flex flex-1 gap-1.5">
              {items.map((it, i) => (
                <button
                  key={it.slug}
                  type="button"
                  tabIndex={-1}
                  onClick={() => jump(i)}
                  className="group flex-1 py-2"
                  aria-label={`Show ${it.title}`}
                >
                  <span className="relative block h-[3px] overflow-hidden rounded-full bg-line">
                    <span
                      className="absolute inset-0 origin-left rounded-full bg-fg transition-transform duration-500"
                      style={{ transform: `scaleX(${i <= active ? 1 : 0})` }}
                    />
                  </span>
                  <span
                    className={`mt-2 block text-left font-mono text-[10px] uppercase tracking-wider transition-opacity ${
                      i === active ? "opacity-100" : "opacity-40 group-hover:opacity-80"
                    }`}
                  >
                    {it.title}
                  </span>
                </button>
              ))}
            </div>
            <motion.span
              className="hidden h-8 w-8 rounded-full border border-line-strong sm:block"
              style={{ rotate: dial }}
            >
              <span className="mx-auto mt-1 block h-2 w-px bg-fg" />
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatusDot({ live }: { live: boolean }) {
  return (
    <span className="relative flex h-2 w-2">
      {live && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e] opacity-60" />}
      <span className={`relative inline-flex h-2 w-2 rounded-full ${live ? "bg-[#22c55e]" : "bg-startups"}`} />
    </span>
  );
}
