/**
 * @file credentials.test.tsx
 * @description The /credentials page: month and expiry helpers, the API
 *              mapper (images the CSP would block are dropped), the card grid
 *              (filter only with both kinds, verify links, empty state), the
 *              certificates included in a credential, the JSON-LD credential
 *              list and the llms.txt entries.
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { CredentialsGrid } from "../src/components/pages/credentials/sections/CredentialsGrid";
import type { Credential } from "../src/content/contracts";
import { displayableImage, mapCredential } from "../src/content/mappers/from-api";
import { countKinds, currentMonth, formatMonth, isExpired } from "../src/lib/credentials";
import { credentialsPageNode } from "../src/lib/structured-data";

const credential = (overrides: Partial<Credential> = {}): Credential => ({
  id: 1,
  kind: "badge",
  title: "AWS Certified Cloud Practitioner",
  issuer: "Amazon Web Services",
  issuerLogo: "https://thesvg.org/icons/aws/default.svg",
  image: "https://res.cloudinary.com/demo/image/upload/v1/site/aws-ccp.png",
  issuedOn: "2026-03",
  expiresOn: "2029-03",
  credentialId: "ABC-123",
  credentialUrl: "https://www.credly.com/badges/example",
  skills: ["AWS", "Cloud"],
  description: "",
  includes: [],
  ...overrides,
});

const CERT = "https://res.cloudinary.com/demo/image/upload/v1/site/q-cli.png";

describe("credential helpers", () => {
  it("formats months with fixed English names", () => {
    expect(formatMonth("2026-03")).toBe("Mar 2026");
    expect(formatMonth("2026-12")).toBe("Dec 2026");
    expect(formatMonth("not a month")).toBe("not a month");
  });

  it("keeps a credential valid through its expiry month", () => {
    expect(isExpired("2026-12", "2026-12")).toBe(false);
    expect(isExpired("2026-11", "2026-12")).toBe(true);
    expect(isExpired(null, "2099-01")).toBe(false);
    expect(currentMonth(new Date(2026, 0, 5))).toBe("2026-01");
  });

  it("counts kinds", () => {
    expect(countKinds([credential(), credential({ id: 2, kind: "certificate" })])).toEqual({ all: 2, badge: 1, certificate: 1 });
  });
});

describe("mapCredential", () => {
  it("drops images the site's Content-Security-Policy would block", () => {
    expect(displayableImage("https://images.credly.com/size/340x340/images/x.png")).toBe(false);
    expect(displayableImage("//evil.example/x.png")).toBe(false);
    expect(displayableImage("/images/brand/logo.png")).toBe(true);
    const mapped = mapCredential({ id: 3, kind: "badge", title: "T", issuer: "I", issuedOn: "2026-01", image: "https://images.credly.com/x.png", issuerLogo: "https://thesvg.org/icons/aws/default.svg" });
    expect(mapped.image).toBeNull();
    expect(mapped.issuerLogo).toBe("https://thesvg.org/icons/aws/default.svg");
  });

  it("fills optional fields and reads unknown kinds as certificates", () => {
    expect(mapCredential({ id: 4, kind: "diploma", title: " T ", issuer: "I", issuedOn: "2026-01" })).toMatchObject({
      kind: "certificate",
      expiresOn: null,
      credentialId: "",
      credentialUrl: null,
      skills: [],
      description: "",
      includes: [],
    });
  });

  it("keeps included certificates in order, dropping blank titles and blocked pictures", () => {
    const mapped = mapCredential({
      id: 5, kind: "badge", title: "T", issuer: "I", issuedOn: "2026-12",
      includes: [
        { title: " Setup Amazon Q Developer ", completedOn: "2026-12", image: CERT },
        { title: "  " },
        { title: "Prompt Engineering", image: "https://images.credly.com/x.png", url: "https://skillbuilder.aws/x" },
      ],
    });
    expect(mapped.includes).toEqual([
      { title: "Setup Amazon Q Developer", completedOn: "2026-12", image: CERT, url: null },
      { title: "Prompt Engineering", completedOn: null, image: null, url: "https://skillbuilder.aws/x" },
    ]);
  });
});

describe("credentials grid", () => {
  const html = (credentials: Credential[]) => renderToStaticMarkup(<CredentialsGrid credentials={credentials} />);

  it("renders one card per credential with a verify link that opens safely", () => {
    const out = html([credential(), credential({ id: 2, kind: "certificate", title: "Learning Docker", issuer: "LinkedIn Learning" })]);
    expect(out.match(/class="cred-card"/g)).toHaveLength(2);
    expect(out).toContain('href="https://www.credly.com/badges/example"');
    expect(out).toContain('rel="noopener noreferrer"');
    expect(out).toContain("Issued <time");
    expect(out).toContain('dateTime="2029-03"');
    expect(out).toContain("cred-filter-option");
  });

  it("shows no filter when every credential is the same kind", () => {
    expect(html([credential()])).not.toContain("cred-filter-option");
  });

  it("falls back to the issuer mark without artwork and hides empty parts", () => {
    const out = html([credential({ image: null, issuerLogo: null, credentialId: "", credentialUrl: null, skills: [] })]);
    expect(out).toContain("cred-media-fallback");
    expect(out).not.toContain("cred-foot");
    expect(out).not.toContain("cred-skills");
  });

  it("lists included certificates in a closed dialog, with a viewer or a verify link", () => {
    const out = html([
      credential({
        issuedOn: "2026-12",
        includes: [
          { title: "Amazon Q Developer: Command Line Interface (CLI)", completedOn: "2026-12", image: CERT, url: null },
          { title: "Setup Amazon Q Developer", completedOn: "2026-11", image: null, url: "https://skillbuilder.aws/x" },
          { title: "Customization in Amazon Q Developer", completedOn: null, image: null, url: null },
        ],
      }),
    ]);
    // The card shows a button; the list sits in a closed dialog (still in the HTML).
    expect(out).toContain('class="cred-includes-open"');
    expect(out).toContain('aria-haspopup="dialog"');
    expect(out).toMatch(/<dialog[^>]*class="cred-includes-dialog"/);
    expect(out).not.toMatch(/<dialog[^>]*\sopen/);
    expect(out).toContain("3 certificates included");
    expect(out.match(/class="cred-include"/g)).toHaveLength(3);
    expect(out).toContain('aria-label="View: Amazon Q Developer: Command Line Interface (CLI)"');
    // No certificate picture downloads until one is viewed.
    expect(out).not.toContain("q-cli.png");
    expect(out).toContain('href="https://skillbuilder.aws/x"');
    // A month is shown only when it differs from the credential's own.
    expect(out.match(/Completed <time/g)).toHaveLength(1);
    expect(out).toContain('dateTime="2026-11"');
  });

  it("shows no list without included certificates", () => {
    expect(html([credential()])).not.toContain("cred-includes");
    expect(html([credential({ includes: [{ title: "One", completedOn: null, image: null, url: null }] })])).toContain("1 certificate included");
  });

  it("shows a note while there are no credentials", () => {
    expect(html([])).toContain("cred-empty");
  });
});

describe("credentials JSON-LD", () => {
  it("lists each credential as an EducationalOccupationalCredential", () => {
    const node = credentialsPageNode({ path: "/credentials", name: "Credentials", description: "d", credentials: [credential()] }) as {
      mainEntity: { itemListElement: Array<{ item: Record<string, unknown> }> };
    };
    const item = node.mainEntity.itemListElement[0]?.item;
    expect(item).toMatchObject({
      "@type": "EducationalOccupationalCredential",
      name: "AWS Certified Cloud Practitioner",
      credentialCategory: "badge",
      recognizedBy: { "@type": "Organization", name: "Amazon Web Services" },
      expires: "2029-03",
    });
    expect(item).not.toHaveProperty("description");
  });
});
