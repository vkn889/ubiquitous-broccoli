"use client";

/**
 * One cell divides into four, tints into the four category colors, then the
 * curtain lifts. Pure CSS + an SVG goo filter so it plays before hydration,
 * and an inline script in the layout skips it on repeat visits this session.
 * Once it finishes we mark the page as seen so client-side trips back home
 * don't replay it.
 */
export function Preloader() {
  return (
    <div
      aria-hidden="true"
      className="preloader fixed inset-0 z-[90] grid place-items-center bg-page"
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) document.documentElement.dataset.seen = "1";
      }}
    >
      <svg className="absolute h-0 w-0">
        <defs>
          <filter id="goo-preload">
            <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="blur" />
            <feColorMatrix
              in="blur"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
      <div className="relative h-64 w-64" style={{ filter: "url(#goo-preload)" }}>
        <span className="preloader-cell" />
        <span className="preloader-cell" />
        <span className="preloader-cell" />
        <span className="preloader-cell" />
      </div>
      <p className="preloader-count absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        Culturing specimens
      </p>
    </div>
  );
}
