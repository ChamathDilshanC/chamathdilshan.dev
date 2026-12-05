/**
 * @file page.tsx
 * @description About page. The reference keeps "about" as a block on its
 * home page (#about-me, kept here too); this route expands it in the same
 * editorial language: giant heading and intro, portrait with principles,
 * process steps, experience with protected documents, skills and toolbox, the
 * assistant panel and a contact action.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import type { Metadata } from "next";
import { ExperienceList } from "@/components/about/experience-list";
import { RecordList } from "@/components/about/record-list";
import { VideoList } from "@/components/about/video-list";
import { ChatPanel } from "@/components/chat/chat-panel";
import { MediaImage } from "@/components/media/media-image";
import { InView } from "@/components/motion/in-view";
import { RevealWords } from "@/components/motion/reveal-text";
import { FitText } from "@/components/ui/fit-text";
import { HighlightLink } from "@/components/ui/highlight-link";
import { getRepository } from "@/content/repositories";
import { API_URL } from "@/lib/api";
import { absoluteUrl, JsonLd } from "@/lib/seo";
import { siteMetadata } from "@/lib/site-metadata";
import { vars } from "@/lib/style";

export async function generateMetadata(): Promise<Metadata> {
  const { about } = await getRepository().getSeoContent();
  return siteMetadata({ ...about, path: "/about" });
}

export default async function AboutPage() {
  const repository = getRepository();
  const [profile, about, home, experience, skills, chat, text] = await Promise.all([
    repository.getProfile(),
    repository.getAboutContent(),
    repository.getHomeContent(),
    repository.getExperience(),
    repository.getSkills(),
    repository.getChatContent(),
    repository.getInterfaceText(),
  ]);
  const words = text.about;
  const title = words.title.toUpperCase();
  const skillGroups = Object.entries(
    skills.reduce<Record<string, string[]>>((groups, skill) => {
      (groups[skill.category] ??= []).push(skill.name);
      return groups;
    }, {}),
  );

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: absoluteUrl("/about"),
          mainEntity: {
            "@type": "Person",
            name: profile.name,
            jobTitle: profile.role,
            homeLocation: profile.location,
            knowsAbout: skills.map((skill) => skill.name),
            sameAs: profile.socials.filter((social) => social.network !== "email").map((social) => social.href),
          },
        }}
      />

      <section aria-labelledby="about-heading" className="bg-ink px-6 pt-32 pb-20 text-fog m:pt-[8.5rem]">
        <h1 id="about-heading">
          <span className="sr-only">
            {words.title} {profile.name}
          </span>
          <FitText text={title} em={ABOUT_EM * (title.length / "ABOUT".length)} className="enter text-lime [--enter:from-bottom]" decorative />
        </h1>
        <p className="mt-6 flex items-center gap-2 font-plex text-label uppercase">
          <span className="shrink-0">{profile.name}</span>
          <span aria-hidden="true" className="h-1.5 flex-1 bg-graphite" />
          <span className="shrink-0">{profile.role}</span>
        </p>
        <RevealWords text={about.intro} className="mt-16 max-w-[72rem] text-display-m font-bold uppercase" floor={0.2} start={0.95} end={0.6} />
      </section>

      <section aria-labelledby="principles-heading" className="grid bg-fog text-ink m:grid-cols-[48.3%_1fr]">
        <div className="relative min-h-[80svh] m:sticky m:top-0 m:h-[100svh]">
          <MediaImage asset={profile.portraits.about} sizes="(min-width: 810px) 48vw, 100vw" frameClassName="absolute inset-0" className="object-[50%_20%]" />
          <p className="absolute bottom-10 left-6 text-display-l font-bold text-white uppercase">{home.about.greeting}</p>
        </div>
        <div className="px-6 pt-20 pb-24 m:pt-24">
          <h2 id="principles-heading" className="text-display-l font-bold uppercase">
            {words.principles} <span className="text-smoke">{words.principlesAccent}</span>
          </h2>
          <span aria-hidden="true" className="mt-4 block h-2 bg-graphite" />
          <InView as="ul" className="mt-12 space-y-12">
            {about.principles.map((principle, index) => (
              <li key={principle.label} className="inview-item" style={vars({ "--i": index })}>
                <p className="text-small font-semibold uppercase">{principle.label}</p>
                <span aria-hidden="true" className="mt-2 block h-1.5 bg-graphite" />
                <p className="mt-4 max-w-[34rem] text-lead font-semibold text-steel uppercase">{principle.text}</p>
              </li>
            ))}
          </InView>
          <figure className="mt-20">
            <blockquote className="text-heading-2 font-bold uppercase">{home.about.maxim.text}</blockquote>
            <figcaption className="mt-3 font-plex text-label uppercase">{home.about.maxim.attribution}</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="process-heading" className="bg-paper px-6 py-24 text-ink">
        <h2 id="process-heading" className="text-display-l font-bold uppercase">
          {words.process}
        </h2>
        <ol className="mt-12 border-t border-ink/15">
          {about.process.map((step) => (
            <li key={step.number} className="grid gap-8 border-b border-ink/15 py-12 m:grid-cols-[minmax(0,45%)_1fr]">
              <div>
                <p className="font-plex text-label text-steel uppercase">
                  {words.step} {step.number}
                </p>
                <h3 className="mt-3 text-heading-1 font-bold uppercase">{step.title}</h3>
              </div>
              <div className="border-l-8 border-graphite pl-6">
                <p className="text-lead font-semibold uppercase">{step.body}</p>
                <ul className="mt-6 font-plex text-label leading-[1.6] text-steel uppercase">
                  {step.included.map((item) => (
                    <li key={item}>+ {item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="experience-heading" className="bg-ink px-6 py-24 text-fog">
        <h2 id="experience-heading" className="text-display-l font-bold uppercase">
          {words.experience}
        </h2>
        <div className="mt-12">
          <ExperienceList entries={experience} apiUrl={API_URL} watermark={profile.name} text={words} />
        </div>
      </section>

      <RecordList id="education" title={words.education} entries={about.education} />
      <RecordList id="recognition" title={words.recognition} entries={about.recognition} />
      <VideoList title={words.videos} videos={about.videos} />

      {API_URL && chat.enabled && chat.showOnAbout ? (
        <section aria-labelledby="assistant-heading" className="grid gap-10 bg-ink px-6 py-24 text-fog l:grid-cols-[minmax(0,40%)_1fr]">
          <h2 id="assistant-heading" className="min-w-0 text-display-l font-bold uppercase">
            {chat.heading}
          </h2>
          <ChatPanel content={chat} text={text.assistant} endpoint={`${API_URL}/api/chat`} className="h-[32rem] max-h-[80svh] border border-white/20" />
        </section>
      ) : null}

      <section aria-labelledby="skills-heading" className="bg-lime px-6 py-24 text-ink">
        <h2 id="skills-heading" className="text-display-l font-bold uppercase">
          {words.skills}
        </h2>
        <div className="mt-12 grid gap-10 m:grid-cols-2 l:grid-cols-4">
          {skillGroups.map(([category, names]) => (
            <div key={category}>
              <h3 className="font-plex text-label uppercase">{category}</h3>
              <ul className="mt-3 border-t-8 border-ink pt-4 text-[1.5rem] leading-[1.05] font-bold tracking-[-0.05em] uppercase">
                {names.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="font-plex text-label uppercase">{words.toolbox}</h3>
            <ul className="mt-3 border-t-8 border-ink pt-4">
              {about.toolbox.map((tool) => (
                <li key={tool.name} className="flex items-baseline justify-between gap-4 text-[1.5rem] leading-[1.05] font-bold tracking-[-0.05em] uppercase">
                  {tool.name}
                  <span className="font-plex text-label font-normal tracking-[-0.04em]">{tool.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <HighlightLink href="/contact" label={words.contactLink} tone="ink" className="mt-20" />
      </section>
    </>
  );
}

/** Em width of "ABOUT" in Inter 700 at -0.08em tracking. */
const ABOUT_EM = 3.2;
