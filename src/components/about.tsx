"use client";

import { motion } from "framer-motion";
import { bio } from "@/data/education";
import { experience } from "@/data/experience";
import { RevealWords, ScrollLitText } from "@/components/reveal-words";

const firstSentence = (s: string) => s.split(/(?<=\.)\s/)[0];

/**
 * About + experience. Sticky label on the left, a statement that lights up
 * word by word as you scroll, then a quiet experience list.
 */
export function About() {
  return (
    <section id="about" className="relative mx-auto w-full max-w-[1440px] scroll-mt-10 px-5 py-28 sm:px-8 lg:px-12">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:gap-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="font-display text-[clamp(3rem,7vw,6rem)] leading-[0.9] tracking-[-0.02em]">
            <RevealWords text="About" />
          </h2>
          <Orbit />
        </div>

        <div>
          <ScrollLitText
            text={bio[3]}
            className="font-display text-[clamp(1.9rem,3.6vw,3.3rem)] leading-[1.08] tracking-[-0.01em]"
          />

          <div className="mt-14 grid gap-6 text-[15px] leading-relaxed text-muted md:grid-cols-2">
            <p>{bio[0]}</p>
            <p>{bio[1]}</p>
          </div>

          <h3 className="mt-20 mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Experience</h3>
          <ul className="border-t border-line">
            {experience.map((e, i) => (
              <motion.li
                key={e.org + e.title}
                className="group grid gap-1 border-b border-line py-5 sm:grid-cols-[11rem_1fr] sm:gap-6"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted sm:pt-1">
                  {e.dateRange.replace(" to ", " – ")}
                </span>
                <div>
                  <p className="text-[15px] font-medium transition-transform duration-500 group-hover:translate-x-1">
                    {e.org}
                  </p>
                  <p className="text-[14px] text-muted">{e.title}</p>
                  <p className="mt-1 text-[14px] text-faint">{firstSentence(e.description)}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** four category dots orbiting a center, like a little diagram in a lab book */
function Orbit() {
  const colors = ["var(--c-startups)", "var(--c-research)", "var(--c-web)", "var(--c-games)"];
  return (
    <div className="relative mt-10 hidden h-44 w-44 lg:block" aria-hidden="true">
      <div className="absolute inset-0 rounded-full border border-dashed border-line-strong" />
      <div className="absolute inset-[30%] rounded-full border border-line" />
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      >
        {colors.map((c, i) => {
          const a = (i / colors.length) * Math.PI * 2;
          return (
            <span
              key={c}
              className="absolute h-4 w-4 rounded-full"
              style={{
                background: c,
                left: `calc(50% + ${Math.cos(a) * 50}% - 8px)`,
                top: `calc(50% + ${Math.sin(a) * 50}% - 8px)`,
              }}
            />
          );
        })}
      </motion.div>
      <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fg" />
      <span className="absolute -bottom-6 left-0 font-mono text-[10px] uppercase tracking-[0.2em] text-faint">fig. 02 &nbsp; orbit</span>
    </div>
  );
}
