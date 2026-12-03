"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

type Box = { top: number; left: number; width: number; height: number; radius: string };
type Flight = { href: string; from: Box; color: string };

const Ctx = createContext<(href: string, el: HTMLElement, color: string) => void>(() => {});

/** open a project by growing the clicked shape until it fills the screen */
export const useOpenProject = () => useContext(Ctx);

/**
 * Lives in the root layout so the colored shape survives the route change:
 * it expands from the clicked tile, the new page loads underneath, then it
 * fades away.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [flight, setFlight] = useState<Flight | null>(null);
  const [landed, setLanded] = useState(false);
  const pushed = useRef(false);

  const open = useCallback(
    (href: string, el: HTMLElement, color: string) => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        router.push(href);
        return;
      }
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      router.prefetch(href);
      setLanded(false);
      pushed.current = false;
      setFlight({
        href,
        color,
        from: {
          top: r.top,
          left: r.left,
          width: r.width,
          height: r.height,
          radius: `${cs.borderTopLeftRadius} ${cs.borderTopRightRadius} ${cs.borderBottomRightRadius} ${cs.borderBottomLeftRadius}`,
        },
      });
    },
    [router],
  );

  // the new page has rendered underneath: let the shape go
  useEffect(() => {
    if (flight && pathname === flight.href) setLanded(true);
  }, [pathname, flight]);

  return (
    <Ctx.Provider value={open}>
      {children}
      <AnimatePresence onExitComplete={() => setFlight(null)}>
        {flight && !landed && (
          <motion.div
            key={flight.href}
            aria-hidden="true"
            className="fixed z-[95]"
            style={{ background: flight.color }}
            initial={{ ...flight.from, borderRadius: flight.from.radius }}
            animate={{
              top: 0,
              left: 0,
              width: window.innerWidth,
              height: window.innerHeight,
              borderRadius: "0px 0px 0px 0px",
            }}
            exit={{ opacity: 0, transition: { duration: 0.5, delay: 0.1 } }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            onAnimationComplete={() => {
              if (pushed.current) return;
              pushed.current = true;
              window.scrollTo(0, 0);
              router.push(flight.href);
            }}
          />
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}
