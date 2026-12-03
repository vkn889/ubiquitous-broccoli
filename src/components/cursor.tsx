"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";

/**
 * A dot that tracks the pointer exactly, and a ring that lags behind on a
 * spring. Hovering anything with `data-cursor="Label"` swells the ring into a
 * labelled bubble. Links and buttons just make the ring grow.
 * Fine pointers only; touch devices keep their normal behaviour.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);
  const [down, setDown] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 320, damping: 30, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 320, damping: 30, mass: 0.6 });
  const pathname = usePathname();

  // the hovered element is gone after a navigation
  useEffect(() => {
    setLabel(null);
    setHovering(false);
  }, [pathname]);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const inspect = (target: Element | null) => {
      const labelled = target?.closest?.("[data-cursor]") as HTMLElement | null;
      setLabel(labelled?.dataset.cursor || null);
      setHovering(!!target?.closest?.("a, button, [role='button']"));
    };
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      inspect(e.target as Element | null);
    };
    // content moves under a still pointer while scrolling, so re-check what's under it
    const scroll = () => inspect(document.elementFromPoint(x.get(), y.get()));
    const leave = () => setVisible(false);
    const press = () => setDown(true);
    const release = () => setDown(false);

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
    };
  }, [x, y]);

  if (!enabled) return null;

  const size = label ? 88 : hovering ? 46 : 30;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div
        className="absolute left-0 top-0 grid place-items-center rounded-full"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: size,
          height: size,
          opacity: visible ? 1 : 0,
          scale: down ? 0.85 : 1,
          backgroundColor: label ? "var(--fg)" : "rgba(0,0,0,0)",
          borderColor: label ? "var(--fg)" : "var(--faint)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      >
        <div className="absolute inset-0 rounded-full border" style={{ borderColor: "inherit" }} />
        <AnimatePresence>
          {label && (
            <motion.span
              key={label}
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-page"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.2 }}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
      <motion.div
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-fg"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible && !label ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}
