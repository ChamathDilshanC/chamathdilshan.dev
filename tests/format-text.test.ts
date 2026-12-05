/**
 * @file format-text.test.ts
 * @description Unit tests for the pure formatting and text-splitting helpers
 * behind dates, index labels, accents, reveal splitting and display titles.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import { describe, expect, it } from "vitest";

import { formatDate, formatMonthYear, hostLabel, indexLabel, toRoman } from "../lib/format";
import { isActive } from "../lib/nav";
import { vars } from "../lib/style";
import {
  afterFirstSentence,
  breakAfterSlashes,
  firstSentence,
  parseAccents,
  shortTitle,
  splitLines,
  stripAccents,
  toGraphemes,
  toWords,
} from "../lib/text";

describe("format", () => {
  it("formats ISO dates in UTC without depending on the machine's time zone", () => {
    expect(formatDate("2026-11-09")).toBe("Nov 09, 2026");
    expect(formatDate("2026-01-01T23:59:59-11:00")).toBe("Jan 01, 2026");
  });

  it("leaves malformed dates visible instead of printing Invalid Date", () => {
    expect(formatDate("soon")).toBe("soon");
    expect(formatDate("2026-13-01")).toBe("2026-13-01");
  });

  it("formats month-year ranges and treats null as an ongoing role", () => {
    expect(formatMonthYear("2026-03")).toBe("Mar 2026");
    expect(formatMonthYear(null)).toBe("Present");
  });

  it("pads index labels", () => {
    expect(indexLabel(3)).toBe("003");
    expect(indexLabel(12, 2)).toBe("12");
  });

  it("converts positive integers to Roman numerals and rejects the rest", () => {
    expect(toRoman(1)).toBe("I");
    expect(toRoman(14)).toBe("XIV");
    expect(toRoman(2026)).toBe("MMXXVI");
    expect(() => toRoman(0)).toThrow(RangeError);
    expect(() => toRoman(1.5)).toThrow(RangeError);
  });

  it("shortens URLs to a bare host", () => {
    expect(hostLabel("https://www.github.com/ChamathDilshanC")).toBe("github.com");
    expect(hostLabel("not a url")).toBe("not a url");
  });
});

describe("text", () => {
  it("parses [[accent]] markup into segments", () => {
    expect(parseAccents("load [[fast]] now")).toEqual([
      { text: "load ", accent: false },
      { text: "fast", accent: true },
      { text: " now", accent: false },
    ]);
    expect(stripAccents("load [[fast]] now")).toBe("load fast now");
  });

  it("splits segments into words that keep their accent", () => {
    expect(toWords(parseAccents("a [[b c]] d"))).toEqual([
      { text: "a", accent: false },
      { text: "b", accent: true },
      { text: "c", accent: true },
      { text: "d", accent: false },
    ]);
  });

  it("never cuts emoji or combined characters in half", () => {
    expect(toGraphemes("é👍🏽")).toEqual(["é", "👍🏽"]);
  });

  it("separates the first sentence from the rest", () => {
    expect(firstSentence("Fast. Small.")).toBe("Fast.");
    expect(afterFirstSentence("Fast. Small.")).toBe("Small.");
    expect(afterFirstSentence("Only one.")).toBe("");
    // A decimal point is not a sentence end.
    expect(firstSentence("Runs on .NET 8 today. Ships weekly.")).toBe("Runs on .NET 8 today.");
  });

  it("drops a subtitle from display titles", () => {
    expect(shortTitle("VibeNet - Real-Time Chat Ecosystem")).toBe("VibeNet");
    expect(shortTitle("Cap-It-Screen-Recorder")).toBe("Cap-It-Screen-Recorder");
  });

  it("splits headings into two balanced lines", () => {
    expect(splitLines("DocMind AI")).toEqual(["DocMind", "AI"]);
    expect(splitLines("SpendSight Mobile Application")).toEqual(["SpendSight Mobile", "Application"]);
    expect(splitLines("Framelo")).toEqual(["Framelo", ""]);
  });

  it("adds an invisible break opportunity after slashes", () => {
    expect(breakAfterSlashes("JavaScript/TypeScript")).toBe("JavaScript/​TypeScript");
    expect(breakAfterSlashes("React")).toBe("React");
  });
});

describe("navigation and style helpers", () => {
  it("marks a section active on its own page and its children", () => {
    expect(isActive("/work", "/work")).toBe(true);
    expect(isActive("/work/main-docmind-ai", "/work")).toBe(true);
    expect(isActive("/workshop", "/work")).toBe(false);
    expect(isActive("/about", "/")).toBe(false);
    expect(isActive("/", "/")).toBe(true);
  });

  it("passes CSS custom properties through as style entries", () => {
    expect(vars({ "--i": 2, "--enter": "fade-in" })).toEqual({ "--i": 2, "--enter": "fade-in" });
  });
});
