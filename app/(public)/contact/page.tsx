/**
 * @file page.tsx
 * @description Contact page: full-bleed painting, lime "Contact me" over a
 * large statement and socials on the left; name, intro and the contact form
 * (delivered by the backend) on the right.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { MediaImage } from "@/components/media/media-image";
import { SocialIcon } from "@/components/ui/icons";
import { getRepository } from "@/content/repositories";
import { API_URL } from "@/lib/api";
import { absoluteUrl, JsonLd } from "@/lib/seo";
import { siteMetadata } from "@/lib/site-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { contact } = await getRepository().getPageContent();
  return siteMetadata({ ...contact.meta, path: "/contact" });
}

export default async function ContactPage() {
  const repository = getRepository();
  const [profile, { contact }, text] = await Promise.all([repository.getProfile(), repository.getPageContent(), repository.getInterfaceText()]);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: absoluteUrl("/contact"),
          mainEntity: { "@type": "Person", name: profile.name, email: `mailto:${profile.email}` },
        }}
      />
      <section aria-labelledby="contact-title" className="relative min-h-[100svh] overflow-hidden bg-ink px-6 pt-28 pb-20 text-white m:pt-[11rem]">
        <MediaImage asset={profile.portraits.contact} sizes="100vw" tone="mono-dark" eager frameClassName="absolute inset-0" />
        <div aria-hidden="true" className="absolute inset-0 bg-ink/45" />
        <div className="relative grid gap-16 l:grid-cols-[minmax(0,50%)_1fr] l:gap-[11%]">
          <div>
            <h1 id="contact-title" className="text-[clamp(3rem,1.6rem+5vw,5.75rem)] leading-[0.9] font-bold tracking-[-0.07em] text-lime uppercase">
              {contact.heading}
            </h1>
            <p className="mt-4 text-[clamp(2rem,1.2rem+3.2vw,4rem)] leading-none font-bold tracking-[-0.055em] text-fog uppercase">
              {contact.statement}
            </p>
            <span aria-hidden="true" className="mt-6 block h-1 bg-white/40" />
            <p className="mt-8 text-small font-semibold uppercase">{contact.socialsLabel}</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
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
          <div className="l:pt-1">
            <p className="text-[1.75rem] leading-none font-semibold tracking-[-0.06em]">
              <span className="text-lime">{profile.name}</span> / {profile.monogram}
            </p>
            <p className="mt-2 text-small font-bold">
              {profile.role} — {profile.location}
            </p>
            <p className="mt-8 max-w-[30rem] text-[1.25rem] leading-[1.1] font-semibold tracking-[-0.04em]">
              {contact.intro}{" "}
              <a href={`mailto:${profile.email}`} className="text-lime underline-offset-2 hover:underline">
                {profile.email}
              </a>
              .
            </p>
            <ContactForm text={text.contact} endpoint={API_URL ? `${API_URL}/api/contact` : null} email={profile.email} categories={contact.categories} />
          </div>
        </div>
      </section>
    </>
  );
}
