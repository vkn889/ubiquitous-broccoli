"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { siteConfig } from "@/data/site-config";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

const EGG =
  "Hi, I'm Viraat. I make startups, research tools, websites and games, mostly where biology meets code. You found the secret note. ok bye~";

/**
 * Tiny top bar. Text sits in a mix-blend-difference layer so it stays legible
 * over every colored stage. Hides on scroll down, returns on scroll up.
 * Hovering the name opens a little note whose words blur in one by one.
 * On the home page the name stays hidden over the landing mosaic and fades in
 * once you scroll past it.
 */
export function SiteNav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [egg, setEgg] = useState(false);
  const onHome = usePathname() === "/";
  const [pastLanding, setPastLanding] = useState(false);
  const showName = !onHome || pastLanding;

  useEffect(() => {
    setPastLanding(window.scrollY > window.innerHeight * 0.8);
  }, [onHome]);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > 160 && y > prev);
    if (y > 160 && y > prev) setEgg(false);
    setPastLanding(y > window.innerHeight * 0.8);
  });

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
              aria-hidden={!showName}
              tabIndex={showName ? undefined : -1}
              className={`font-medium tracking-tight transition-opacity duration-500 ${
                showName ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
              onMouseEnter={() => setEgg(true)}
              onMouseLeave={() => setEgg(false)}
              onFocus={() => setEgg(true)}
              onBlur={() => setEgg(false)}
            >
              {siteConfig.name}
            </Link>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <ul className="flex items-center">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group block px-2 py-1">
                    <span className="relative block overflow-hidden leading-[1.3]">
                      <span className="block transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:-translate-y-full">
                        {l.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 block translate-y-full font-display text-[14px] font-extrabold leading-[1.3] transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:translate-y-0"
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
