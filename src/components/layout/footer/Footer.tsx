/**
 * @file Footer.tsx
 * @description Public footer component wrapping the generated footer markup
 *              and the copy-to-clipboard behaviour of the contact details.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-04
 */

import { CopyToClipboard } from "./CopyToClipboard";
import { FooterMarkup } from "./FooterMarkup";

/**
 * Site footer with contact details, wordmark and copyright.
 *
 * @returns {React.JSX.Element} The footer.
 * @example
 * <Footer />
 */
export function Footer(): React.JSX.Element {
  return (
    <>
      <FooterMarkup />
      <CopyToClipboard />
    </>
  );
}
