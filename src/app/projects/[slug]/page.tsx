import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getProject, nextProject, projects, statusLabel } from "@/data/work";
import { siteConfig } from "@/data/site-config";
import { ProjectArt } from "@/components/project-art";
import { RevealWords } from "@/components/reveal-words";
import { FadeUp } from "@/components/fade-up";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { graph, webPageSchema, breadcrumbSchema, projectSchema } from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.brief,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: {
      type: "article",
      url: `${siteConfig.url}/projects/${p.slug}`,
      title: `${p.title} | ${siteConfig.name}`,
      description: p.brief,
    },
    twitter: { card: "summary_large_image", title: `${p.title} | ${siteConfig.name}`, description: p.brief },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = nextProject(p.slug);
  const cat = categories[p.category];

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: `/projects/${p.slug}`, name: `${p.title} | ${siteConfig.name}`, description: p.brief }),
          projectSchema(p),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: p.title, path: `/projects/${p.slug}` },
          ]),
        )}
      />
      <main className="mx-auto w-full max-w-[1440px] px-5 pt-28 sm:px-8 lg:px-12">
        <FadeUp>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            <Link href="/#index" className="group inline-flex items-center gap-2 hover:text-fg">
              <span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">←</span> Index
            </Link>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: cat.color }} />
              {cat.title}
            </span>
            <span>No. {String(i + 1).padStart(2, "0")}</span>
            <span>{statusLabel[p.status]}</span>
          </div>
        </FadeUp>

        <h1 className="mt-6 font-display text-[clamp(3.5rem,11vw,10rem)] leading-[0.88] tracking-[-0.03em]">
          <RevealWords text={p.title} />
        </h1>
        <FadeUp delay={0.2}>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">{p.brief}</p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <div
            className="stage mt-12 rounded-[28px] p-5 sm:p-10 lg:p-14"
            style={{ "--stage-l": p.palette.bg, "--stage-d": p.palette.bgDark } as React.CSSProperties}
          >
            <ProjectArt project={p} layout={i} index={i} />
          </div>
        </FadeUp>

        <div className="mt-20 grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <FadeUp>
            <h2 className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Overview</h2>
            <div className="space-y-5 font-display text-[clamp(1.4rem,2.3vw,2rem)] leading-[1.25]">
              {p.description.map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <dl className="divide-y divide-line border-y border-line text-[14px]">
              <Fact label="Category">{cat.label}</Fact>
              <Fact label="Status">{statusLabel[p.status]}</Fact>
              <Fact label="Stack">
                <span className="flex flex-wrap justify-end gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full border border-line-strong px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider">
                      {t}
                    </span>
                  ))}
                </span>
              </Fact>
              {p.links.length > 0 && (
                <Fact label="Links">
                  <span className="flex flex-col items-end gap-1">
                    {p.links.map((l) => (
                      <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="u-link">
                        {l.label} ↗
                      </a>
                    ))}
                  </span>
                </Fact>
              )}
            </dl>

            <h2 className="mb-4 mt-12 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Highlights</h2>
            <ol className="space-y-3 text-[15px]">
              {p.highlights.map((h, n) => (
                <li key={h} className="flex gap-4">
                  <span className="font-mono text-[11px] text-muted tabular-nums leading-[1.9]">
                    {String(n + 1).padStart(2, "0")}
                  </span>
                  {h}
                </li>
              ))}
            </ol>
          </FadeUp>
        </div>

        <section className="mt-28" aria-labelledby="screens">
          <div className="mb-6 flex items-baseline justify-between border-b border-line pb-3">
            <h2 id="screens" className="font-display text-3xl italic">
              Screens
            </h2>
            {!p.images?.length && (
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Arriving soon</span>
            )}
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {p.images?.length
              ? p.images.map((src, n) => (
                  <FadeUp key={src} delay={n * 0.08}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={`${p.title} screenshot ${n + 1}`} className="w-full rounded-2xl border border-line" />
                  </FadeUp>
                ))
              : [1, 2, 3].map((n) => (
                  <FadeUp key={n} delay={n * 0.08}>
                    <figure
                      className="stage rounded-2xl p-4"
                      style={{ "--stage-l": p.palette.bg, "--stage-d": p.palette.bgDark } as React.CSSProperties}
                    >
                      <ProjectArt project={p} layout={i + n} index={i} labels={false} />
                      <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-wider text-muted">
                        fig. {String(n).padStart(2, "0")}
                      </figcaption>
                    </figure>
                  </FadeUp>
                ))}
          </div>
        </section>

        <Link
          href={`/projects/${next.slug}`}
          data-cursor="Next"
          className="group mt-28 mb-10 grid items-center gap-8 border-t border-line pt-10 md:grid-cols-[1fr_320px]"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Next specimen</span>
            <p className="mt-3 font-display text-[clamp(3rem,8vw,7rem)] leading-[0.9] tracking-[-0.02em] transition-transform duration-700 [transition-timing-function:var(--ease-out)] group-hover:translate-x-4 group-hover:italic">
              {next.title} <span aria-hidden="true" className="inline-block transition-transform duration-500 group-hover:translate-x-3">→</span>
            </p>
          </div>
          <div
            className="stage rounded-2xl p-3 transition-transform duration-700 [transition-timing-function:var(--ease-out)] group-hover:-rotate-2 group-hover:scale-[1.03]"
            style={{ "--stage-l": next.palette.bg, "--stage-d": next.palette.bgDark } as React.CSSProperties}
          >
            <ProjectArt project={next} layout={projects.indexOf(next)} index={projects.indexOf(next)} labels={false} still />
          </div>
        </Link>
      </main>
      <Footer />
    </>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-6 py-3.5">
      <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{label}</dt>
      <dd className="text-right">{children}</dd>
    </div>
  );
}
