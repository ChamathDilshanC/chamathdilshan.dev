/**
 * @file pages.ts
 * @description Copy for the About page and the legal documents. The process
 * steps and toolbox are taken verbatim from the live site's about sections.
 *
 * The legal documents describe what this frontend actually does (static
 * pages, self-hosted fonts, Cloudinary media, mailto contact, no analytics
 * or tracking cookies). They must be reviewed by the owner before launch.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-07
 */
import type { AboutPageContent, ChatContent, LegalDocument, PageContent, SeoContent } from "../contracts";

export const aboutPage: AboutPageContent = {
  intro:
    "An independent engineer building web products for clients worldwide — fast, accessible web apps, APIs and cloud platforms for ambitious teams that plan for tomorrow.",
  principles: [
    { label: "01 — Listen", text: "Every build starts with listening. Users, constraints and goals come before a single line of code." },
    { label: "02 — Ship small", text: "Working slices every week on a live URL, instead of one big reveal at the end." },
    { label: "03 — Stay close", text: "After launch I monitor, tune and extend what we shipped as the team grows." },
  ],
  process: [
    {
      number: "001",
      title: "Discover",
      body: "I start by listening. Calls, a look at your users and a review of what already exists show what makes the product different and what it needs first.",
      included: ["Discovery call & workshop", "User and competitor review", "Technical audit of what exists"],
    },
    {
      number: "002",
      title: "Build",
      body: "I design the data, the API and the interface together, shipping small working slices you can click through every week instead of one big reveal.",
      included: ["Weekly demos on a live URL", "Typed APIs with tests", "Accessible, responsive UI"],
    },
    {
      number: "003",
      title: "Launch",
      body: "I harden, measure and hand over, with docs, monitoring and a deploy pipeline, so your team can keep shipping long after launch day.",
      included: ["CI/CD and monitoring", "Docs and handover session", "30 days of launch support"],
    },
  ],
  toolbox: [
    { name: "VS Code", role: "Editor" },
    { name: "Figma", role: "Design" },
    { name: "Docker", role: "Containers" },
    { name: "GitHub Actions", role: "CI/CD" },
    { name: "Supabase", role: "Data & Auth" },
  ],
  // Mirrors About → Education in the CMS (from the owner's résumé), so the
  // home page's education list survives an API outage.
  education: [
    { title: "Higher National Diploma (HND) in Software Engineering (Top-Up)", organisation: "Institute of Software Engineering", period: "Aug 2023 – Mar 2026", detail: "", link: null },
    { title: "Certificate in Full Stack Engineer", organisation: "University of Moratuwa", period: "Jun 2025 – Aug 2025", detail: "", link: null },
    { title: "Diploma in Spoken English", organisation: "Oxbridge College", period: "Mar 2023 – Mar 2024", detail: "", link: null },
    { title: "GCE Advanced Level — Commerce Stream", organisation: "K/Gurulugomie Maha Vidyalaya", period: "", detail: "Accounting B · Economics C · Business Studies C", link: null },
    { title: "GCE Ordinary Level", organisation: "K/Gurulugomie Maha Vidyalaya", period: "", detail: "", link: null },
  ],
  recognition: [],
  videos: [],
};

const UPDATED = "2026-12-03";

export const legalDocuments: Record<LegalDocument["slug"], LegalDocument> = {
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy policy",
    intro:
      "This site respects your privacy. This page explains what happens to information when you visit chamathdilshan.com, and what does not happen.",
    updatedAt: "2026-12-05",
    sections: [
      {
        title: "Important information",
        paragraphs: ["This policy explains:"],
        bullets: ["What data is processed", "How it is used", "How it is kept secure", "Your rights regarding your data"],
      },
      {
        title: "What is processed",
        paragraphs: [
          "The site uses no advertising or tracking cookies, no third-party trackers, and does not ask you to create an account.",
          "It counts visits with its own anonymous statistics: pages viewed, time spent, the referring site and any campaign tag in the link (utm_source), country, device and browser type, clicks on outbound and email links, and whether the contact form was sent (never what it says). IP addresses and browser details are not stored. Visits are counted with a one-way code that changes every day, and a random identifier is kept in your browser tab until you close it. Visits are not counted if your browser sends Do Not Track or Global Privacy Control. Records are deleted after about 13 months.",
          "Like any website, the hosting provider receives standard request data (IP address, browser and requested page) to deliver pages and protect the service. Images and videos are delivered by Cloudinary's content delivery network, which receives the same request data for the files it serves.",
          "Some articles embed YouTube videos in privacy-enhanced mode (youtube-nocookie.com). When such an article loads, YouTube receives the same request data, and it may store information in your browser once you play the video, under Google's own terms.",
        ],
      },
      {
        title: "Contacting me",
        paragraphs: [
          "When you send the contact form, your name, email address, chosen topic and message go to this site’s server, which emails them to me through Resend, an email delivery service. The server does not keep a copy in its database; the email is the record, and I use it only to reply to you. Your IP address is held in memory for up to an hour to limit abuse.",
        ],
      },
      {
        title: "The AI assistant",
        paragraphs: [
          "If you use the assistant, your question and the recent messages of that conversation are sent to this site’s server and on to an AI provider (Google Gemini, Groq or OpenRouter) to write the answer. The site does not store the conversation, but the provider processes it under its own terms. Do not include private or sensitive information.",
        ],
      },
      {
        title: "Your rights",
        paragraphs: [
          "You can ask what personal information I hold about you, ask for it to be corrected or deleted, or withdraw consent at any time by emailing chamathdilshan.dev@gmail.com.",
        ],
      },
      {
        title: "Changes",
        paragraphs: ["If this policy changes, the updated version will be published on this page with a new date."],
      },
    ],
  },
  "terms-of-use": {
    slug: "terms-of-use",
    title: "Terms of use",
    intro:
      "These terms apply to everyone who visits chamathdilshan.com. By using the site you agree to them; if you do not agree, please do not use the site.",
    updatedAt: UPDATED,
    sections: [
      {
        title: "Content and ownership",
        paragraphs: [
          "Unless stated otherwise, the writing, project descriptions, photography and design on this site belong to Chamath Dilshan. You may share links and short quotations with attribution.",
          "Open-source projects linked from this site are governed by the licences in their own repositories.",
        ],
      },
      {
        title: "Acceptable use",
        paragraphs: ["Please do not:"],
        bullets: [
          "Copy or republish substantial parts of the site without permission",
          "Attempt to disrupt, probe or overload the site or its infrastructure",
          "Use the site for anything unlawful",
        ],
      },
      {
        title: "No warranty",
        paragraphs: [
          "Articles and code samples are shared for learning. They are provided as they are, without warranty, and should be reviewed before use in your own projects.",
        ],
      },
      {
        title: "External links",
        paragraphs: ["Links to third-party sites are provided for convenience; I am not responsible for their content or policies."],
      },
      {
        title: "Contact",
        paragraphs: ["Questions about these terms can be sent to chamathdilshan.dev@gmail.com."],
      },
    ],
  },
};

export const chatContent: ChatContent = {
  enabled: true,
  showOnAbout: true,
  showLauncher: true,
  heading: "Ask about my work",
  greeting: "Ask me about my work, projects or experience.",
  placeholder: "Type your question",
  suggestions: [
    { question: "What do you do?", answer: "" },
    { question: "Which projects have you built?", answer: "" },
    { question: "How can I get in touch?", answer: "" },
  ],
  disclaimer: "Answers are generated by AI and can be wrong. Your question is sent to an AI provider, so leave out private details.",
};

export const pageContent: PageContent = {
  work: {
    meta: {
      title: "Work",
      description: "Case studies: web platforms, APIs, AI tooling, desktop and mobile apps built and shipped by Chamath Dilshan.",
    },
    heading: "Work",
  },
  thoughts: {
    meta: {
      title: "Thoughts",
      description: "Writing on web engineering, networking, databases, security and AI-assisted development by Chamath Dilshan.",
    },
    heading: "Thoughts",
    kicker: "The engineering log",
    statement: ["Notes from building", "and shipping software."],
  },
  credentials: {
    meta: {
      title: "Credentials",
      description: "Certificates and digital badges earned by Chamath Dilshan: cloud, software engineering and AI, each with a link to verify it.",
    },
    heading: "Credentials",
    kicker: "Certificates & badges",
    statement: ["Proof of the learning", "behind the work."],
  },
  contact: {
    meta: { title: "Contact", description: "Get in touch with Chamath Dilshan about a project, a role or a question." },
    heading: "Contact me",
    statement: "Have a product to build, a system to untangle, or a question about something here?",
    socialsLabel: "Socials",
    intro: "Tell me what you are building or what you would like to ask. You can also write to me directly at",
    categories: ["Project enquiry", "Job opportunity", "Collaboration", "Something else"],
  },
};

export const seoContent: SeoContent = {
  siteName: "Chamath Dilshan",
  defaultTitle: "Chamath Dilshan — Software Engineer",
  defaultDescription: "Software engineer building fast, accessible web apps, APIs and cloud platforms.",
  socialImage: null,
  home: {
    title: "Chamath Dilshan — Software Engineer",
    description: "Software engineer building fast, accessible web apps, APIs and cloud platforms.",
  },
  about: {
    title: "About",
    description: "Chamath Dilshan is an independent software engineer building web products, APIs and cloud platforms.",
  },
};
