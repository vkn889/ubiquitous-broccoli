"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projectsIn, type Project } from "@/data/work";
import { EASE, LAYOUTS, Pattern, layoutAt, tileStyle, useWidth } from "@/components/project-art";
import { useOpenProject } from "@/components/page-transition";
import { Intro, type IntroTarget } from "@/components/intro";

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
 * No text. On the first visit of a session the opening animation (intro.tsx)
 * divides one cell into these seven and hands over to them.
 */

/** the color a tile mostly reads as, per pattern kind (see Pattern) */
const DOMINANT = [0, 1, 3, 3, 0, 1, 2];

type Mode = "pending" | "intro" | "done";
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
  // "pending" until mounted; then either play the intro (first visit this
  // session) or show the mosaic straight away
  const [mode, setMode] = useState<Mode>("pending");
  const [targets, setTargets] = useState<IntroTarget[]>([]);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const skip = !!root.dataset.seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = ref.current;
    if (skip || !el) {
      root.dataset.seen = "1";
      setMode("done");
      return;
    }
    window.scrollTo(0, 0);
    root.style.overflow = "hidden";
    const r = el.getBoundingClientRect();
    const up = window.matchMedia("(max-aspect-ratio: 4/5)").matches;
    setTargets(
      layoutAt(FIRST_LAYOUT).map((t, i) => {
        const box = up
          ? { x: (t.y / 10) * r.width, y: (t.x / 16) * r.height, w: (t.h / 10) * r.width, h: (t.w / 16) * r.height }
          : { x: (t.x / 16) * r.width, y: (t.y / 10) * r.height, w: (t.w / 16) * r.width, h: (t.h / 10) * r.height };
        const palette = (STARTUPS[i] ?? STARTUPS[(FIRST_LAYOUT + 2) % STARTUPS.length]).palette.tiles;
        return {
          cx: r.left + box.x + box.w / 2,
          cy: r.top + box.y + box.h / 2,
          w: box.w,
          h: box.h,
          color: palette[STARTUPS[i] ? DOMINANT[i] : 1],
        };
      }),
    );
    setMode("intro");
    return () => {
      root.style.overflow = "";
    };
    // measured once, on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function finishIntro() {
    document.documentElement.dataset.seen = "1";
    document.documentElement.style.overflow = "";
    setMode("done");
  }

  // shuffling starts a beat after the mosaic has settled
  useEffect(() => {
    if (mode !== "done") return;
    const id = setTimeout(() => setEntered(true), 1400);
    return () => clearTimeout(id);
  }, [mode]);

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
              // hidden (but already full size) while the intro cells stand in
              opacity: mode !== "done" ? 0 : dim ? 0.28 : 1,
              scale: mode === "pending" ? 0.4 : hovered === i ? 1.03 : 1,
              filter: dim ? "saturate(0.2)" : "saturate(1)",
            },
            transition: {
              default: { duration: 0.9, ease: EASE, delay: i * 0.05 },
              opacity: { duration: 0.45 },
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
                default: { ...common.transition.default, delay: entered ? i * 0.05 : 0.1 + i * 0.07 },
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
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* opening animation: an opaque curtain (rendered on the server too, and
          hidden by CSS on repeat visits) with the dividing cells above it */}
      <AnimatePresence>
        {mode !== "done" && (
          <motion.div
            key="curtain"
            aria-hidden="true"
            className="intro-curtain fixed inset-0 z-[90] bg-page"
            initial={false}
            animate={mode === "intro" ? { opacity: [1, 1, 0] } : { opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            transition={{ duration: 2.6, times: [0, 0.62, 1], ease: "easeInOut" }}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {mode === "intro" && targets.length > 0 && (
          <motion.div key="cells" exit={{ opacity: 0, transition: { duration: 0.45 } }}>
            <Intro targets={targets} onDone={finishIntro} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
