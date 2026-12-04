/**
 * @file about-block.tsx
 * @description Home §14, anchored at #about-me: the giant greeting, lime
 * name and mono tagline, a centred portrait, a statement revealed word by
 * word, then a maxim, the practice line with dimmed words, socials, the
 * services list and the "View the work" action.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { HomeContent, Profile, InterfaceText } from "@/content/contracts";
import { MediaImage } from "@/components/media/media-image";
import { RevealWords } from "@/components/motion/reveal-text";
import { HighlightLink } from "@/components/ui/highlight-link";
import { SocialIcon } from "@/components/ui/icons";

interface AboutBlockProps {
  text: InterfaceText["home"];
  about: HomeContent["about"];
  profile: Profile;
}

export function AboutBlock({ about, profile, text }: AboutBlockProps) {
  return (
    <section id="about-me" aria-labelledby="about-title" className="bg-ink px-6 pt-24 pb-24 text-fog m:pt-[5.5rem]">
      <div className="grid gap-12 m:grid-cols-[1fr_minmax(0,30%)_1fr] m:gap-[4%]">
        <div>
          <h2 id="about-title">
            <span aria-hidden="true" className="block text-[clamp(6rem,3rem+11vw,14.5rem)] leading-[0.8] font-bold tracking-[-0.08em] uppercase">
              {about.greeting}
            </span>
            <span className="sr-only">About </span>
            <span className="mt-4 block text-[clamp(2.25rem,1.5rem+2.3vw,3.5rem)] leading-[0.92] font-bold tracking-[-0.07em] text-lime uppercase">
              {profile.name}
            </span>
          </h2>
          <span aria-hidden="true" className="mt-3 block h-1 bg-steel" />
          <p className="mt-4 font-plex text-body leading-[1.25] uppercase">{about.tagline}</p>
          {profile.brand.signature && (
            // A small vector from the CMS: Next's optimiser adds nothing for SVG, so a plain img is used.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profile.brand.signature.src} alt={profile.brand.signature.alt || `${profile.name} signature`} width={150} height={39} loading="lazy" decoding="async" className="mt-8 h-auto w-[150px]" />
          )}
          <p className="mt-3 text-small font-semibold text-ash">
            {profile.role} — {profile.location}
          </p>
        </div>
        <MediaImage asset={profile.portraits.about} sizes="(min-width: 810px) 30vw, 100vw" tone="mono-dark" frameClassName="aspect-[420/460] w-full" className="object-[50%_25%]" />
        <RevealWords text={about.statement} className="text-heading-3 font-bold uppercase" floor={0.2} start={0.9} end={0.55} />
      </div>

      <div className="mt-20 grid gap-12 m:grid-cols-[1fr_minmax(0,30%)_1fr] m:gap-[4%]">
        <figure>
          <blockquote className="text-heading-3 font-semibold tracking-[-0.05em] text-mist">{about.maxim.text}</blockquote>
          <figcaption className="mt-3 text-small text-ash italic">{about.maxim.attribution}</figcaption>
        </figure>
        <div>
          <p className="text-heading-3 font-bold uppercase">
            {about.practice.lead} <span className="text-mist">{about.practice.dim}</span>
          </p>
          <p className="mt-6 font-plex text-label leading-[1.3] uppercase">{about.practice.note}</p>
          <span aria-hidden="true" className="mt-8 block h-1 bg-steel" />
          <p className="mt-6 text-label font-semibold uppercase">{text.socials}</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
            {profile.socials.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  className="block transition-colors hover:text-lime"
                  {...(social.network === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                >
                  <SocialIcon network={social.network} />
                  <span className="sr-only">{social.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col items-start">
          <div className="flex gap-4">
            <span aria-hidden="true" className="w-1.5 bg-graphite" />
            <div>
              <p className="text-label font-semibold text-ash uppercase">{text.services}</p>
              <ul className="mt-2 text-[1.25rem] leading-[1.05] font-bold tracking-[-0.05em] uppercase">
                {about.services.map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
            </div>
          </div>
          <HighlightLink href="/work" label={text.workLink} className="mt-10" />
        </div>
      </div>
    </section>
  );
}
