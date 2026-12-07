/**
 * @file sections.ts
 * @description Pure, two-way mapping between the CMS's `v2.*` sections (the
 * wire format of /api/content) and the editorial content contracts.
 *
 * `toSections` builds the backend's default content from the local fixtures
 * (scripts/export-v2-seed.mts); `fromSections` reads published sections back.
 * Only type imports are allowed here so Node can run it with type stripping.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-06
 */
import type {
  AboutPageContent,
  ChatContent,
  HomeContent,
  InterfaceText,
  LegalDocument,
  MediaAsset,
  Navigation,
  PageContent,
  Profile,
  SeoContent,
} from "../contracts";

/** Everything the CMS sections describe. */
export interface EditorialContent {
  profile: Profile;
  navigation: Navigation;
  home: HomeContent;
  about: AboutPageContent;
  pages: PageContent;
  seo: SeoContent;
  legal: Record<LegalDocument["slug"], LegalDocument>;
  chat: ChatContent;
  ui: InterfaceText;
}

/** An image as the CMS stores it. */
export interface SectionImage {
  url: string;
  alt: string;
  focalX?: number | null;
  focalY?: number | null;
}

type Json = Record<string, unknown>;
export type Sections = Record<string, unknown>;

export const toImage = (asset: MediaAsset): SectionImage => ({
  url: asset.src,
  alt: asset.alt,
  focalX: asset.focus?.x ?? null,
  focalY: asset.focus?.y ?? null,
});

export function fromImage(image: SectionImage): MediaAsset {
  const { focalX, focalY } = image;
  return {
    kind: "image",
    src: image.url,
    alt: image.alt ?? "",
    poster: null,
    ...(typeof focalX === "number" && typeof focalY === "number" ? { focus: { x: focalX, y: focalY } } : {}),
  };
}

const optionalImage = (image: unknown): MediaAsset | null =>
  image && typeof image === "object" && (image as SectionImage).url ? fromImage(image as SectionImage) : null;

/** Applies `convert` to the named image fields of an object. */
function mapImages<T>(value: object, keys: readonly string[], convert: (image: never) => unknown): T {
  const out: Json = { ...(value as Json) };
  for (const key of keys) out[key] = convert(out[key] as never);
  return out as T;
}

const HOME_KEYS = {
  layout: "v2.home.layout",
  hero: "v2.home.hero",
  statement: "v2.home.statement",
  gallery: "v2.home.gallery",
  principles: "v2.home.principles",
  settle: "v2.home.settle",
  selectedWork: "v2.home.selected-work",
  archive: "v2.home.archive",
  disciplines: "v2.home.disciplines",
  unknown: "v2.home.unknown",
  emblem: "v2.home.emblem",
  pillars: "v2.home.pillars",
  quote: "v2.home.quote",
  spotlight: "v2.home.spotlight",
  testimonials: "v2.home.testimonials",
  about: "v2.home.about",
} as const satisfies Record<keyof HomeContent, string>;

const HOME_IMAGES: Partial<Record<keyof HomeContent, string[]>> = {
  statement: ["image"],
  principles: ["image", "panelImage"],
  settle: ["image"],
  unknown: ["image", "secondImage"],
};

/**
 * Optional owner images of home blocks: empty in the CMS (`url: ""`) or
 * missing from content saved before the field existed, they read as null.
 */
const HOME_OPTIONAL_IMAGES: Partial<Record<keyof HomeContent, string[]>> = {
  selectedWork: ["coverImage"],
};

const EMPTY_IMAGE: SectionImage = { url: "", alt: "", focalX: null, focalY: null };

/** Writes an optional image back in the CMS shape; nothing becomes an empty slot. */
const toOptionalImage = (asset: MediaAsset | null | undefined): SectionImage => (asset ? toImage(asset) : EMPTY_IMAGE);

/** Optional slot videos of home blocks (`{ kind, url, alt, poster }` in the CMS). */
const HOME_VIDEOS: Partial<Record<keyof HomeContent, string[]>> = {
  principles: ["panelVideo"],
  settle: ["video"],
};

/** Lists of placeholder media (`{ kind, url, alt, poster }` items) on project-driven blocks. */
const HOME_MEDIA_LISTS: Partial<Record<keyof HomeContent, string[]>> = {
  gallery: ["placeholders"],
  selectedWork: ["placeholders"],
  spotlight: ["placeholders"],
};

/** Home blocks that are lists in the contracts but objects in the CMS, and the list's field. */
const LIST_BLOCKS: Partial<Record<keyof HomeContent, string>> = { layout: "blocks", disciplines: "items", pillars: "items" };

interface SectionVideo {
  kind: "image" | "video";
  url: string;
  alt: string;
  poster: string | null;
}

const toVideo = (asset: MediaAsset): SectionVideo => ({ kind: asset.kind, url: asset.src, alt: asset.alt, poster: asset.poster ?? null });

const fromVideo = (video: SectionVideo): MediaAsset => ({ kind: video.kind, src: video.url, alt: video.alt ?? "", poster: video.poster ?? null });

/** A slot video to the CMS shape; nothing stays null. */
const toSlotVideo = (asset: MediaAsset | null | undefined): SectionVideo | null => (asset?.src ? toVideo(asset) : null);

/** A CMS slot video to an asset; anything without a URL (or absent, in older content) is null. */
const fromSlotVideo = (video: unknown): MediaAsset | null =>
  video && typeof video === "object" && (video as SectionVideo).url ? fromVideo({ ...(video as SectionVideo), kind: "video" }) : null;

/** A media list to the CMS shape. */
const toMediaList = (items: MediaAsset[] | undefined): SectionVideo[] => (items ?? []).map(toVideo);

/** A CMS media list to assets; items without a URL are dropped, a missing list is empty. */
const fromMediaList = (items: unknown): MediaAsset[] =>
  Array.isArray(items) ? (items as SectionVideo[]).filter((item) => item && item.url).map(fromVideo) : [];

const PORTRAITS = ["hero", "about", "quote", "contact", "avatar"] as const;

/**
 * Serialises editorial content into CMS sections.
 *
 * @param content - Fixture or repository content.
 * @returns One entry per `v2.*` section key.
 * @example toSections(content)["v2.home.quote"]
 */
export function toSections(content: EditorialContent): Sections {
  const { profile, home } = content;
  const sections: Sections = {
    "v2.profile": {
      ...profile,
      portraits: mapImages(profile.portraits, PORTRAITS, toImage as (image: never) => unknown),
      brand: {
        logo: profile.brand.logo ? toImage(profile.brand.logo) : null,
        signature: profile.brand.signature ? toImage(profile.brand.signature) : null,
      },
    },
    "v2.navigation": content.navigation,
    "v2.chat": content.chat,
    "v2.interface": content.ui,
    "v2.seo": { ...content.seo, socialImage: content.seo.socialImage ? toImage(content.seo.socialImage) : null },
    "v2.about": { ...content.about, videos: content.about.videos.map(toVideo) },
    "v2.page.work": content.pages.work,
    "v2.page.thoughts": content.pages.thoughts,
    "v2.page.credentials": content.pages.credentials,
    "v2.page.contact": content.pages.contact,
  };

  for (const [block, key] of Object.entries(HOME_KEYS) as Array<[keyof HomeContent, string]>) {
    const value = home[block];
    const list = LIST_BLOCKS[block];
    if (list) {
      sections[key] = { [list]: value };
      continue;
    }
    const required = mapImages<Json>(value as object, HOME_IMAGES[block] ?? [], toImage as (image: never) => unknown);
    const images = mapImages<Json>(required, HOME_OPTIONAL_IMAGES[block] ?? [], toOptionalImage as (image: never) => unknown);
    const videos = mapImages<Json>(images, HOME_VIDEOS[block] ?? [], toSlotVideo as (video: never) => unknown);
    sections[key] = mapImages<Json>(videos, HOME_MEDIA_LISTS[block] ?? [], toMediaList as (items: never) => unknown);
  }

  for (const [slug, key] of [["privacy-policy", "v2.legal.privacy"], ["terms-of-use", "v2.legal.terms"]] as const) {
    const { slug: _slug, ...document } = content.legal[slug];
    void _slug;
    sections[key] = document;
  }
  return sections;
}

const isObject = (value: unknown): value is Json => typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * Reads published CMS sections into the content contracts.
 *
 * A section the API does not serve (not migrated yet, or the backend is older)
 * keeps the fallback, block by block, so a partial CMS never blanks a page.
 *
 * @param sections - `sections` from GET /api/content.
 * @param fallback - Content used for anything missing.
 * @returns Complete editorial content.
 */
export function fromSections(sections: Sections, fallback: EditorialContent): EditorialContent {
  const read = <T>(key: string, otherwise: T, convert: (data: Json) => T = (data) => data as T): T => {
    const data = sections[key];
    return isObject(data) ? convert(data) : otherwise;
  };

  const profile = read<Profile>("v2.profile", fallback.profile, (data) => ({
    ...(data as unknown as Profile),
    portraits: isObject(data.portraits)
      ? mapImages<Profile["portraits"]>(data.portraits, PORTRAITS, fromImage as (image: never) => unknown)
      : fallback.profile.portraits,
    brand: isObject(data.brand)
      ? { logo: optionalImage(data.brand.logo), signature: optionalImage(data.brand.signature) }
      : fallback.profile.brand,
  }));

  const home = { ...fallback.home } as unknown as Json;
  for (const [block, key] of Object.entries(HOME_KEYS) as Array<[keyof HomeContent, string]>) {
    home[block] = read<unknown>(key, fallback.home[block], (data) => {
      const list = LIST_BLOCKS[block];
      if (list) return data[list];
      const required = mapImages<Json>(data, HOME_IMAGES[block] ?? [], fromImage as (image: never) => unknown);
      const images = mapImages<Json>(required, HOME_OPTIONAL_IMAGES[block] ?? [], optionalImage as (image: never) => unknown);
      const videos = mapImages<Json>(images, HOME_VIDEOS[block] ?? [], fromSlotVideo as (video: never) => unknown);
      const value = mapImages<Json>(videos, HOME_MEDIA_LISTS[block] ?? [], fromMediaList as (items: never) => unknown);
      // The API trims strings; the ring needs its trailing gap to repeat cleanly.
      if (block === "emblem" && typeof value.ring === "string") value.ring = `${value.ring.trimEnd()} `;
      return value;
    });
  }

  const legal = (slug: LegalDocument["slug"], key: string): LegalDocument =>
    read<LegalDocument>(key, fallback.legal[slug], (data) => ({ ...(data as unknown as LegalDocument), slug }));

  // Merged word by word, so a label added after the section was saved still shows.
  const ui = read<InterfaceText>("v2.interface", fallback.ui, (data) =>
    Object.fromEntries(
      Object.entries(fallback.ui).map(([group, words]) => [group, { ...words, ...(isObject(data[group]) ? (data[group] as Json) : {}) }]),
    ) as unknown as InterfaceText,
  );

  return {
    profile,
    ui,
    navigation: read<Navigation>("v2.navigation", fallback.navigation),
    home: home as unknown as HomeContent,
    about: read<AboutPageContent>("v2.about", fallback.about, (data) => ({
      ...(data as unknown as AboutPageContent),
      // Fields added later are absent from content saved before them.
      education: Array.isArray(data.education) ? (data.education as AboutPageContent["education"]) : [],
      recognition: Array.isArray(data.recognition) ? (data.recognition as AboutPageContent["recognition"]) : [],
      videos: Array.isArray(data.videos) ? (data.videos as SectionVideo[]).map(fromVideo) : [],
    })),
    pages: {
      work: read("v2.page.work", fallback.pages.work),
      thoughts: read("v2.page.thoughts", fallback.pages.thoughts),
      credentials: read("v2.page.credentials", fallback.pages.credentials),
      contact: read("v2.page.contact", fallback.pages.contact, (data) => ({
        ...fallback.pages.contact,
        // Topics were added after the first contact copy; older rows lack them.
        ...(data as unknown as PageContent["contact"]),
      })),
    },
    chat: read("v2.chat", fallback.chat, (data) => ({ ...fallback.chat, ...(data as unknown as ChatContent) })),
    seo: read<SeoContent>("v2.seo", fallback.seo, (data) => ({
      ...(data as unknown as SeoContent),
      socialImage: optionalImage(data.socialImage),
    })),
    legal: {
      "privacy-policy": legal("privacy-policy", "v2.legal.privacy"),
      "terms-of-use": legal("terms-of-use", "v2.legal.terms"),
    },
  };
}
