# Viraat Nellutla, Portfolio

Personal portfolio at [viraatnellutla.me](https://viraatnellutla.me).

The landing page has no text: it is a mosaic of shapes, one per startup, that
reshuffles into a new composition every couple of seconds (after
karinasirqueira.com). Hover to freeze it, spotlight a project and tint the page
with its color; click and that shape grows to fill the screen and opens the
project. Scroll down for everything else.

The twist is that everything behaves like living cells: when the site opens, one
cell beats like a heart, divides into seven and grows into the landing shapes, and soft color cells drift, breathe and change shape behind
the whole site, leaning toward your cursor.

## What's on the page

| Section | Component | Notes |
|---|---|---|
| Opening animation | `components/intro.tsx` | One cell beats, divides into seven and becomes the landing pills; once per session |
| Landing | `components/landing.tsx` | Shuffling startup mosaic; hover spotlight, click to open; stands upright on phones |
| About | `components/about.tsx` | Statement that lights up as you scroll, experience list |
| Work | `components/project-index.tsx` | Every project by category, with a floating preview that tilts with speed |
| Contact | `components/contact.tsx` | Links, copy-email toast, expandable conversation starters |
| Footer | `components/footer.tsx` | Name marquee driven by scroll velocity |
| Case pages | `app/projects/[slug]/page.tsx` | One static page per project |

Site-wide: living background (`site-background.tsx`), the grow-to-fill page
transition (`page-transition.tsx`), custom cursor (`cursor.tsx`), blend-mode nav
with a hidden note on the name (`site-nav.tsx`), and a theme toggle that reveals
the new theme in a circle from where you clicked (`theme-toggle.tsx`). All motion
respects `prefers-reduced-motion`.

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

The first one becomes that project's tile on the landing mosaic, the first two
replace tiles in its case page mosaic, and all of them show in the Screens gallery.

## Develop

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Stack

Next.js 16 (App Router, fully static), TypeScript, Tailwind CSS v4, Framer Motion,
next-themes, Vercel Analytics. Fonts: Bricolage Grotesque, Inter and Geist Mono via
`next/font`.
