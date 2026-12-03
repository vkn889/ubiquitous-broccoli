"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/site-config";
import { RevealWords } from "@/components/reveal-words";

const TOPICS = [
  {
    q: "Why selectivity is the unsolved half of binder design",
    a: "Design tools can make binders faster than anyone can prove they are selective, and no two labs check the same way. That gap is why CrossBind exists.",
    href: "/projects/crossbind",
  },
  {
    q: "Making music with nothing but your hands",
    a: "In HandJam, pinches bend pitch and speed, raised arms sweep the filter, and combos like Bass Drop and Tape Stop are how you score.",
    href: "/projects/handjam",
  },
  {
    q: "A pixel pet that lives in your laptop's notch",
    a: "Molt breathes, blinks, follows your pointer, and sits at its own little laptop while your coding agents work.",
    href: "/projects/molt",
  },
  {
    q: "Games where the getaway is a natural disaster",
    a: "Eye of the Heist is a multiplayer heist where the hard part is escaping while the map falls apart around you.",
    href: "/projects/eye-of-the-heist",
  },
];

/**
 * Contact. Big "Say hi", the links, a copy-email button with a toast, and a
 * few expandable conversation starters.
 */
export function Contact() {
  const [toast, setToast] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setToast(true);
      setTimeout(() => setToast(false), 2200);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  }

  return (
    <section id="contact" className="relative mx-auto w-full max-w-[1440px] scroll-mt-10 px-5 py-28 sm:px-8 lg:px-12">
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="font-display text-[clamp(4rem,12vw,10rem)] leading-[0.85] tracking-[-0.03em]">
            <RevealWords text="Say hi." />
          </h2>
          <p className="mt-8 max-w-md text-[15px] leading-relaxed text-muted">
            Always open to chatting with researchers, builders, and other students. If you are working on
            something at the edge of biology and code, I would love to hear about it.
          </p>

          <ul className="mt-10 border-t border-line">
            {siteConfig.socialLinks.map((l) => (
              <li key={l.label} className="border-b border-line">
                <a
                  href={l.url}
                  target={l.url.startsWith("mailto:") ? undefined : "_blank"}
                  rel={l.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="group flex items-baseline justify-between py-4"
                >
                  <span className="text-[15px] font-medium">{l.label}</span>
                  <span className="flex items-center gap-3 font-mono text-[12px] text-muted transition-colors group-hover:text-fg">
                    {l.handle}
                    <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      ↗
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={copy}
            className="group mt-8 inline-flex items-center gap-3 rounded-full border border-line-strong px-5 py-3 font-mono text-[12px] transition-colors hover:bg-fg hover:text-page"
          >
            <span className="relative block h-4 w-4" aria-hidden="true">
              <span className="absolute left-0 top-0 h-3 w-3 rounded-[3px] border border-current transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-[3px] border border-current bg-page transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:bg-fg" />
            </span>
            Copy email
          </button>
        </div>

        <div>
          <p className="font-display text-3xl italic leading-tight sm:text-4xl">
            Don&apos;t want to talk about resumes?
          </p>
          <p className="mt-2 text-[15px] text-muted">I would happily go on about:</p>
          <ul className="mt-8 space-y-3">
            {TOPICS.map((t, i) => {
              const isOpen = open === i;
              return (
                <motion.li
                  key={t.q}
                  layout
                  className="overflow-hidden rounded-2xl border border-line bg-card/60"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px]"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ background: ["var(--c-startups)", "var(--c-games)", "var(--c-research)", "var(--c-web)"][i] }}
                      />
                      {t.q}
                    </span>
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      className="text-xl leading-none text-muted"
                    >
                      +
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="px-5 pb-5 pl-[2.6rem] text-[14px] leading-relaxed text-muted">
                          {t.a}{" "}
                          <Link href={t.href} className="u-link text-fg">
                            Read more
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            className="fixed bottom-6 left-1/2 z-50 flex items-center gap-3 rounded-full border border-line bg-card/90 px-4 py-2.5 text-[13px] shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-xl"
            initial={{ opacity: 0, y: 24, x: "-50%", scale: 0.9 }}
            animate={{ opacity: 1, y: 0, x: "-50%", scale: 1 }}
            exit={{ opacity: 0, y: 24, x: "-50%", scale: 0.9 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-[#22c55e] text-[11px] text-white">✓</span>
            Email copied. Talk soon!
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
