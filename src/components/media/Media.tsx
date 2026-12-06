/**
 * @file Media.tsx
 * @description Image / video block with the signature interactions of the
 *              design: a colour "wipe" reveal when scrolled into view, a
 *              cursor-driven parallax (or zoom) on hover, a caption bubble
 *              that trails the cursor, and in-view video autoplay.
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-07
 */

"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type Transition } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { useMediaWidth } from "@/components/framer/BreakpointContext";
import { useInView } from "@/hooks/useInView";
import { MEDIA_WIDTH, optimizedImage } from "@/lib/media";

/** Image source descriptor. */
export interface MediaImage {
  /** Image URL; empty renders only the block's background colour. */
  src: string;
  alt?: string;
  /** "left" | "center" | "right" or a percentage such as "40%". */
  positionX?: string;
  positionY?: string;
}

/** Reveal ("wipe") configuration. */
export interface MediaReveal {
  enable: boolean;
  trigger: "inView" | "onLoad";
  start: "top" | "center" | "bottom";
  direction: "top" | "bottom" | "left" | "right" | "split-v" | "split-v-2";
  replay: boolean;
}

/** Typography for caption / subtitle text. */
export type MediaFont = CSSProperties;

/** Props for {@link Media}. */
export interface MediaProps {
  mediaType?: "image" | "video";
  image?: MediaImage;
  imageFilters?: { brightness: number; grayscale: number };
  videoSourceType?: "upload" | "url";
  videoFile?: string;
  videoUrl?: string;
  videoPoster?: MediaImage;
  startTime?: number;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
  playInCanvas?: boolean;
  objectFit?: "cover" | "contain" | "fill" | "fit-height";
  radius?: number;
  backgroundColor?: string;
  reveal?: MediaReveal;
  transition?: Transition;
  disableHover?: boolean;
  hoverSettings?: { effect: "zoom" | "parallax" | "none"; cursorDelay: boolean };
  overlay?: { color: string; blur: number; blendMode: CSSProperties["mixBlendMode"] };
  textColor?: string;
  caption?: string;
  captionMaxWidth?: number;
  captionFont?: MediaFont;
  subtitle?: string;
  subtitleMaxWidth?: number;
  subtitleFont?: MediaFont;
  variantId?: string;
  /**
   * Show one half of a picture shared by two stacked frames of equal height:
   * the image is laid out twice the frame's height and anchored to its top
   * or bottom, so a "top" and a "bottom" frame together show it whole.
   */
  slice?: "top" | "bottom";
}

/** Spring used when the caption trails the cursor. */
const CURSOR_SPRING = { damping: 30, stiffness: 300, mass: 0.5 };
/** Spring used for the hover parallax offset. */
const PARALLAX_SPRING = { damping: 25, stiffness: 150, mass: 0.5 };

/**
 * Renders an image or video with reveal, hover and caption behaviours.
 *
 * Behaviour:
 * - Reveal: an overlay in `backgroundColor` scales away when the block
 *   enters the viewport (`start` sets how much must be visible).
 * - Hover: `zoom` scales the media; `parallax` shifts it ±4% following the
 *   pointer (smoothed by a spring).
 * - Caption: when `caption`/`subtitle` exist a bubble follows the pointer.
 * - Slice: `slice` shows the top or bottom half of the image, for one
 *   picture split across two stacked frames (images only).
 * - Video: plays while ≥10% visible, pauses otherwise. Nothing is
 *   downloaded until the video comes within one screen of the viewport;
 *   it then buffers, so it is ready to play the moment it scrolls in.
 *
 * State: hover flag for the caption and a one-shot "revealed" flag.
 * Side effects: IntersectionObservers and video play/pause.
 *
 * @param {MediaProps} props - Media configuration.
 * @returns {React.JSX.Element} The media block.
 * @example
 * <Media image={{ src: "https://res.cloudinary.com/<cloud>/image/upload/photo.jpg", alt: "" }} reveal={{ enable: true, trigger: "inView", start: "top", direction: "top", replay: false }} />
 */
export function Media({
  mediaType = "image",
  imageFilters = { brightness: 100, grayscale: 0 },
  image = { src: "" },
  videoSourceType = "upload",
  videoFile,
  videoUrl,
  startTime = 0,
  videoPoster,
  autoPlay = true,
  loop = true,
  muted = true,
  controls = false,
  objectFit = "cover",
  radius = 12,
  backgroundColor = "#f0f0f0",
  reveal = { enable: true, trigger: "inView", direction: "top", start: "top", replay: false },
  transition = { type: "spring", damping: 30, stiffness: 200 },
  disableHover = false,
  hoverSettings = { effect: "zoom", cursorDelay: true },
  overlay = { color: "rgba(0,0,0,0.5)", blur: 0, blendMode: "normal" },
  textColor = "#ffffff",
  caption = "",
  captionMaxWidth = 250,
  captionFont = { fontSize: 24, fontWeight: 700 },
  subtitle = "",
  subtitleMaxWidth = 250,
  subtitleFont = { fontSize: 16, fontWeight: 400 },
  variantId = "default",
  slice,
}: MediaProps): React.JSX.Element {
  const reduced = useReducedMotion() ?? false;
  const isVideo = mediaType === "video";
  // Cloudinary images are fetched at the size this breakpoint layout needs, in
  // the browser's best format, instead of the full-size original. Background
  // images in hidden layouts are never fetched, so they can vary by layout;
  // posters are fetched even when hidden, so they keep one URL (one download)
  // across the three layouts. Videos play the uploaded file: re-encoding the
  // already-compressed uploads made them larger, and slower on first request.
  const width = useMediaWidth();
  const src = optimizedImage(image.src ?? "", width);
  const poster = videoPoster?.src ? optimizedImage(videoPoster.src, MEDIA_WIDTH.desktop) : undefined;
  const videoSrc = videoSourceType === "upload" ? videoFile : videoUrl;
  const { effect, cursorDelay } = hoverSettings;
  const hoverEnabled = !disableHover && effect !== "none" && !isVideo;
  const isParallax = effect === "parallax";
  const parallaxScale = objectFit === "fit-height" ? 1.2 : 1.12;
  const revealEnabled = reveal.enable && !reduced;
  const isSplit = revealEnabled && (reveal.direction === "split-v" || reveal.direction === "split-v-2");
  const isSplit2 = reveal.direction === "split-v-2";
  const bgSize = objectFit === "fit-height" ? "auto 100%" : objectFit === "fill" ? "100% 100%" : objectFit;
  // Keywords from the original, or a percentage focal point set in the CMS.
  const isPos = (v: string | undefined, keys: string[]) => v !== undefined && (keys.includes(v) || /^\d+(\.\d+)?%$/.test(v));
  const posX = isPos(image.positionX, ["left", "right"]) ? image.positionX : "center";
  const posY = isPos(image.positionY, ["top", "bottom"]) ? image.positionY : "center";
  const position = `${posX} ${posY}`;
  // An identity filter still sends every frame through a filter pass (and
  // keeps a video off the compositor's fast path), so only real filters are set.
  const filter =
    imageFilters.brightness === 100 && imageFilters.grayscale === 0
      ? undefined
      : `brightness(${imageFilters.brightness}%) grayscale(${imageFilters.grayscale}%)`;

  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const inViewForVideo = useInView(rootRef, { amount: 0.1 });
  // One screen ahead in either direction: start buffering before the video
  // is seen, instead of when it already is (a stall while scrolling).
  const nearView = useInView(rootRef, { margin: "100% 0px", once: true });
  const revealInView = useInView(revealRef, {
    once: !reveal.replay,
    amount: reveal.start === "top" ? 0.1 : reveal.start === "center" ? 0.5 : 0.8,
  });
  // `useInView` latches when `once` is set (no replay) and follows visibility
  // otherwise, which is exactly the original "revealed" state machine.
  const revealed = revealInView;
  const playReveal = revealEnabled && (reveal.trigger === "onLoad" || (reveal.trigger === "inView" && revealed));

  // Pointer tracking (caption + parallax)
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, PARALLAX_SPRING);
  const sy = useSpring(py, PARALLAX_SPRING);
  const tx = useTransform(sx, [-0.5, 0.5], ["4%", "-4%"]);
  const ty = useTransform(sy, [-0.5, 0.5], ["4%", "-4%"]);
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const cxs = useSpring(cx, CURSOR_SPRING);
  const cys = useSpring(cy, CURSOR_SPRING);
  const [hovered, setHovered] = useState(false);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = rootRef.current?.getBoundingClientRect();
    if (!r) return;
    cx.set(e.clientX - r.left);
    cy.set(e.clientY - r.top);
    if (isParallax && !isVideo && !reduced) {
      px.set((e.clientX - r.left) / r.width - 0.5);
      py.set((e.clientY - r.top) / r.height - 0.5);
    }
  };
  const onEnter = () => {
    if (!disableHover && effect !== "none" && (caption || subtitle)) setHovered(true);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
    setHovered(false);
  };

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !isVideo || !nearView || v.preload !== "none") return;
    v.preload = "auto";
    // Browsers that suspended the fetch for preload="none" pick the new value
    // up on load(); it has not played yet, so nothing visible is reset.
    if (v.readyState === HTMLMediaElement.HAVE_NOTHING && v.paused) v.load();
  }, [nearView, isVideo]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !isVideo) return;
    let retry: (() => void) | null = null;
    let active = true;
    const stopRetrying = () => {
      if (!retry) return;
      window.removeEventListener("touchend", retry);
      window.removeEventListener("click", retry);
      retry = null;
    };
    if (inViewForVideo && autoPlay) {
      // iOS only plays an inline video without a tap when it is muted and
      // inline at the moment play() is called, so set both as properties.
      v.muted = muted;
      v.defaultMuted = muted;
      v.playsInline = true;
      v.play().catch((error: unknown) => {
        if (!active || !(error instanceof DOMException) || error.name !== "NotAllowedError") return;
        // Autoplay is blocked (iOS Low Power Mode, "Auto-Play Video
        // Previews" turned off): start on the visitor's next tap instead.
        retry = () => {
          v.play().then(stopRetrying, () => undefined);
        };
        window.addEventListener("touchend", retry, { passive: true });
        window.addEventListener("click", retry);
      });
    } else if (!inViewForVideo) v.pause();
    return () => {
      active = false;
      stopRetrying();
      if (!v.paused) v.pause();
    };
  }, [inViewForVideo, autoPlay, isVideo, muted]);

  const hoverVariants = { default: { scale: 1 }, hover: { scale: reduced ? 1 : effect === "zoom" ? 1.15 : 1.1 } };
  const rootStyle: CSSProperties = {
    width: "100%",
    height: "100%",
    minWidth: 5,
    minHeight: 5,
    backgroundColor,
    borderRadius: radius,
    overflow: "hidden",
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };
  const fill: CSSProperties = { width: "100%", height: "100%", position: "relative" };
  // A slice is the top or bottom half of a box twice the frame's height, so
  // cover and the focal point apply to the whole picture, not to each half.
  const sliceBox: CSSProperties = slice ? { position: "absolute", left: 0, height: "200%", [slice]: 0 } : {};
  // Images render as a lazy <img> (object-fit matches background-size for
  // cover, contain and fill), so the browser only downloads the ones near the
  // viewport: images further down the page, or inside hidden breakpoint
  // layouts, no longer compete with the first paint. "fit-height" has no
  // object-fit equivalent and keeps the background image.
  const asImg = objectFit !== "fit-height";
  const bgImage: CSSProperties = {
    width: "100%",
    height: "100%",
    ...sliceBox,
    backgroundImage: `url(${src})`,
    backgroundSize: bgSize,
    backgroundPosition: position,
    backgroundRepeat: "no-repeat",
    filter,
    WebkitFilter: filter,
  };
  const imgStyle: CSSProperties = {
    display: "block",
    width: "100%",
    height: "100%",
    maxWidth: "none",
    ...sliceBox,
    objectFit: objectFit === "fill" ? "fill" : objectFit === "contain" ? "contain" : "cover",
    objectPosition: position,
    filter,
    WebkitFilter: filter,
  };
  const videoStyle: CSSProperties = {
    width: objectFit === "fit-height" ? "auto" : "100%",
    height: "100%",
    objectFit: objectFit === "fit-height" ? "contain" : objectFit === "fill" ? "fill" : objectFit,
    objectPosition: position,
    display: "block",
    filter,
    WebkitFilter: filter,
    backfaceVisibility: "hidden",
    transform: "translateZ(0)",
  };
  const clip: CSSProperties = { width: "100%", height: "100%", borderRadius: radius, overflow: "hidden", position: "relative" };
  const vertical = reveal.direction === "top" || reveal.direction === "bottom";
  const coverStyle: CSSProperties = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor,
    willChange: "transform",
    transformOrigin:
      reveal.direction === "top" ? "top center" : reveal.direction === "bottom" ? "bottom center" : reveal.direction === "left" ? "left center" : "right center",
  };
  const coverFrom = vertical ? { scaleY: 1 } : { scaleX: 1 };
  const coverTo = playReveal ? (vertical ? { scaleY: 0 } : { scaleX: 0 }) : coverFrom;
  const interactive = hoverEnabled && !reduced;
  const motionStyle = interactive && isParallax ? { ...fill, x: tx, y: ty, scale: parallaxScale } : fill;

  const splitCovers = (
    <>
      <motion.div
        style={{ position: "absolute", top: 0, left: 0, width: "50%", height: "100%", backgroundColor, willChange: "transform", transformOrigin: isSplit2 ? "top center" : "bottom center" }}
        initial={{ scaleY: 1 }}
        animate={playReveal ? { scaleY: 0 } : { scaleY: 1 }}
        transition={transition}
        aria-hidden="true"
      />
      <motion.div
        style={{ position: "absolute", top: 0, right: 0, width: "calc(50% + 1px)", height: "100%", backgroundColor, willChange: "transform", transformOrigin: isSplit2 ? "bottom center" : "top center" }}
        initial={{ scaleY: 1 }}
        animate={playReveal ? { scaleY: 0 } : { scaleY: 1 }}
        transition={transition}
        aria-hidden="true"
      />
    </>
  );

  return (
    <motion.div ref={rootRef} style={rootStyle} onMouseMove={onMove} onMouseEnter={onEnter} onMouseLeave={onLeave}>
      {!isVideo && src && (
        <motion.div key={variantId} ref={revealRef} style={clip} role="presentation">
          <motion.div
            style={motionStyle}
            variants={interactive ? hoverVariants : undefined}
            whileHover={interactive ? "hover" : undefined}
            transition={{ duration: 0.6, ease: "easeOut" }}
            role="presentation"
          >
            {asImg ? (
              // eslint-disable-next-line @next/next/no-img-element -- Cloudinary sizes the file (optimizedImage); next/image would add a second resize step
              <img src={src} alt={image.alt ?? ""} loading="lazy" decoding="async" draggable={false} style={imgStyle} />
            ) : (
              <div style={bgImage} role="img" aria-label={image.alt || undefined} />
            )}
            {revealEnabled && !isSplit && <motion.div style={coverStyle} initial={coverFrom} animate={coverTo} transition={transition} aria-hidden="true" />}
            {isSplit && splitCovers}
          </motion.div>
        </motion.div>
      )}
      {isVideo && (
        <motion.div key={variantId} ref={revealRef} style={clip} role="presentation">
          <div style={fill} role="presentation">
            <video
              ref={videoRef}
              src={videoSrc}
              poster={poster}
              // No `autoPlay` attribute and `preload="none"`: playback (and
              // therefore the download) starts from the in-view effect above.
              // Videos inside hidden breakpoint layouts or far below the fold
              // then cost nothing, keeping the first load light.
              loop={loop}
              muted={muted}
              controls={controls}
              playsInline
              preload="none"
              style={videoStyle}
              onLoadedMetadata={(e) => {
                if (startTime > 0) e.currentTarget.currentTime = startTime;
              }}
              title={caption || "Video content"}
            />
            {revealEnabled && !isSplit && <motion.div style={coverStyle} initial={coverFrom} animate={coverTo} transition={transition} aria-hidden="true" />}
            {isSplit && splitCovers}
          </div>
        </motion.div>
      )}
      {!disableHover && effect !== "none" && (caption || subtitle) && (
        <motion.div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            pointerEvents: "none",
            zIndex: 10,
            opacity: hovered ? 1 : 0,
            willChange: hovered ? "transform, opacity" : "auto",
            transition: hovered ? "opacity 0.2s ease" : "opacity 0.4s ease",
            backgroundColor: overlay.color,
            backdropFilter: overlay.blur > 0 ? `blur(${overlay.blur}px)` : undefined,
            WebkitBackdropFilter: overlay.blur > 0 ? `blur(${overlay.blur}px)` : undefined,
            mixBlendMode: overlay.blendMode,
            padding: "8px 12px",
            borderRadius: 4,
            display: "flex",
            flexDirection: "column",
            gap: 8,
            x: cursorDelay ? cxs : cx,
            y: cursorDelay ? cys : cy,
          }}
          animate={{ scale: hovered ? 1 : 0 }}
          transition={{ scale: { duration: hovered ? 0.2 : 0.4, ease: "easeOut" } }}
          aria-hidden="true"
        >
          {caption && (
            <div style={{ maxWidth: `${captionMaxWidth}px`, width: "max-content", color: textColor, ...captionFont, overflow: "hidden", textOverflow: "ellipsis", overflowWrap: "break-word" }}>
              {caption}
            </div>
          )}
          {subtitle && (
            <div style={{ maxWidth: `${subtitleMaxWidth}px`, width: "max-content", color: textColor, ...subtitleFont, overflow: "hidden", textOverflow: "ellipsis", overflowWrap: "break-word" }}>
              {subtitle}
            </div>
          )}
        </motion.div>
      )}
      {(caption || subtitle) && (
        <div
          style={{
            position: "absolute",
            width: 1,
            height: 1,
            padding: 0,
            margin: -1,
            overflow: "hidden",
            clip: "rect(0, 0, 0, 0)",
            whiteSpace: "nowrap",
            border: 0,
          }}
        >
          {caption && `Caption: ${caption}`}
          {subtitle && `. ${subtitle}`}
        </div>
      )}
    </motion.div>
  );
}
