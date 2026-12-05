/**
 * @file site-footer.tsx
 * @description Lime footer (reference home §15): barcode band, giant name,
 * contact block, two link columns, giant wordmark and a copyright row with
 * back-to-top. Server component; only the back-to-top arrow hydrates.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import Link from "next/link";
import type { Navigation, Profile, InterfaceText } from "@/content/contracts";
import { BackToTop } from "@/components/layout/back-to-top";
import { FitText } from "@/components/ui/fit-text";
import { RollText } from "@/components/ui/roll-text";

interface SiteFooterProps {
  text: InterfaceText["footer"];
  profile: Profile;
  navigation: Navigation;
}

// min-h-6 keeps each link a 24px target (WCAG 2.2, 2.5.8).
const linkClass = "block min-h-6 w-fit text-body leading-[1.4] font-bold tracking-[-0.04em] uppercase";

export function SiteFooter({ profile, navigation, text }: SiteFooterProps) {
  const year = new Date().getUTCFullYear();
  const external = profile.socials.filter((social) => social.network !== "email");

  return (
    <footer id="site-footer" className="bg-lime text-ink">
      <div aria-hidden="true" className="tex-barcode h-[60px]" />

      <FitText as="p" text={profile.name} em={FOOTER_NAME_EM} className="px-6 pt-8 pb-6 tracking-[-0.075em] m:pt-14" />

      <div className="border-t border-ink/90">
        <div className="grid gap-10 px-6 py-6 m:grid-cols-2 m:gap-6">
          <div className="grid gap-8 border-l-8 border-ink pl-4 l:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
            <address className="not-italic">
              <a href={`mailto:${profile.email}`} className="block w-fit text-[1.25rem] leading-tight font-semibold tracking-[-0.05em] [overflow-wrap:anywhere]">
                {profile.email}
              </a>
              {external.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block w-fit text-body font-semibold tracking-[-0.04em]"
                >
                  {social.label} <span className="sr-only">(opens in a new tab)</span>
                </a>
              ))}
            </address>
            <div>
              <p className="text-[1.25rem] leading-tight font-semibold tracking-[-0.05em] uppercase">{profile.role}</p>
              <p className="mt-4 font-plex text-body leading-[1.3] uppercase">
                {profile.location}
                <br />
                {profile.availability}
              </p>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-6 border-l-8 border-ink pl-4">
            <ul>
              {[...navigation.primary, ...navigation.secondary].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    <RollText text={item.label} />
                  </Link>
                </li>
              ))}
            </ul>
            <ul>
              {profile.socials.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    className={linkClass}
                    {...(social.network === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    <RollText text={social.label} />
                  </a>
                </li>
              ))}
              <li>
                <Link href="/404" className={linkClass}>
                  <RollText text={text.notFoundLink} />
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-t border-ink/90">
        <FitText as="p" text={profile.wordmark.toUpperCase()} em={FOOTER_WORDMARK_EM} className="px-6 pt-8 pb-4 m:pt-10" decorative />
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-ink/90 px-6 py-3 text-small font-semibold">
        <p>
          © {year} {profile.name}. {text.rights}
        </p>
        <BackToTop label={text.backToTop} />
        <p className="hidden m:block">
          {profile.location} — {profile.availability}
        </p>
      </div>
    </footer>
  );
}

/** Measured em widths (Inter 700 at the giant tracking); see FitText. */
const FOOTER_NAME_EM = 7.22;
const FOOTER_WORDMARK_EM = 4.7;
