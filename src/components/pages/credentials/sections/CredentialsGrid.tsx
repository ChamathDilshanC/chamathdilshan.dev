/**
 * @file CredentialsGrid.tsx
 * @description Credentials page: the grid of certificate and badge cards
 *              (all breakpoints; the columns follow the width in CSS).
 * @author ChamathDilshanC
 * @created 2026-12-08
 * @lastModified 2026-12-08
 */

import type { Credential } from "@/content/contracts";
import { countKinds, CREDENTIAL_LABELS, formatMonth } from "@/lib/credentials";
import { optimizedImage } from "@/lib/media";
import { CredentialFilter } from "./CredentialFilter";
import { CredentialIncludes } from "./CredentialIncludes";
import { ExpiryLabel } from "./ExpiryLabel";

/**
 * Every published credential, newest issue first, in a responsive grid with
 * a kind filter. Renders a short note while the CMS has none.
 *
 * @param props.credentials - Published credentials, newest issue first.
 * @returns The section.
 * @example
 * <CredentialsGrid credentials={credentials} />
 */
export function CredentialsGrid({ credentials }: { credentials: Credential[] }): React.JSX.Element {
  return (
    <section className="cred-section" data-framer-name="Credentials (CMS)">
      {credentials.length === 0 ? (
        <p className="cred-empty">{CREDENTIAL_LABELS.empty}</p>
      ) : (
        <CredentialFilter counts={countKinds(credentials)}>
          <ul className="cred-grid">
            {credentials.map((credential, index) => (
              <CredentialCard key={credential.id} credential={credential} index={index} />
            ))}
          </ul>
        </CredentialFilter>
      )}
    </section>
  );
}

/**
 * One certificate or badge: artwork, issuer, title, dates, skills, the
 * certificates it includes, ID and the link to verify it at the issuer.
 *
 * @param props.credential - The credential shown.
 * @param props.index - Position in the grid; staggers the entrance.
 * @returns The card.
 */
function CredentialCard({ credential: c, index }: { credential: Credential; index: number }): React.JSX.Element {
  const kind = CREDENTIAL_LABELS.kind[c.kind];
  const image = c.image ? optimizedImage(c.image, 640) : null;
  return (
    <li className="cred-card" data-kind={c.kind} style={{ "--cred-i": Math.min(index, 8) } as React.CSSProperties}>
      <div className="cred-media" data-kind={c.kind}>
        {image && c.kind === "badge" && (
          // The badge glows in its own colours: a blurred copy behind it
          // (credentials.css). Same URL as the badge, so one download.
          <span className="cred-glow" aria-hidden="true">
            <img src={image} alt="" loading="lazy" decoding="async" />
          </span>
        )}
        {image ? (
          <img src={image} alt={`${c.title} ${kind.toLowerCase()}`} loading="lazy" decoding="async" />
        ) : (
          <span className="cred-media-fallback" aria-hidden="true">
            {c.issuerLogo ? <img src={c.issuerLogo} alt="" loading="lazy" decoding="async" /> : c.issuer.charAt(0)}
          </span>
        )}
        <span className="cred-kind">{kind}</span>
      </div>
      <div className="cred-body">
        <p className="cred-issuer">
          {c.issuerLogo && <img src={c.issuerLogo} alt="" width={18} height={18} loading="lazy" decoding="async" />}
          <span>{c.issuer}</span>
        </p>
        <h3 className="cred-title">{c.title}</h3>
        {c.description && <p className="cred-description">{c.description}</p>}
        <p className="cred-dates">
          <span>
            {CREDENTIAL_LABELS.issued} <time dateTime={c.issuedOn}>{formatMonth(c.issuedOn)}</time>
          </span>
          <span aria-hidden="true">·</span>
          <ExpiryLabel expiresOn={c.expiresOn} />
        </p>
        {c.skills.length > 0 && (
          <ul className="cred-skills" aria-label="Skills">
            {c.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        )}
        <CredentialIncludes items={c.includes} title={c.title} issuedOn={c.issuedOn} />
        {(c.credentialId || c.credentialUrl) && (
          <div className="cred-foot">
            {c.credentialId && (
              <span className="cred-id">
                {CREDENTIAL_LABELS.id} {c.credentialId}
              </span>
            )}
            {c.credentialUrl && (
              <a className="cred-verify" href={c.credentialUrl} target="_blank" rel="noopener noreferrer" aria-label={`${CREDENTIAL_LABELS.verify} ${c.title} (opens in a new tab)`}>
                {CREDENTIAL_LABELS.verify}
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        )}
      </div>
    </li>
  );
}
