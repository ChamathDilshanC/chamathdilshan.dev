/**
 * @file archive-header.tsx
 * @description Home §7: the giant lime wordmark whose letters rise into
 * place as the block scrolls in, a two-line statement and the "storage" rule.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import type { HomeContent } from "@/content/contracts";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { FolderIcon } from "@/components/ui/icons";
import { toGraphemes } from "@/lib/text";
import { vars } from "@/lib/style";

export function ArchiveHeader({ archive }: { archive: HomeContent["archive"] }) {
  const letters = toGraphemes(archive.word);
  return (
    <section aria-labelledby="archive-title" className="bg-ink px-6 pt-28 pb-16 text-fog m:pt-[7.5rem]">
      <ScrollProgress
        className="overflow-clip pb-[1%] font-bold text-lime"
        start={1}
        end={0.75}
        style={vars({ "--n": letters.length, "--lead": 3 })}
      >
        <span aria-hidden="true" className="block leading-[0.8] tracking-[-0.08em] whitespace-nowrap" style={{ fontSize: `calc((100vw - 48px) / ${ARCHIVE_WORD_EM})` }}>
          {letters.map((letter, index) => (
            <span key={index} className="rise-unit inline-block" style={vars({ "--i": index })}>
              {letter}
            </span>
          ))}
        </span>
      </ScrollProgress>
      <h2 id="archive-title" className="mt-10 text-display-l font-bold uppercase">
        <span className="sr-only">{archive.word}: </span>
        {archive.statement[0]}
        <br />
        {archive.statement[1]}
      </h2>
      <p className="mt-8 flex items-center gap-2 font-plex text-[0.6875rem] uppercase">
        <FolderIcon className="shrink-0 text-lime" />
        <span className="shrink-0">{archive.storageLabel}</span>
        <span aria-hidden="true" className="h-1.5 flex-1 bg-graphite" />
        <span className="shrink-0">{archive.storageAside}</span>
      </p>
    </section>
  );
}

/** Em width of "CHAMATH" in Inter 700 at -0.08em tracking. */
const ARCHIVE_WORD_EM = 4.7;
