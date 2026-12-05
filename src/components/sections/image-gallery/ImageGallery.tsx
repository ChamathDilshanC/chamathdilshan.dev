/**
 * @file ImageGallery.tsx
 * @description Two-row gallery of six project images with parallax offsets (CMS: Home → Floating gallery projects).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { BreakpointSwitch } from "@/components/framer/BreakpointSwitch";
import { ImageGalleryDesktop } from "./variants/ImageGalleryDesktop";
import { ImageGalleryPhone } from "./variants/ImageGalleryPhone";
import { ImageGalleryTablet } from "./variants/ImageGalleryTablet";

/**
 * Two-row gallery of six project images with parallax offsets (CMS: Home → Floating gallery projects).
 *
 * Renders all three breakpoint layouts; CSS media queries show exactly one,
 * so the server-rendered HTML is correct before any JavaScript runs.
 *
 * @returns {React.JSX.Element} The Image Gallery section.
 * @example
 * <ImageGallery />
 */
export function ImageGallery(): React.JSX.Element {
  return (
    <BreakpointSwitch
      desktop={<ImageGalleryDesktop />}
      tablet={<ImageGalleryTablet />}
      phone={<ImageGalleryPhone />}
    />
  );
}
