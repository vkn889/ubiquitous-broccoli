import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import {
  graph,
  webPageSchema,
  breadcrumbSchema,
} from "@/lib/structured-data";
import { education } from "@/data/education";
import { About } from "@/components/about";
import { FadeUp } from "@/components/fade-up";
import { siteConfig } from "@/data/site-config";

const description = `The background, education, and work history of ${siteConfig.name}: research at the University of Washington, founding the F*Cancer Foundation, and teaching programming.`;

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "profile",
    url: `${siteConfig.url}/about`,
    title: `About | ${siteConfig.name}`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `About | ${siteConfig.name}`,
    description,
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path: "/about",
            name: `About | ${siteConfig.name}`,
            description,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        )}
      />
      <main className="pt-16">
        <About />
        <section className="mx-auto w-full max-w-[1440px] px-5 pb-28 sm:px-8 lg:px-12" aria-labelledby="education">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:gap-20">
            <h2 id="education" className="font-display text-[clamp(2.4rem,5vw,4rem)] italic leading-none">
              Education
            </h2>
            <ul className="border-t border-line">
              {education.map((entry, i) => (
                <FadeUp key={entry.institution} delay={i * 0.06}>
                  <li className="grid gap-1 border-b border-line py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-muted sm:pt-1">
                      {entry.dateRange.replace(" to ", " – ")}
                    </span>
                    <div>
                      <p className="text-[15px] font-medium">{entry.institution}</p>
                      <p className="text-[14px] text-muted">{entry.credential}</p>
                      <p className="mt-1 text-[14px] text-faint">{entry.focus}</p>
                    </div>
                  </li>
                </FadeUp>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
