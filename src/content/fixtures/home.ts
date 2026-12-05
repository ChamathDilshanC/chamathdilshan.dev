/**
 * @file home.ts
 * @description Editorial copy for the home page, section by section, in the
 * reference's order. Statements are drawn from the owner's existing site copy
 * (services, process and about sections) and real project facts.
 *
 * Words wrapped in [[double brackets]] inside discipline descriptions render
 * in the lime accent.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { HomeContent } from "../contracts";
import { media } from "./media";

const BLOCKS = [
  "hero",
  "statement",
  "gallery",
  "principles",
  "settle",
  "selected-work",
  "archive",
  "disciplines",
  "unknown",
  "emblem",
  "pillars",
  "quote",
  "spotlight",
  "testimonials",
  "about",
] as const;

export const home: HomeContent = {
  layout: BLOCKS.map((block) => ({ block, visible: true })),
  hero: {
    slogan: ["I build things", "to learn how", "they really work"],
    phases: [
      { number: "001", label: "Discover" },
      { number: "002", label: "Design" },
      { number: "003", label: "Build" },
      { number: "004", label: "Launch" },
    ],
    indexLabel: "IDX/CD",
    year: "2026",
    disciplines: ["Web applications", "APIs & data", "Cloud & DevOps", "AI & machine learning", "Desktop & mobile"],
  },

  statement: {
    image: media.deskCode,
    lead: "Software is a series of decisions made visible.",
    continuation: "I build fast, accessible web apps, APIs and cloud platforms for teams that plan for tomorrow.",
    callout: "It isn’t a portfolio.",
    body: "It’s a working log. An ongoing record of what I build, break and ship when the idea moves faster than the plan.",
  },

  gallery: {
    projectSlugs: [
      "upscalee",
      "main-docmind-ai",
      "cap-it-screen-recorder",
      "mediqueue",
      "framelo",
      "spendsight-mobile-application",
    ],
    placeholders: [],
  },

  principles: {
    image: media.portraitStanding,
    eyebrow: ["INDX", "// Principles"],
    tag: "Codebase — main 26.12",
    title: ["Nothing", "ships", "untested"],
    panelTitle: ["Clarity", "over", "cleverness"],
    cards: [
      {
        label: "CAT — 1.01",
        text: "I work between structure and speed. Typed contracts, small pull requests and tests that explain intent.",
      },
      {
        label: "CAT — 1.02",
        text: "Every build starts with listening: users, constraints and goals before a single line of code.",
      },
    ],
    panelImage: media.portraitStudio,
    panelVideo: null,
    panelStatement:
      "After launch I stay close — monitoring, tuning and extending what we shipped as the team grows.",
  },

  settle: {
    image: media.deskNight,
    video: null,
    tag: "Engineering phase",
    title: ["Some builds ship.", "Some don’t."],
    subline: ["Both teach something", "the release notes can’t."],
    source: "Source — commit log",
    modules: [
      {
        label: "Module — A.1",
        text: "Discovery calls, a user and competitor review, and a technical audit of what already exists.",
      },
      {
        label: "Module — A.2",
        text: "Data, API and interface designed together, shipped as small working slices you can click through every week.",
      },
      {
        label: "Module — A.3",
        text: "Typed APIs with tests, an accessible responsive UI, and CI that catches regressions before users do.",
      },
      {
        label: "Module — A.4",
        text: "CI/CD, monitoring, docs and a handover session, so the team keeps shipping long after launch day.",
      },
    ],
  },

  selectedWork: {
    title: ["Shipped", "systems"],
    label: ["Index — 26.09", "Selected work"],
    statement: ["Interfaces become tools.", "Services become products."],
    body: "Typed contracts set the pace. Tests hold the line. Each project started as a question and shipped as something people can use.",
    coverImage: null,
    detailImage: null,
    projectSlugs: ["main-docmind-ai", "vibenet-main", "nexuscart-microservices-monorepo"],
    placeholders: [],
  },

  archive: {
    word: "CHAMATH",
    statement: ["The archive of everything", "I’ve built and shipped."],
    storageLabel: "Project archive — 2025–2026",
    storageAside: "Open source",
  },

  disciplines: [
    {
      index: "I",
      title: "Web applications",
      description:
        "React and Next.js interfaces that [[load fast, read clearly]] and stay accessible, built on components [[your team can keep extending.]]",
    },
    {
      index: "II",
      title: "APIs & data",
      description:
        "FastAPI and Postgres services with [[clear contracts,]] caching and tests, so new features ship [[without breaking what already works.]]",
    },
    {
      index: "III",
      title: "Cloud & DevOps",
      description:
        "CI/CD pipelines, containers and cloud deploys with [[monitoring built in,]] so releases are routine and [[downtime is rare.]]",
    },
    {
      index: "IV",
      title: "AI & machine learning",
      description:
        "Retrieval-augmented assistants and [[automated model training pipelines]] — models treated as components, [[not magic.]]",
    },
    {
      index: "V",
      title: "Desktop & mobile",
      description:
        "Tools for Windows and phones: [[screen capture, image upscaling]] and personal finance, [[built for everyday use.]]",
    },
  ],

  unknown: {
    image: media.portraitSeated,
    keywords: ["Latency", "Throughput", "Reliability", "Clarity"],
    imageStatement: ["Bugs emerge.", "Fixes create", "understanding."],
    titleTop: "Debugging the",
    titleBottom: "unknown",
    intro: "I follow problems into parts of the stack that don’t have docs yet. Some reveal structure. Some collapse into noise.",
    mono: "Work shaped by logs, traces and user reports. Each fix begins as a question and ends with a test that keeps it answered.",
    secondImage: media.cloudBlocks,
    closingStatement: ["What holds up in", "production matters."],
    closingMono: ["Measurement over assumption.", "Simplicity over cleverness."],
    closingImageStatement: ["Signals form.", "Systems respond."],
  },

  emblem: {
    ring: "Read the docs ✱ Write the test ✱ Ship the fix ✱ ",
    left: {
      body: "I follow ideas from a whiteboard sketch to a running service. Paths appear, break, and reappear as something simpler. Some lead to clarity. Some lead to noise.",
      emphasis: "Both end in a commit.",
    },
    right: {
      body: "I chase the bugs that change shape when you look at them. A race condition. A cache that goes stale. A query that slows down only under load. I stay with it until it explains itself.",
      emphasis: "The logs never lie.",
    },
    word: "CHAMATH",
    caption: "Chamath Dilshan",
  },

  pillars: [
    {
      title: "Frontend",
      body: "React and Next.js interfaces that load fast, read clearly and stay accessible, built on components your team can keep extending.",
    },
    {
      title: "Backend",
      body: "FastAPI and Postgres services with clear contracts, caching and tests, so new features ship without breaking what already works.",
    },
    {
      title: "Cloud",
      body: "CI/CD pipelines, containers and cloud deploys with monitoring built in, so releases are routine and downtime is rare.",
    },
  ],

  quote: {
    text: "“Good software is quiet — it loads before you notice, fails where you can see it, and stays out of the way of the people using it.”",
    attribution: "— CD",
  },

  spotlight: {
    projectSlug: "main-docmind-ai",
    label: ["Case study", "AI / RAG"],
    heading: ["Document", "intelligence"],
    code: "RAG",
    placeholders: [],
  },

  // Quotes are added by the owner in the CMS; none are invented here.
  testimonials: { heading: ["Kind", "words"], aside: "From people I have worked with", items: [] },

  about: {
    greeting: "I’m",
    tagline: "Building software across web, cloud and desktop.",
    statement:
      "I’m a Sri Lanka–based software engineer. My practice is driven by small releases, typed contracts and iteration. Some features ship in days, others evolve over months.",
    maxim: { text: "“Simplicity is prerequisite for reliability.”", attribution: "— Edsger W. Dijkstra" },
    practice: {
      lead: "I build across interface, API,",
      dim: "infrastructure and data.",
      note: "Most projects start with a brief. A failing test triggers the next step.",
    },
    services: [
      "Web applications",
      "API design",
      "Database design",
      "CI/CD pipelines",
      "Cloud deployments",
      "AI-assisted tooling",
      "Desktop apps",
      "Technical writing",
    ],
  },
};
