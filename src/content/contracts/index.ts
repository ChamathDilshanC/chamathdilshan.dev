/**
 * @file index.ts
 * @description Typed content contracts for the public editorial site.
 *
 * These are presentation-oriented models: components depend only on these
 * shapes, never on the API's wire format. Phase 01 fills them from local
 * fixtures; Phase 02 maps the FastAPI responses into the same shapes (see
 * content/mappers/from-api.ts and docs/frontend/CONTENT_MODEL.md).
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-08
 */

/* --------------------------------------------------------------------------
 * Shared primitives
 * ------------------------------------------------------------------------ */

/** An image or video. `src` is a Cloudinary URL or a path under /public. */
export interface MediaAsset {
  kind: "image" | "video";
  src: string;
  /** Empty string marks the asset as decorative. */
  alt: string;
  /** Still frame for videos; derived from Cloudinary when absent. */
  poster?: string | null;
  /** Point kept in view when the image is cropped, in percent from the top left. */
  focus?: { x: number; y: number } | null;
}

export interface LinkItem {
  label: string;
  href: string;
}

export type SocialNetwork = "github" | "linkedin" | "email" | "website" | "x" | "instagram" | "youtube" | "vimeo";

export interface SocialLink extends LinkItem {
  /** Drives the icon. */
  network: SocialNetwork;
}

export interface SeoFields {
  title?: string;
  description?: string;
  keywords?: string[];
}

/* --------------------------------------------------------------------------
 * Profile & navigation
 * ------------------------------------------------------------------------ */

export interface Profile {
  /** Full name, e.g. "Chamath Dilshan". */
  name: string;
  /** Lower-case logo wordmark, e.g. "chamath". */
  wordmark: string;
  /** Upper-case giant wordmark split into the hero's three diagonal rows. */
  heroLetters: [string, string, string];
  role: string;
  /** Short monogram for index labels, e.g. "CD". */
  monogram: string;
  location: string;
  availability: string;
  email: string;
  summary: string;
  socials: SocialLink[];
  portraits: {
    /** Dark hero portrait (right two thirds of the first screen). */
    hero: MediaAsset;
    /** Square/portrait image beside the "I'M" block. */
    about: MediaAsset;
    /** Image in the lime quote block. */
    quote: MediaAsset;
    /** Full-bleed background of the contact page. */
    contact: MediaAsset;
    /** Small avatar for article bylines. */
    avatar: MediaAsset;
  };
  brand: {
    /** Replaces the text wordmark in the header when set. */
    logo: MediaAsset | null;
    /** Handwritten signature under the home page's About block. */
    signature: MediaAsset | null;
  };
}

export interface NavigationItem extends LinkItem {
  key: "home" | "work" | "about" | "thoughts" | "contact";
}

export interface Navigation {
  primary: NavigationItem[];
  secondary: LinkItem[];
}

/* --------------------------------------------------------------------------
 * Projects
 * ------------------------------------------------------------------------ */

export interface ProjectSection {
  title: string;
  body: string;
}

export interface TechGroup {
  group: string;
  items: string[];
}

export interface Project {
  slug: string;
  title: string;
  /** e.g. "Desktop Application". */
  category: string;
  year: string;
  /** One sentence for heroes and rows. */
  summary: string;
  /** Longer introduction (detail page character reveal). */
  introduction: string;
  /** Who uses it and why it exists. */
  purpose: string | null;
  audience: string | null;
  /** The problem (Challenge block). */
  challenge: string | null;
  /** The approach (Solution block). */
  approach: string | null;
  architecture: ProjectSection[];
  features: string[];
  techStack: TechGroup[];
  /** Flat technology list, most relevant first. */
  tech: string[];
  cover: MediaAsset;
  /** The card picture, when the owner chose one apart from the hero media. */
  thumbnail?: MediaAsset;
  /** Headline figures of the case study. */
  results?: Array<{ label: string; value: string }>;
  gallery: MediaAsset[];
  links: {
    live: string | null;
    repository: string | null;
    video: string | null;
  };
  featured: boolean;
  seo: SeoFields;
}

/* --------------------------------------------------------------------------
 * Articles (Thoughts)
 * ------------------------------------------------------------------------ */

/** A formatting mark on a run of rich text. */
export interface RichMark {
  type: string;
  attrs?: Record<string, unknown>;
}

/** A node of an article's rich body: the editor's JSON tree, never HTML. */
export interface RichNode {
  type: string;
  attrs?: Record<string, unknown>;
  content?: RichNode[];
  text?: string;
  marks?: RichMark[];
}

export interface ArticleSection {
  title: string;
  paragraphs: string[];
  images: MediaAsset[];
  videos: MediaAsset[];
}

export interface Author {
  name: string;
  avatar: MediaAsset;
}

export interface Article {
  slug: string;
  title: string;
  category: string;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  excerpt: string;
  /** Used to suggest related articles. */
  tags?: string[];
  cover: MediaAsset;
  readingMinutes: number;
  author: Author;
  sections: ArticleSection[];
  /** Rich text body. When present it is shown instead of `sections`. */
  body?: RichNode | null;
}

/** An article as stored (fixtures) or served (API): the byline is added by the repository. */
export type ArticleRecord = Omit<Article, "author">;

/* --------------------------------------------------------------------------
 * Experience & skills
 * ------------------------------------------------------------------------ */

export interface ExperienceRole {
  title: string;
  employmentType: string;
  /** "YYYY-MM". */
  start: string;
  /** "YYYY-MM", or null while current. */
  end: string | null;
  summary?: string;
  highlights?: string[];
  skills?: string[];
}

/** A protected, view-only document. The file itself is served by the API. */
export interface ExperienceDocument {
  id: string;
  label: string;
}

export interface ExperienceEntry {
  /** Present with `documents`: both come from the API. */
  id?: number;
  documents?: ExperienceDocument[];
  company: string;
  companyUrl: string | null;
  location: string;
  roles: ExperienceRole[];
}

/** A certificate of completion or a digital badge, with where to verify it. */
export interface Credential {
  id: number;
  kind: "certificate" | "badge";
  title: string;
  issuer: string;
  /** Issuer brand mark (theSVG or an uploaded image), if any. */
  issuerLogo: string | null;
  /** Badge artwork or a picture of the certificate, if any. */
  image: string | null;
  /** "YYYY-MM". */
  issuedOn: string;
  /** "YYYY-MM", or null when it does not expire. */
  expiresOn: string | null;
  credentialId: string;
  /** The issuer's verification page (Credly, LinkedIn Learning, …). */
  credentialUrl: string | null;
  skills: string[];
  description: string;
  /** Certificates earned on the way to this one, in order (e.g. a badge's courses). */
  includes: CredentialInclude[];
}

/** One certificate included in a credential, listed inside its card. */
export interface CredentialInclude {
  title: string;
  /** "YYYY-MM", or null when not given. */
  completedOn: string | null;
  /** Picture of the certificate (a Cloudinary upload), if any. */
  image: string | null;
  /** The issuer's verification page, if any. */
  url: string | null;
}

export interface Skill {
  name: string;
  category: string;
  /** theSVG icon URL picked in the admin, if any. */
  icon?: string | null;
}

/* --------------------------------------------------------------------------
 * Editorial page copy (the parts of the home/about pages an editor controls)
 * ------------------------------------------------------------------------ */

export interface LabeledText {
  label: string;
  text: string;
}

export interface Discipline {
  /** Roman-numeral index label, e.g. "I". */
  index: string;
  title: string;
  /** Plain description. Words wrapped in [[double brackets]] are highlighted in lime. */
  description: string;
}

export type HomeBlockKey =
  | "hero"
  | "statement"
  | "gallery"
  | "principles"
  | "settle"
  | "selected-work"
  | "archive"
  | "disciplines"
  | "unknown"
  | "emblem"
  | "pillars"
  | "quote"
  | "spotlight"
  | "testimonials"
  | "about";

/** One education entry, award or certification. */
export interface RecordEntry {
  title: string;
  organisation: string;
  period: string;
  detail: string;
  link: string | null;
}

/** A quote from someone the owner worked with. */
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Slug of a related project, or "". */
  projectSlug: string;
  visible: boolean;
}

/** Visibility and wording of the AI assistant. */
export interface ChatContent {
  enabled: boolean;
  showOnAbout: boolean;
  showLauncher: boolean;
  heading: string;
  greeting: string;
  placeholder: string;
  /** Starter questions. A non-empty `answer` is shown at once without asking the model. */
  suggestions: Array<{ question: string; answer: string }>;
  disclaimer: string;
}

export interface HomeContent {
  /** Order and visibility of the home page blocks. */
  layout: Array<{ block: HomeBlockKey; visible: boolean }>;
  hero: {
    slogan: [string, string, string];
    phases: Array<{ number: string; label: string }>;
    indexLabel: string;
    year: string;
    disciplines: string[];
  };
  statement: {
    image: MediaAsset;
    lead: string;
    continuation: string;
    callout: string;
    body: string;
  };
  gallery: {
    /** Project slugs shown as floating frames, in order. */
    projectSlugs: string[];
    /** Stand-in media for spots no project fills yet (one per frame). */
    placeholders?: MediaAsset[];
  };
  principles: {
    image: MediaAsset;
    eyebrow: [string, string];
    tag: string;
    title: [string, string, string];
    panelTitle: [string, string, string];
    cards: LabeledText[];
    panelImage: MediaAsset;
    /** Optional looping video over the panel; `panelImage` is its still frame. */
    panelVideo?: MediaAsset | null;
    panelStatement: string;
  };
  settle: {
    image: MediaAsset;
    /** Optional looping video (desktop); `image` is its still frame. */
    video?: MediaAsset | null;
    tag: string;
    title: [string, string];
    subline: [string, string];
    source: string;
    modules: LabeledText[];
  };
  selectedWork: {
    title: [string, string];
    label: [string, string];
    statement: [string, string];
    body: string;
    /**
     * The owner's own right-side image, split across the section's top and
     * bottom frames; empty means the first project's cover.
     */
    coverImage?: MediaAsset | null;
    projectSlugs: string[];
    /** Stand-in media for spots no project fills yet (three thumbnails, then the right-side image; a fifth is unused). */
    placeholders?: MediaAsset[];
  };
  archive: {
    word: string;
    statement: [string, string];
    storageLabel: string;
    storageAside: string;
  };
  disciplines: Discipline[];
  unknown: {
    image: MediaAsset;
    keywords: string[];
    imageStatement: [string, string, string];
    titleTop: string;
    titleBottom: string;
    intro: string;
    mono: string;
    secondImage: MediaAsset;
    closingStatement: [string, string];
    closingMono: [string, string];
    closingImageStatement: [string, string];
  };
  emblem: {
    ring: string;
    left: { body: string; emphasis: string };
    right: { body: string; emphasis: string };
    word: string;
    caption: string;
  };
  pillars: Array<{ title: string; body: string }>;
  quote: {
    text: string;
    attribution: string;
  };
  spotlight: {
    projectSlug: string;
    label: [string, string];
    heading: [string, string];
    code: string;
    /** Stand-in media for spots no project fills yet (the cover, then the media panel). */
    placeholders?: MediaAsset[];
  };
  testimonials: {
    heading: [string, string];
    aside: string;
    /** Only quotes the owner has added in the CMS; the block is hidden while none is visible. */
    items: Testimonial[];
  };
  about: {
    greeting: string;
    tagline: string;
    statement: string;
    maxim: { text: string; attribution: string };
    practice: { lead: string; dim: string; note: string };
    services: string[];
  };
}

export interface AboutPageContent {
  intro: string;
  principles: LabeledText[];
  process: Array<{ number: string; title: string; body: string; included: string[] }>;
  toolbox: Array<{ name: string; role: string }>;
  education: RecordEntry[];
  recognition: RecordEntry[];
  videos: MediaAsset[];
}

/** Search and social text for one page. */
export interface PageMeta {
  title: string;
  description: string;
}

export interface WorkPageContent {
  meta: PageMeta;
  heading: string;
}

export interface ThoughtsPageContent {
  meta: PageMeta;
  heading: string;
  kicker: string;
  statement: [string, string];
}

export interface ContactPageContent {
  meta: PageMeta;
  heading: string;
  statement: string;
  socialsLabel: string;
  /** The email address is appended after this sentence. */
  intro: string;
  /** Topics offered by the contact form. */
  categories: string[];
}

export interface SeoContent {
  siteName: string;
  defaultTitle: string;
  defaultDescription: string;
  socialImage: MediaAsset | null;
  home: PageMeta;
  about: PageMeta;
}

export interface PageContent {
  work: WorkPageContent;
  thoughts: ThoughtsPageContent;
  /** Same shape as the thoughts page header. */
  credentials: ThoughtsPageContent;
  contact: ContactPageContent;
}

/**
 * Fixed words of the page templates: labels, headings and buttons that belong to
 * a layout rather than to one record. Edited in the CMS as "Interface text".
 */
export interface InterfaceText {
  /** Footer. */
  footer: {
    rights: string;
    backToTop: string;
    notFoundLink: string;
  };
  /** Assistant buttons. */
  assistant: {
    launcher: string;
    close: string;
    questionLabel: string;
    send: string;
    stop: string;
    retry: string;
    thinking: string;
  };
  /** Home page labels. */
  home: {
    socials: string;
    services: string;
    workLink: string;
    shippedIn: string;
    caseStudyLink: string;
    technologies: string;
    phasePrefix: string;
    modulePrefix: string;
    demoCaption: string;
  };
  /** About page headings. */
  about: {
    title: string;
    principles: string;
    principlesAccent: string;
    process: string;
    step: string;
    experience: string;
    rangeJoiner: string;
    present: string;
    viewDocument: string;
    education: string;
    recognition: string;
    videos: string;
    skills: string;
    toolbox: string;
    contactLink: string;
  };
  /** Work list and project pages. */
  project: {
    overview: string;
    exploreFirst: string;
    exploreSecond: string;
    liveLink: string;
    demoLink: string;
    sourceLink: string;
    index: string;
    released: string;
    typeOfWork: string;
    builtWith: string;
    source: string;
    openSource: string;
    privateSource: string;
    introduction: string;
    audience: string;
    challenge: string;
    solution: string;
    results: string;
    architecture: string;
    architectureHeading: string;
    part: string;
    achievements: string;
    features: string;
    stack: string;
    technologies: string;
    gallery: string;
    more: string;
  };
  /** Article list and article pages. */
  article: {
    by: string;
    minRead: string;
    writtenBy: string;
    readingTime: string;
    minute: string;
    minutes: string;
    tags: string;
    previous: string;
    next: string;
    neighbourBy: string;
    more: string;
  };
  /** Contact form. */
  contact: {
    firstName: string;
    lastName: string;
    email: string;
    message: string;
    topic: string;
    topicPlaceholder: string;
    submit: string;
    sending: string;
    success: string;
    privacyNote: string;
    privacyLink: string;
  };
  /** Legal pages. */
  legal: {
    updated: string;
  };
  /** Page not found (404). */
  notFound: {
    pageTitle: string;
    heading: string;
    headingSecond: string;
    code: string;
    message: string;
    link: string;
  };
}

export interface LegalSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocument {
  slug: "privacy-policy" | "terms-of-use";
  title: string;
  intro: string;
  updatedAt: string;
  sections: LegalSection[];
}
