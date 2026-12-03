# Viraat Nellutla, Portfolio

Personal portfolio at [viraatnellutla.me](https://viraatnellutla.me).

The look mixes two ideas: big serif type over a quiet, tiny-sans interface, and
shape-shifting tile mosaics that give every project its own colored stage. The
twist is that everything behaves like cells: one cell divides into four on load,
the hero's category "cells" merge with your cursor through a goo filter, and
every mosaic is labelled like a lab specimen.

## What's on the page

| Section | Component | Notes |
|---|---|---|
| Preloader | `components/preloader.tsx` | CSS-only cell division, plays once per session |
| Hero | `components/hero.tsx` | Word-by-word title, gooey metaball cells that follow the cursor |
| The Main Event | `components/main-event.tsx` | Pinned scroll stage; layout, color and title morph per startup |
| The Index | `components/project-index.tsx` | Research, web and games list with a floating preview that tilts with speed |
| About | `components/about.tsx` | Statement that lights up as you scroll, experience list |
| Contact | `components/contact.tsx` | Links, copy-email toast, expandable conversation starters |
| Footer | `components/footer.tsx` | Name marquee driven by scroll velocity |
| Case pages | `app/projects/[slug]/page.tsx` | One static page per project |

Site-wide: custom cursor (`cursor.tsx`), blend-mode nav with a hidden note on
the name (`site-nav.tsx`), and a theme toggle that reveals the new theme in a
circle from where you clicked (`theme-toggle.tsx`). All motion respects
`prefers-reduced-motion`.

## Editing content

| File | Controls |
|---|---|
| `src/data/work.ts` | Every project: category, status, copy, tags, links, mosaic palette and glyph |
| `src/data/site-config.ts` | Name, SEO, social links |
| `src/data/education.ts` | Bio paragraphs and education |
| `src/data/experience.ts` | Work history |

### Adding screenshots

Drop images into `public/projects/<slug>/` and list them on the project:

```ts
images: ["/projects/handjam/1.png", "/projects/handjam/2.png"],
```

The first two replace photo tiles in that project's mosaic, and all of them
show in the case page's Screens gallery.

## Develop

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Stack

Next.js 16 (App Router, fully static), TypeScript, Tailwind CSS v4, Framer Motion,
next-themes, Vercel Analytics. Fonts: Instrument Serif, Inter and Geist Mono via
`next/font`.
