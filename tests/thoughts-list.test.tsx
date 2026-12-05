/**
 * @file thoughts-list.test.tsx
 * @description The Thoughts index byline: the author photo shows only when the
 *              profile has an avatar, so an empty portrait never draws a
 *              broken image.
 * @author ChamathDilshanC
 * @created 2026-12-06
 * @lastModified 2026-12-06
 */
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { ThoughtsList } from "../src/components/pages/thoughts/sections/ThoughtsList";
import type { Article } from "../src/content/contracts";
import { sampleArticle } from "./samples";

const article = (avatarSrc: string): Article => ({
  ...sampleArticle("alpha", "2026-12-01"),
  author: { name: "Chamath Dilshan", avatar: { kind: "image", src: avatarSrc, alt: "" } },
});

const html = (avatarSrc: string) => renderToStaticMarkup(<ThoughtsList articles={[article(avatarSrc)]} />);

describe("thoughts byline photo", () => {
  it("is left out when the profile has no avatar", () => {
    const out = html("");
    expect(out).not.toContain('data-framer-name="Photo"');
    expect(out).not.toContain('alt="Chamath Dilshan"');
    expect(out).toContain("Chamath Dilshan");
  });

  it("shows the avatar at every breakpoint when there is one", () => {
    const out = html("/images/avatar.jpg");
    expect(out.match(/data-framer-name="Photo"/g)).toHaveLength(3);
    expect(out.match(/alt="Chamath Dilshan"/g)).toHaveLength(3);
  });
});
