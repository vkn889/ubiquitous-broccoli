import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "That page doesn't exist, or it hasn't been built yet.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-[1440px] flex-col items-start justify-center px-5 sm:px-8 lg:px-12">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Error 404 / specimen missing</p>
      <h1 className="mt-4 font-display text-[clamp(4rem,14vw,12rem)] leading-[0.85] tracking-[-0.03em]">
        Nothing <em>grew</em> here.
      </h1>
      <p className="mt-6 max-w-md text-[15px] text-muted">
        That page doesn&apos;t exist, or it hasn&apos;t been built yet.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-[13px] font-medium text-page transition-transform duration-300 hover:-translate-y-0.5"
      >
        Back home <span aria-hidden="true">→</span>
      </Link>
    </main>
  );
}
