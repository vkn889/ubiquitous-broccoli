"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projectsIn, type Project } from "@/data/work";
import { EASE, LAYOUTS, Pattern, layoutAt, tileStyle, useWidth } from "@/components/project-art";
import { useOpenProject } from "@/components/page-transition";

const SHUFFLE_MS = 2200;
/**
 * Every corner fully rounded, so tiles are always pills or circles. A huge px
 * radius gets clamped by the browser to half the shorter side, which keeps the
 * shapes round from the very first frame, before anything is measured.
 */
const ROUND = "9999px";
const oval = (box: ReturnType<typeof tileStyle>) => ({
  ...box,
  borderTopLeftRadius: ROUND,
  borderTopRightRadius: ROUND,
  borderBottomRightRadius: ROUND,
  borderBottomLeftRadius: ROUND,
});
/** the all-pills composition, shown first */
const FIRST_LAYOUT = 1;
const STARTUPS = projectsIn("startups");

/**
 * The landing page is the work. Seven ovals, one per startup (plus one extra
 * shape), start as a row of pills and reshuffle into a new composition every
 * couple of seconds, always staying rounded. Hovering freezes the mosaic,
 * spotlights the oval under the cursor and tints the page with its color;
 * clicking grows that oval until it fills the screen and opens the project.
 * No text.
 */
export function Landing() {
  const startups = STARTUPS;
  const reduced = useReducedMotion();
  const open = useOpenProject();
  const [ref, width] = useWidth();
  // portrait screens get the grid stood upright (10 x 16)
  const [upright, setUpright] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-aspect-ratio: 4/5)");
    const sync = () => setUpright(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const unit = width / (upright ? 10 : 16);
  const [layout, setLayout] = useState(FIRST_LAYOUT);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  // wait for the preloader the first time, not on return visits
  const [delay] = useState(() =>
    typeof document !== "undefined" && document.documentElement.dataset.seen ? 0.1 : 1.9,
  );
  // the entrance delay only applies to the first appearance, not to shuffles
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setEntered(true), (delay + 1.4) * 1000);
    return () => clearTimeout(id);
  }, [delay]);

  useEffect(() => {
    if (paused || reduced || !entered) return;
    const id = setInterval(() => {
      setLayout((cur) => {
        let next = cur;
        while (next === cur) next = Math.floor(Math.random() * LAYOUTS.length);
        return next;
      });
    }, SHUFFLE_MS);
    return () => clearInterval(id);
  }, [paused, reduced, entered]);

  // tint the whole page with the hovered project
  useEffect(() => {
    const root = document.documentElement;
    const p = hovered !== null ? startups[hovered] : null;
    if (p) {
      root.style.setProperty("--tint-l", p.palette.bg);
      root.style.setProperty("--tint-d", p.palette.bgDark);
      root.dataset.tinted = "1";
    } else {
      delete root.dataset.tinted;
    }
    return () => {
      delete root.dataset.tinted;
    };
  }, [hovered, startups]);


  const tiles = layoutAt(layout);

  return (
    <section aria-label="Featured work" className="relative grid h-svh place-items-center px-5 pb-10 pt-20 sm:px-8 lg:px-12">
      <h1 className="sr-only">Viraat Nellutla: startups, research, websites and games</h1>
      <div
        ref={ref}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => {
          setPaused(false);
          setHovered(null);
        }}
        className="relative"
        style={
          upright
            ? { width: "min(100%, calc((100svh - 9rem) * 0.625))", aspectRatio: "10 / 16" }
            : { width: "min(100%, calc((100svh - 9rem) * 1.6))", aspectRatio: "16 / 10" }
        }
      >
        {tiles.map((tile, i) => {
          const p: Project | undefined = startups[i];
          const colors = (p ?? startups[0]).palette.tiles;
          const dim = hovered !== null && hovered !== i;
          const common = {
            className: "absolute overflow-hidden",
            style: { zIndex: hovered === i ? 5 : i >= 5 ? 3 : i === 1 ? 1 : 2 },
            // grow in place, from the first (pills) composition
            initial: { ...oval(tileStyle(tile, unit, upright)), opacity: 0, scale: 0.4 },
            animate: {
              ...oval(tileStyle(tile, unit, upright)),
              opacity: dim ? 0.28 : 1,
              scale: hovered === i ? 1.03 : 1,
              filter: dim ? "saturate(0.2)" : "saturate(1)",
            },
            transition: {
              default: { duration: 0.9, ease: EASE, delay: i * 0.05 },
              opacity: { duration: 0.35 },
              filter: { duration: 0.35 },
              scale: { type: "spring" as const, stiffness: 260, damping: 22 },
            },
          };

          if (!p) {
            // the extra shape: decorative, not a link
            return (
              <motion.div key="extra" aria-hidden="true" {...common}>
                <Pattern kind={5} colors={startups[(layout + 2) % startups.length].palette.tiles} glyph="" />
              </motion.div>
            );
          }

          return (
            <motion.a
              key={p.slug}
              href={`/projects/${p.slug}`}
              aria-label={`${p.title}: ${p.brief}`}
              onPointerEnter={() => setHovered(i)}
              onFocus={() => {
                setPaused(true);
                setHovered(i);
              }}
              onBlur={() => {
                setPaused(false);
                setHovered(null);
              }}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                e.preventDefault();
                open(`/projects/${p.slug}`, e.currentTarget, colors[0]);
              }}
              {...common}
              transition={{
                ...common.transition,
                default: { ...common.transition.default, delay: entered ? i * 0.05 : delay + i * 0.07 },
              }}
            >
              {p.images?.[0] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.images[0]} alt="" className="h-full w-full object-cover" />
              ) : (
                <Pattern kind={i} colors={colors} glyph={p.glyph} />
              )}
              <AnimatePresence>
                {hovered === i && i !== 1 && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 grid place-items-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <motion.span
                      className="grid aspect-square place-items-center rounded-full font-display leading-none"
                      style={{
                        background: colors[1],
                        color: colors[2],
                        width: `${Math.min(tile.w, tile.h) * unit * 0.62}px`,
                        fontSize: `${Math.min(tile.w, tile.h) * unit * 0.26}px`,
                      }}
                      initial={{ scale: 0, rotate: -40 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, rotate: 40 }}
                      transition={{ type: "spring", stiffness: 320, damping: 18 }}
                    >
                      {p.glyph}
                    </motion.span>
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.a>
          );
        })}
      </div>

      {/* scroll cue: a cell that sinks */}
      <motion.span
        aria-hidden="true"
        className="absolute bottom-5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-fg"
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 0.5 } : { opacity: [0, 0.7, 0], y: [-6, 10, 18] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: delay + 0.8 }}
      />
    </section>
  );
}
