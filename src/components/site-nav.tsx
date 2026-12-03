"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { siteConfig } from "@/data/site-config";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Index", href: "/#index" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

const EGG =
  "Hi, I'm Viraat. I make startups, research tools, websites and games, mostly where biology meets code. You found the secret note. ok bye~";

/**
 * Tiny top bar. Text sits in a mix-blend-difference layer so it stays legible
 * over every colored stage. Hides on scroll down, returns on scroll up.
 * Hovering the name opens a little note whose words blur in one by one.
 */
export function SiteNav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [egg, setEgg] = useState(false);
  const [time, setTime] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > 160 && y > prev);
    if (y > 160 && y > prev) setEgg(false);
  });

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "America/Los_Angeles",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 text-white mix-blend-difference"
        initial={false}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 w-full items-center justify-between px-5 text-[13px] sm:px-8 lg:px-12"
        >
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="font-medium tracking-tight"
              onMouseEnter={() => setEgg(true)}
              onMouseLeave={() => setEgg(false)}
              onFocus={() => setEgg(true)}
              onBlur={() => setEgg(false)}
            >
              {siteConfig.name}
            </Link>
            <span className="hidden font-mono text-[11px] opacity-50 md:inline" suppressHydrationWarning>
              {time ? `Seattle ${time}` : " "}
            </span>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <ul className="flex items-center">
              {links.map((l, i) => (
                <li key={l.href} className={i === 1 ? "hidden sm:block" : undefined}>
                  <Link href={l.href} className="group block px-2 py-1">
                    <span className="relative block overflow-hidden leading-[1.3]">
                      <span className="block transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:-translate-y-full">
                        {l.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 block translate-y-full font-display text-[15px] italic leading-[1.15] transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:translate-y-0"
                      >
                        {l.label}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <ThemeToggle className="ml-1" />
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {egg && (
          <motion.div
            role="note"
            className="fixed left-5 top-14 z-50 w-[300px] rounded-2xl border border-line bg-card/85 p-4 text-[13px] leading-relaxed text-fg shadow-[0_8px_32px_rgba(0,0,0,0.08)] backdrop-blur-xl sm:left-8 lg:left-12"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            {EGG.split(" ").map((w, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, filter: "blur(4px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.4, delay: i * 0.035 }}
              >
                {w}&nbsp;
              </motion.span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
