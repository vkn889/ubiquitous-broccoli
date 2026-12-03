"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/data/work";
import { cn } from "@/lib/utils";

/**
 * A 16 x 10 mosaic of seven tiles. Each layout moves the tiles around and
 * reshapes their corners (circles, pills, quarter circles, arches, cells
 * mid-division). Switching `layout` or `project` morphs between them.
 *
 * Corner radii are multiples of the tile's shorter side, converted to px from
 * the measured width, so circles stay circles and pills stay pills while they
 * animate.
 */

type Corner = [number, number, number, number]; // tl, tr, br, bl
type Tile = { x: number; y: number; w: number; h: number; r: Corner };

const O: Corner = [0, 0, 0, 0];
const C: Corner = [0.5, 0.5, 0.5, 0.5];
const B: Corner = [0.14, 0.14, 0.14, 0.14];
const ARCH: Corner = [0.5, 0.5, 0, 0];
const BOWL: Corner = [0, 0, 0.5, 0.5];

const t = (x: number, y: number, w: number, h: number, r: Corner): Tile => ({ x, y, w, h, r });

export const LAYOUTS: Tile[][] = [
  // 0 blocks + quarters
  [
    t(0, 0, 5, 5, C),
    t(5, 0, 6, 10, O),
    t(11, 0, 5, 5, [0, 0, 0, 1]),
    t(0, 5, 5, 5, O),
    t(11, 5, 5, 5, [1, 0, 0, 0]),
    t(13, 7, 3, 3, C),
    t(2, 7, 3, 3, [0, 1, 0, 0]),
  ],
  // 1 pills
  [
    t(0, 1, 3, 9, C),
    t(3, 0, 3, 10, C),
    t(6, 2, 3, 8, C),
    t(9, 0, 3, 7, C),
    t(12, 1, 4, 9, C),
    t(9, 7, 3, 3, C),
    t(6, 0, 3, 2, C),
  ],
  // 2 one big cell and its satellites
  [
    t(0, 0, 10, 10, C),
    t(10, 0, 6, 6, C),
    t(10, 6, 4, 4, C),
    t(14, 6, 2, 2, C),
    t(14, 8, 2, 2, C),
    t(3, 3, 4, 4, C),
    t(6, 6, 3, 3, C),
  ],
  // 3 arches
  [
    t(0, 2, 4, 8, ARCH),
    t(4, 0, 4, 10, ARCH),
    t(8, 4, 4, 6, ARCH),
    t(12, 1, 4, 9, ARCH),
    t(8, 0, 4, 4, BOWL),
    t(5, 1, 2, 2, C),
    t(0, 0, 4, 2, [0, 0, 1, 0]),
  ],
  // 4 bento
  [
    t(0, 0, 7, 6, B),
    t(7, 0, 9, 4, B),
    t(7, 4, 4, 6, B),
    t(11, 4, 5, 6, B),
    t(0, 6, 4, 4, B),
    t(4, 6, 3, 4, B),
    t(13, 1, 2, 2, C),
  ],
  // 5 mitosis: one cell becoming two
  [
    t(1, 1, 8, 8, C),
    t(7, 1, 8, 8, C),
    t(0, 0, 3, 3, C),
    t(13, 7, 3, 3, C),
    t(7, 4, 2, 2, C),
    t(4, 8, 2, 2, C),
    t(14, 0, 2, 2, C),
  ],
];

const EASE = [0.645, 0.045, 0.355, 1] as const;

type Props = {
  project: Project;
  layout?: number;
  className?: string;
  /** show "fig." specimen labels on tiles */
  labels?: boolean;
  /** index used for the specimen number */
  index?: number;
  /** skip the morph on first paint */
  still?: boolean;
};

export function ProjectArt({ project, layout = 0, className, labels = true, index = 0, still }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [unit, setUnit] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setUnit(entry.contentRect.width / 16));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const tiles = LAYOUTS[((layout % LAYOUTS.length) + LAYOUTS.length) % LAYOUTS.length];
  const [c0, c1, c2, c3] = project.palette.tiles;

  return (
    <div
      ref={ref}
      className={cn("relative aspect-[16/10] w-full select-none", className)}
      style={{ containerType: "inline-size" }}
      aria-hidden="true"
    >
      {tiles.map((tile, i) => {
        const side = Math.min(tile.w, tile.h) * unit;
        const r = tile.r.map((v) => `${v * side}px`);
        const image = project.images?.[i === 1 ? 0 : i === 3 ? 1 : -1];
        return (
          <motion.div
            key={i}
            className="absolute overflow-hidden"
            style={{ zIndex: i >= 5 ? 3 : i === 1 ? 1 : 2 }}
            initial={still ? false : { opacity: 0, scale: 0.6 }}
            animate={{
              left: `${(tile.x / 16) * 100}%`,
              top: `${(tile.y / 10) * 100}%`,
              width: `${(tile.w / 16) * 100}%`,
              height: `${(tile.h / 10) * 100}%`,
              borderTopLeftRadius: r[0],
              borderTopRightRadius: r[1],
              borderBottomRightRadius: r[2],
              borderBottomLeftRadius: r[3],
              opacity: 1,
              scale: 1,
            }}
            transition={{ duration: 0.9, ease: EASE, delay: i * 0.045 }}
          >
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={project.slug}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.15 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.1 + i * 0.04 }}
              >
                {image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={image} alt="" className="h-full w-full object-cover" />
                ) : (
                  <Pattern kind={i} colors={[c0, c1, c2, c3]} glyph={project.glyph} />
                )}
              </motion.div>
            </AnimatePresence>
            {labels && (i === 3 || i === 0) && unit > 14 && (
              <span
                className="pointer-events-none absolute bottom-[8%] left-[9%] font-mono text-[10px] tracking-wider"
                style={{ color: i === 0 ? c3 : c0, mixBlendMode: "difference" }}
              >
                {i === 0 ? `No. ${String(index + 1).padStart(2, "0")}` : `fig. ${String(i).padStart(2, "0")}`}
              </span>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

function Pattern({ kind, colors, glyph }: { kind: number; colors: string[]; glyph: string }) {
  const [c0, c1, c2, c3] = colors;
  switch (kind) {
    case 0:
      return <div className="h-full w-full" style={{ background: c0 }} />;
    case 1:
      // the big tile: glyph on color, with a slow orbit ring
      return (
        <div className="relative grid h-full w-full place-items-center" style={{ background: c1 }}>
          <div
            className="spin-slow absolute aspect-square w-[78%] rounded-full"
            style={{ border: `1.5px dashed ${c2}`, opacity: 0.55 }}
          />
          <span
            className="bob font-display leading-none"
            style={{ color: c2, fontSize: "17cqw" }}
          >
            {glyph}
          </span>
        </div>
      );
    case 2:
      return (
        <div
          className="h-full w-full"
          style={{
            backgroundColor: c3,
            backgroundImage: `radial-gradient(${c0} 26%, transparent 27%)`,
            backgroundSize: "18px 18px",
          }}
        />
      );
    case 3:
      return (
        <div
          className="h-full w-full"
          style={{
            backgroundColor: c3,
            backgroundImage: `linear-gradient(${c0}33 1px, transparent 1px), linear-gradient(90deg, ${c0}33 1px, transparent 1px)`,
            backgroundSize: "14px 14px",
          }}
        />
      );
    case 4:
      return (
        <div
          className="pattern-stripes h-full w-full"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, ${c0} 0 10px, ${c2} 10px 20px)`,
            backgroundSize: "56px 56px",
          }}
        />
      );
    case 5:
      return (
        <div
          className="h-full w-full"
          style={{
            background: `repeating-radial-gradient(circle at 50% 50%, ${c1} 0 6px, ${c2} 6px 12px)`,
          }}
        />
      );
    default:
      return (
        <div className="h-full w-full" style={{ background: `linear-gradient(to bottom, ${c2} 50%, ${c0} 50%)` }} />
      );
  }
}
