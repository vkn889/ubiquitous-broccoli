/**
 * Everything Viraat has built, is building, or has planned.
 *
 * Each project renders as a generative "specimen" mosaic (components/project-art.tsx)
 * until real screenshots arrive. To add screenshots, drop files into
 * /public/projects/<slug>/ and list them in `images`; the mosaic swaps its
 * photo tiles over to them automatically and the case page shows them in the
 * screens gallery.
 *
 * Copy rule for this site: no em dashes.
 */

export type Category = "startups" | "research" | "web" | "games";

export type Status = "live" | "shipped" | "building" | "in-progress" | "concept" | "planned";

export type Project = {
  slug: string;
  title: string;
  category: Category;
  status: Status;
  /** one line, shown in lists and on the showcase */
  brief: string;
  /** case page paragraphs */
  description: string[];
  /** a few concrete facts, shown as a list on the case page */
  highlights: string[];
  tags: string[];
  links: { label: string; url: string }[];
  /** big character drawn on the mosaic's glyph tile */
  glyph: string;
  palette: {
    /** stage background, light theme */
    bg: string;
    /** stage background, dark theme */
    bgDark: string;
    /** four tile colors used by the patterns */
    tiles: [string, string, string, string];
  };
  /** real screenshots, e.g. "/projects/handjam/1.png" */
  images?: string[];
};

export const categories: Record<
  Category,
  { label: string; title: string; color: string; blurb: string }
> = {
  startups: {
    label: "Startups",
    title: "The Main Event",
    color: "var(--c-startups)",
    blurb: "Companies and products I am building to last.",
  },
  research: {
    label: "Research",
    title: "Research and Science",
    color: "var(--c-research)",
    blurb: "Lab work, papers in progress, and data that had something to say.",
  },
  web: {
    label: "Web",
    title: "Websites and Web Apps",
    color: "var(--c-web)",
    blurb: "Tools people actually open, plus a few still on the whiteboard.",
  },
  games: {
    label: "Games",
    title: "Games",
    color: "var(--c-games)",
    blurb: "Things that are fun first, and clever second.",
  },
};

export const categoryOrder: Category[] = ["startups", "research", "web", "games"];

export const statusLabel: Record<Status, string> = {
  live: "Live",
  shipped: "Shipped",
  building: "Building",
  "in-progress": "In progress",
  concept: "Concept",
  planned: "Planned",
};

export const projects: Project[] = [
  // ---------------------------------------------------------------- Startups
  {
    slug: "aethel",
    title: "Aethel",
    category: "startups",
    status: "building",
    brief: "A paid platform that keeps a record of every molecule you design.",
    description: [
      "Aethel is a home for designed molecules. Instead of results scattered across notebooks, spreadsheets and Slack threads, every design gets a permanent record: what it is, how it was made, and how it scored.",
      "The product is organized into four tabs: a Notebook for working, a Registry for the record itself, Analysis for comparing designs, and Panels for checking them against sets of proteins. Its selectivity scoring runs on CrossBind, the open benchmark built alongside it.",
    ],
    highlights: [
      "Notebook, Registry, Analysis and Panels tabs",
      "Launch site and product specs written",
      "Branding done",
      "Scoring powered by CrossBind",
    ],
    tags: ["Startup", "Protein design", "Next.js", "TypeScript", "Design system"],
    links: [],
    glyph: "Æ",
    palette: {
      bg: "#ebe6f8",
      bgDark: "#18132b",
      tiles: ["#6d4aff", "#ff5b2e", "#f4f1ea", "#15121f"],
    },
  },
  {
    slug: "crossbind",
    title: "CrossBind",
    category: "startups",
    status: "building",
    brief: "An open benchmark that checks whether a designed binder sticks to proteins it shouldn't.",
    description: [
      "Design tools can now generate protein binders faster than anyone can show those binders are selective. Most report how well a design hits its target, almost none report what else it hits, and when groups do check they each build their own panel, so no two numbers mean the same thing.",
      "CrossBind is a free, open-source Python benchmark and command-line tool that proposes one shared way to do it. You give it designed binders and a named panel of proteins they were never meant to bind. It returns a predicted interaction score against every panel member, a verdict against a published threshold, and a record of exactly which panel and package versions produced that verdict. It is the scoring engine Aethel runs on.",
    ],
    highlights: [
      "Free and open source (MIT)",
      "Python package plus CLI",
      "Versioned panels so results are comparable",
      "Predicts off-target binding; it does not claim to measure it",
    ],
    tags: ["Python", "Open source", "Benchmark", "Protein design", "CLI"],
    links: [],
    glyph: "×",
    palette: {
      bg: "#e2efe5",
      bgDark: "#0f1f18",
      tiles: ["#1f9d55", "#0e3b2a", "#c9f27b", "#f4f1ea"],
    },
  },
  {
    slug: "snappy",
    title: "Snappy",
    category: "startups",
    status: "live",
    brief: "A planning app with an AI helper that sits right beside your cursor.",
    description: [
      "Snappy is a desktop helper that lives next to your cursor on macOS and Windows. Hold a hotkey and ask about anything on screen by speaking, typing, pointing with a finger, or lassoing it with the mouse.",
      "Snappy flies its arrow over, circles the thing you asked about in amber, and explains it out loud with captions. It is built to help you plan and learn, not to do the work for you.",
    ],
    highlights: [
      "Ask by voice, text, pointing or lasso",
      "Circles what it is explaining, with spoken captions",
      "Installers for macOS (Apple Silicon) and Windows",
      "Built for TSA Software Development 2026-27",
    ],
    tags: ["Electron", "AI", "Voice", "macOS", "Windows"],
    links: [],
    glyph: "↗",
    palette: {
      bg: "#fff0d4",
      bgDark: "#2a1e0a",
      tiles: ["#ffb020", "#ff5b2e", "#1a1408", "#fff8ea"],
    },
  },
  {
    slug: "neurolith",
    title: "Neurolith",
    category: "startups",
    status: "building",
    brief: "A local-first second brain with shared AI memory, a brain graph, and hand tracking.",
    description: [
      "Neurolith is a second brain that keeps your notes on your own machine first. Your AI tools share one memory instead of each starting from zero, so context you give one of them is there for the rest.",
      "Everything you know is laid out as a brain graph you can explore, and you can move through it with hand tracking as well as the usual mouse and keyboard.",
    ],
    highlights: [
      "Local-first storage",
      "Shared memory across AI tools",
      "Brain graph interface",
      "Hand tracking navigation",
    ],
    tags: ["Local-first", "AI memory", "Graph UI", "Computer vision"],
    links: [],
    glyph: "◎",
    palette: {
      bg: "#e3e8ff",
      bgDark: "#0f1430",
      tiles: ["#3d5afe", "#a5b4fc", "#ff7ad9", "#0b1020"],
    },
  },
  {
    slug: "handjam",
    title: "HandJam",
    category: "startups",
    status: "live",
    brief: "A music game you play with hand gestures in front of your webcam.",
    description: [
      "HandJam turns your webcam into an instrument. Pinch your right thumb and index finger to bend pitch, your left to change speed, stretch fingers apart for echo and bass, and raise your arms to sweep the filter and reverb.",
      "Free play lets you remix whatever is loaded. Sessions give you two minutes to earn Cognus, which only comes from landing combos: deliberate gesture patterns like Bass Drop, Tape Stop and Riser. Even the menus are gesture driven: point at a button and hold until the ring fills.",
    ],
    highlights: [
      "Live at handjam.app",
      "Pitch, speed, echo, bass, filter and reverb mapped to gestures",
      "Two-minute Sessions scored by combos",
      "Point-and-hold menus, no mouse needed",
    ],
    tags: ["Next.js", "MediaPipe", "Hand tracking", "Firebase", "Game"],
    links: [{ label: "handjam.app", url: "https://handjam.app" }],
    glyph: "♪",
    palette: {
      bg: "#ffe2ee",
      bgDark: "#2a0f1c",
      tiles: ["#ff3d8b", "#1a0d14", "#ffd23f", "#7c3aed"],
    },
  },
  {
    slug: "molt",
    title: "Molt",
    category: "startups",
    status: "building",
    brief: "An open-source companion for the macOS desktop that evolves as you care for it.",
    description: [
      "Molt is a native macOS app that lives in your MacBook's notch. Hover over it and it opens into a black panel that looks like part of the hardware, with your music, your week, your Mac's health, your own widgets, and your coding agents.",
      "And then there is Molt itself: a small pixel creature that breathes, blinks, follows your pointer with its eyes, sits at its laptop while your agents work, and hangs out with your friends' Molts. Look after it and it grows.",
    ],
    highlights: [
      "Open source, native macOS",
      "Lives in the notch",
      "Pixel creature that evolves with care",
      "Visits friends' Molts",
    ],
    tags: ["Swift", "macOS", "Open source", "Pixel art"],
    links: [],
    glyph: "✺",
    palette: {
      bg: "#e6edef",
      bgDark: "#111618",
      tiles: ["#141414", "#7ee081", "#ff8fab", "#f4f1ea"],
    },
  },

  // ---------------------------------------------------------------- Research
  {
    slug: "mlhc-wssef",
    title: "MLHC 2026 / WSSEF",
    category: "research",
    status: "in-progress",
    brief: "A machine learning pipeline that predicts health conditions. Paper in progress.",
    description: [
      "An end-to-end machine learning pipeline that predicts health conditions from patient data, built for the Washington State Science and Engineering Fair and being written up for MLHC 2026.",
      "The work covers data cleaning, modeling, evaluation against clinical baselines, and error analysis. The paper is in progress.",
    ],
    highlights: [
      "Full pipeline from raw data to evaluation",
      "Compared against clinical baselines",
      "Paper in progress for MLHC 2026",
    ],
    tags: ["Python", "Machine learning", "Health", "Research paper"],
    links: [],
    glyph: "ƒ",
    palette: {
      bg: "#e3edff",
      bgDark: "#0e1a2e",
      tiles: ["#3d7bff", "#0b2a66", "#9cc3ff", "#ffffff"],
    },
  },
  {
    slug: "uw-cryo",
    title: "UW Cryo-Biomedical Engineering",
    category: "research",
    status: "in-progress",
    brief: "Research internship with Professor Shen Ren at the University of Washington.",
    description: [
      "A research internship at the University of Washington's Center for Cryo-Biomedical Engineering and Artificial Organs, working with Professor Shen Ren.",
      "The lab studies how to preserve cells, tissues and organs at very low temperatures. I build data pipelines and models that help make sense of experimental results.",
    ],
    highlights: [
      "University of Washington",
      "With Professor Shen Ren",
      "Data pipelines and models for lab results",
    ],
    tags: ["Research", "Python", "Cryopreservation", "Data analysis"],
    links: [],
    glyph: "❄",
    palette: {
      bg: "#dff3f7",
      bgDark: "#0b1d23",
      tiles: ["#5ec3dc", "#0b4a5c", "#e8fbff", "#3d7bff"],
    },
  },
  {
    slug: "tsa-geospatial",
    title: "TSA Geospatial Technology",
    category: "research",
    status: "shipped",
    brief: "An analysis of urban heat islands.",
    description: [
      "A geospatial analysis of urban heat islands, the parts of a city that run hotter than their surroundings, built for the TSA Geospatial Technology event.",
      "The project maps where the heat collects across a city.",
    ],
    highlights: ["Urban heat island mapping", "Built for TSA Geospatial Technology"],
    tags: ["GIS", "Remote sensing", "Data visualization"],
    links: [],
    glyph: "☀",
    palette: {
      bg: "#ffe8da",
      bgDark: "#2b130a",
      tiles: ["#ff7a3d", "#ffc72c", "#c2410c", "#fff4ec"],
    },
  },
  {
    slug: "sentifi",
    title: "Sentifi",
    category: "research",
    status: "shipped",
    brief: "A tool that reads the sentiment in financial text.",
    description: [
      "Sentifi reads financial text, like headlines and posts about a ticker, and scores whether the tone is positive, negative or neutral.",
      "It is built in Python with scikit-learn, and turns the scores into a simple signal you can watch alongside price.",
    ],
    highlights: ["Sentiment scoring for financial text", "Python and scikit-learn"],
    tags: ["Python", "scikit-learn", "NLP", "Finance"],
    links: [],
    glyph: "±",
    palette: {
      bg: "#e4f3e8",
      bgDark: "#0f1f15",
      tiles: ["#16a34a", "#dc2626", "#121212", "#f0fdf4"],
    },
  },

  // ---------------------------------------------------------------- Web
  {
    slug: "gradeboi",
    title: "GradeBoi",
    category: "web",
    status: "live",
    brief: "A StudentVUE gradebook viewer, GPA calculator, and what-if grade editor.",
    description: [
      "GradeBoi shows your StudentVUE grades the way you wish StudentVUE did: every class with period, teacher, percent and letter, missing and late work pinned to the top, and new grades flagged.",
      "It works out your cumulative GPA automatically by finding and reading the unofficial transcript in your StudentVUE documents, then lets you try what-if scores to see what a test would really do to your grade.",
    ],
    highlights: [
      "Live at grade-boi.vercel.app",
      "Weighted and unweighted cumulative GPA",
      "Reads your transcript PDF for you",
      "What-if grade editor",
    ],
    tags: ["Next.js", "TypeScript", "StudentVUE", "PDF parsing"],
    links: [{ label: "grade-boi.vercel.app", url: "https://grade-boi.vercel.app" }],
    glyph: "A+",
    palette: {
      bg: "#fff5cf",
      bgDark: "#29220a",
      tiles: ["#ffc72c", "#151515", "#2563eb", "#fffbea"],
    },
  },
  {
    slug: "ignisearch",
    title: "IgniSearch",
    category: "web",
    status: "shipped",
    brief: "A lost-and-found web app for school, with object detection and claim flows.",
    description: [
      "IgniSearch replaces the pile of unlabeled boxes in the front office. Found items are photographed and object detection helps sort them, so students can search for what they lost.",
      "Students submit claims, and staff manage everything from admin dashboards.",
    ],
    highlights: ["Object detection on found items", "Claim flows for students", "Admin dashboards for staff"],
    tags: ["Web app", "Computer vision", "Dashboards"],
    links: [],
    glyph: "?",
    palette: {
      bg: "#ffe4da",
      bgDark: "#2a120a",
      tiles: ["#ff5b2e", "#ffb38a", "#141414", "#ffffff"],
    },
  },
  {
    slug: "game-party-extravaganza",
    title: "Game Party Extravaganza",
    category: "web",
    status: "building",
    brief: "A Jackbox-style party game site built in Next.js.",
    description: [
      "A party game site in the spirit of Jackbox: quick games that a whole room plays together.",
      "Built in Next.js.",
    ],
    highlights: ["Party games for a room full of people", "Built in Next.js"],
    tags: ["Next.js", "Multiplayer", "Party game"],
    links: [],
    glyph: "★",
    palette: {
      bg: "#f2e4ff",
      bgDark: "#1e0f2e",
      tiles: ["#a855f7", "#facc15", "#ec4899", "#141414"],
    },
  },
  {
    slug: "primer",
    title: "Primer",
    category: "web",
    status: "building",
    brief: "An AI-assisted crypto app for learning, with paper trades only.",
    description: [
      "Primer is a learning tool first and a trading simulator second. A transparent, rules-based trend strategy trades a simulated account against real market prices, and an AI tutor explains every move in plain language.",
      "There is no real money, no exchange account, and no order placement code anywhere in it.",
    ],
    highlights: [
      "Paper trading only",
      "Rules-based trend strategy you can tune",
      "AI tutor that explains each trade",
    ],
    tags: ["Next.js", "AI", "Crypto", "Education"],
    links: [],
    glyph: "₿",
    palette: {
      bg: "#e0f4ed",
      bgDark: "#0c1f19",
      tiles: ["#10b981", "#0f172a", "#f59e0b", "#ecfdf5"],
    },
  },
  {
    slug: "salus",
    title: "Salus",
    category: "web",
    status: "concept",
    brief: "A Duolingo-style platform for health literacy.",
    description: [
      "Salus is a concept for learning health the way people learn languages: short daily lessons, streaks, and plain-language explanations of conditions and medical terms.",
      "The product requirements and branding are done.",
    ],
    highlights: ["PRD written", "Branding done", "Bite-sized health lessons"],
    tags: ["Health literacy", "Product design", "Branding"],
    links: [],
    glyph: "+",
    palette: {
      bg: "#dff6eb",
      bgDark: "#0b2017",
      tiles: ["#22c55e", "#065f46", "#fde68a", "#f0fdf4"],
    },
  },
  {
    slug: "opentendo",
    title: "OpenTendo",
    category: "web",
    status: "planned",
    brief: "A browser game console where your phone is the controller.",
    description: [
      "OpenTendo is a planned game console that runs in the browser. Open it on a big screen, and everyone's phone becomes a controller.",
    ],
    highlights: ["Runs in any browser", "Phones as controllers"],
    tags: ["Web", "Multiplayer", "Planned"],
    links: [],
    glyph: "◐",
    palette: {
      bg: "#ffe1e1",
      bgDark: "#2a0b0b",
      tiles: ["#ef4444", "#151515", "#e5e7eb", "#3b82f6"],
    },
  },
  {
    slug: "airwayz",
    title: "Airwayz",
    category: "web",
    status: "planned",
    brief: "A flight tracker with trip reports.",
    description: [
      "Airwayz is a planned flight tracker that keeps your flights and turns them into trip reports you can look back on.",
    ],
    highlights: ["Flight tracking", "Trip reports"],
    tags: ["Web", "Travel", "Planned"],
    links: [],
    glyph: "✈",
    palette: {
      bg: "#e0eeff",
      bgDark: "#0b1a2a",
      tiles: ["#0ea5e9", "#1e3a8a", "#fde047", "#f8fafc"],
    },
  },

  // ---------------------------------------------------------------- Games
  {
    slug: "vanguard",
    title: "Vanguard",
    category: "games",
    status: "shipped",
    brief: "A top-down wave defense game built in JavaFX.",
    description: [
      "Vanguard is a top-down wave defense game: hold your ground, wave after wave.",
      "Built in Java with JavaFX.",
    ],
    highlights: ["Top-down wave defense", "Java and JavaFX"],
    tags: ["Java", "JavaFX", "Game"],
    links: [],
    glyph: "▲",
    palette: {
      bg: "#e8ebee",
      bgDark: "#14171a",
      tiles: ["#334155", "#f97316", "#94a3b8", "#0f172a"],
    },
  },
  {
    slug: "mog-off",
    title: "Mog Off",
    category: "games",
    status: "shipped",
    brief: "A first-person fighting game that runs in the browser.",
    description: [
      "Mog Off is a first-person fighting game you play right in the browser. Jump into a match with friends and fight it out.",
    ],
    highlights: ["First-person combat", "Runs in the browser", "Multiplayer"],
    tags: ["Web", "Multiplayer", "Game"],
    links: [],
    glyph: "!",
    palette: {
      bg: "#ffe0e0",
      bgDark: "#2a0d0d",
      tiles: ["#dc2626", "#141414", "#fca5a5", "#fef2f2"],
    },
  },
  {
    slug: "eye-of-the-heist",
    title: "Eye of the Heist",
    category: "games",
    status: "planned",
    brief: "A multiplayer heist game with a getaway from a natural disaster.",
    description: [
      "Eye of the Heist is a planned multiplayer heist game. Your crew pulls off the job, then has to make the getaway while a natural disaster tears through the map.",
    ],
    highlights: ["Multiplayer heists", "Getaway from a natural disaster"],
    tags: ["Multiplayer", "Game design", "Planned"],
    links: [],
    glyph: "◉",
    palette: {
      bg: "#ebe5d9",
      bgDark: "#1c1812",
      tiles: ["#151515", "#eab308", "#78716c", "#f5f5f4"],
    },
  },
  {
    slug: "unpainted",
    title: "Unpainted",
    category: "games",
    status: "planned",
    brief: "A mental health game with a gouache painting look.",
    description: [
      "Unpainted is a planned game about mental health, drawn to look like it was painted in gouache: flat, soft, chalky color that fills in as you play.",
    ],
    highlights: ["Mental health themes", "Gouache painting art style"],
    tags: ["Game design", "Art direction", "Planned"],
    links: [],
    glyph: "~",
    palette: {
      bg: "#f6ede1",
      bgDark: "#221b14",
      tiles: ["#e07a5f", "#81b29a", "#f2cc8f", "#3d405b"],
    },
  },
  {
    slug: "ragdoll-stuntman",
    title: "Ragdoll Stuntman",
    category: "games",
    status: "planned",
    brief: "A Roblox stunt game with ragdoll physics and a career from stuntman to legend.",
    description: [
      "Ragdoll Stuntman is a planned Roblox game built on ragdoll physics. Throw yourself off, into and through things for the perfect take.",
      "It has multiplayer modes and a career that takes you from stuntman all the way to legendary actor.",
    ],
    highlights: ["Ragdoll physics", "Multiplayer modes", "Career from stuntman to legendary actor"],
    tags: ["Roblox", "Luau", "Physics", "Planned"],
    links: [],
    glyph: "✶",
    palette: {
      bg: "#fff0d4",
      bgDark: "#2a1d08",
      tiles: ["#f59e0b", "#2563eb", "#ef4444", "#151515"],
    },
  },
];

export function projectsIn(category: Category) {
  return projects.filter((p) => p.category === category);
}

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** next project in list order, wrapping around */
export function nextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
