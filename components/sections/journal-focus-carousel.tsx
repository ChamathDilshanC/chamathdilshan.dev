"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { MediaAsset } from "@/components/ui/media-asset";
import {
  carouselCardPresentation,
  carouselOffset,
  shouldRenderCarouselCard,
  wrapCarouselIndex,
} from "@/lib/journal-carousel";
import type { HomeJournal, Post } from "@/lib/types/content";

type Props = {
  posts: Post[];
  cta: HomeJournal["cta"];
};

type FocusCardStyle = CSSProperties & {
  "--focus-offset": number;
  "--focus-step": string;
  "--focus-card-width": string;
  "--focus-scale": number;
  "--focus-blur": string;
  "--focus-opacity": number;
};

const SWIPE_THRESHOLD = 38;
const AUTO_ADVANCE_MS = 5_000;

function playTap(audioContextRef: { current: AudioContext | null }) {
  const AudioContextConstructor = window.AudioContext;
  if (!AudioContextConstructor) return;

  const context = audioContextRef.current ?? new AudioContextConstructor();
  audioContextRef.current = context;

  if (context.state === "suspended") void context.resume();

  const now = context.currentTime;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const filter = context.createBiquadFilter();

  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(480, now);
  oscillator.frequency.exponentialRampToValueAtTime(190, now + 0.045);
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1_100, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.055, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

  oscillator.connect(filter);
  filter.connect(gain);
  gain.connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.06);
}

/** A focus carousel inspired by the Journal reference interaction. */
export function JournalFocusCarousel({ posts, cta }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [autoPlayEnabled, setAutoPlayEnabled] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPointerDown, setIsPointerDown] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pointerStart = useRef<number | null>(null);
  const didSwipe = useRef(false);
  const audioContext = useRef<AudioContext | null>(null);
  const activePost = posts[activeIndex] ?? posts[0];
  const autoPlayRunning =
    autoPlayEnabled &&
    isInView &&
    isDocumentVisible &&
    !isHovered &&
    !isFocused &&
    !isPointerDown &&
    !prefersReducedMotion;

  const focus = useCallback(
    (nextIndex: number, withSound = true) => {
      if (posts.length < 2) return;
      const wrapped = wrapCarouselIndex(nextIndex, posts.length);
      if (wrapped === activeIndex) return;
      setActiveIndex(wrapped);
      if (withSound && soundEnabled) playTap(audioContext);
    },
    [activeIndex, posts.length, soundEnabled],
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    if (!("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.2 },
    );
    observer.observe(stage);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const syncVisibility = () => {
      setIsDocumentVisible(document.visibilityState === "visible");
    };

    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotionPreference = () => setPrefersReducedMotion(motionQuery.matches);

    syncMotionPreference();
    motionQuery.addEventListener("change", syncMotionPreference);
    return () => motionQuery.removeEventListener("change", syncMotionPreference);
  }, []);

  useEffect(() => {
    if (!autoPlayRunning || posts.length < 2) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((current) => wrapCarouselIndex(current + 1, posts.length));
    }, AUTO_ADVANCE_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, autoPlayRunning, posts.length]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStart.current = event.clientX;
    didSwipe.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    setIsPointerDown(false);
    if (start === null) return;
    const distance = event.clientX - start;
    if (Math.abs(distance) < SWIPE_THRESHOLD) return;
    didSwipe.current = true;
    focus(activeIndex + (distance < 0 ? 1 : -1));
  };

  if (!activePost) return null;

  return (
    <div
      ref={carouselRef}
      className="flex w-full max-w-360 flex-col items-center gap-6 m:gap-7.5"
      role="region"
      aria-roledescription="carousel"
      aria-label="Latest journal articles"
      onMouseEnter={() => {
        setIsHovered(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
      }}
      onFocusCapture={() => {
        setIsFocused(true);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          focus(activeIndex - 1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          focus(activeIndex + 1);
        }
      }}
    >
      <div
        ref={stageRef}
        className="relative h-[clamp(20rem,31vw,31rem)] w-full overflow-hidden touch-pan-y select-none"
        onPointerDown={(event) => {
          setIsPointerDown(true);
          onPointerDown(event);
        }}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          pointerStart.current = null;
          setIsPointerDown(false);
        }}
      >
        <div className="absolute top-0 right-1 z-20 flex items-center gap-2 m:right-4">
          <button
            type="button"
            className="flex size-9 items-center justify-center rounded-full border border-black-a16 bg-white-token text-black-token transition-colors hover:bg-neutral-50 focus-visible:outline-black"
            aria-label={autoPlayEnabled ? "Pause automatic article rotation" : "Resume automatic article rotation"}
            aria-pressed={!autoPlayEnabled}
            onClick={() => setAutoPlayEnabled((enabled) => !enabled)}
          >
            {autoPlayEnabled ? <Pause aria-hidden="true" size={15} /> : <Play aria-hidden="true" size={15} />}
          </button>
          <button
            type="button"
            className="flex size-9 items-center justify-center rounded-full border border-black-a16 bg-white-token text-black-token transition-colors hover:bg-neutral-50 focus-visible:outline-black"
            aria-label={soundEnabled ? "Mute carousel sounds" : "Enable carousel sounds"}
            aria-pressed={soundEnabled}
            onClick={() => setSoundEnabled((enabled) => !enabled)}
          >
            {soundEnabled ? <Volume2 aria-hidden="true" size={15} /> : <VolumeX aria-hidden="true" size={15} />}
          </button>
        </div>

        {posts.map((post, index) => {
          const offset = carouselOffset(index, activeIndex, posts.length);
          const distance = Math.abs(offset);
          const active = distance === 0;
          const presentation = carouselCardPresentation(distance);
          if (!shouldRenderCarouselCard(distance, posts.length)) return null;

          const style: FocusCardStyle = {
            "--focus-offset": offset,
            "--focus-step": "clamp(8rem, 14.4vw, 15.5rem)",
            "--focus-card-width": "clamp(5.25rem, 9.2vw, 10.25rem)",
            "--focus-scale": presentation.scale,
            "--focus-blur": presentation.blur,
            "--focus-opacity": presentation.opacity,
            zIndex: 100 - distance,
          };

          return (
            <button
              key={post.slug}
              type="button"
              style={style}
              className="group absolute top-1/2 left-1/2 aspect-[3/4] w-[var(--focus-card-width)] -translate-y-1/2 translate-x-[calc(-50%+var(--focus-offset)*var(--focus-step))] scale-[var(--focus-scale)] cursor-pointer overflow-hidden rounded-[3px] bg-black-token opacity-[var(--focus-opacity)] shadow-[0_12px_36px_rgba(0,0,0,0.08)] transition-[transform,filter,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [filter:grayscale(1)_blur(var(--focus-blur))] focus-visible:outline-black data-[active=true]:[filter:none]"
              data-active={active}
              aria-label={active ? `${post.title}, selected article` : `Show ${post.title}`}
              aria-current={active ? "true" : undefined}
              tabIndex={active || distance === 1 ? 0 : -1}
              onClick={() => {
                if (didSwipe.current) {
                  didSwipe.current = false;
                  return;
                }
                if (active) {
                  router.push(`/blog/${post.slug}`);
                  return;
                }
                focus(index);
              }}
            >
              <MediaAsset
                item={post.cover}
                sizes="(min-width: 1200px) 336px, (min-width: 810px) 288px, 192px"
                preload={index === 0}
                className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
              />
            </button>
          );
        })}
      </div>

      <div className="flex flex-col items-center gap-3">
        <span className="text-[8px] leading-none text-black-token" aria-hidden="true">
          ▲
        </span>
        <ArrowLink href={cta.href} variant="dark">
          {cta.label}
        </ArrowLink>
      </div>

      <div className="grid w-full grid-cols-1 gap-2 m:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] m:items-baseline m:gap-8">
        <Link
          href={`/blog/${activePost.slug}`}
          className="min-w-0 truncate text-left font-geist text-[11px] font-medium text-black-token underline-offset-4 hover:underline focus-visible:outline-black m:text-xs"
        >
          {activePost.title}
        </Link>
        <span className="min-w-0 truncate text-left font-geist text-[11px] font-medium text-black-a60 m:text-right m:text-xs">
          {activePost.category}
        </span>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Article {activeIndex + 1} of {posts.length}: {activePost.title}
      </p>
    </div>
  );
}
