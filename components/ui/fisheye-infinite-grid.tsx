"use client";

import Image from "next/image";
import {
  type CSSProperties,
  type HTMLAttributes,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePlaceholder } from "@/components/ui/placeholders";
import { cn } from "@/lib/cn";
import { cloudinaryLoader, isCloudinary } from "@/lib/media";
import {
  focusedGridItem,
  gridItemIndex,
  isDragGesture,
  GRID_COLUMNS,
  GRID_ROWS,
  wrapOffset,
  type SelectedWorkItem,
} from "@/lib/selected-work-gallery";

export type FisheyeGridItem = Pick<
  SelectedWorkItem,
  "slug" | "title" | "category" | "year" | "image" | "alt"
>;

type GridProps = Omit<HTMLAttributes<HTMLDivElement>, "children" | "onDrag"> & {
  items: FisheyeGridItem[];
  activeIndex: number;
  onItemFocus: (index: number) => void;
  onItemActivate: (index: number) => void;
  tileWidth?: number;
  tileHeight?: number;
  gap?: number;
  lensStrength?: number;
  theme?: "dark" | "light" | "system";
  hoverNudge?: number;
  inertia?: number;
  wheelSensitivity?: number;
};

type GridMetrics = {
  width: number;
  height: number;
  tileWidth: number;
  tileHeight: number;
  gap: number;
};

type DragState = {
  pointerId: number;
  startX: number;
  startY: number;
  lastX: number;
  lastY: number;
  lastTime: number;
  distance: number;
  moved: boolean;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

function ProjectImage({ item, active }: { item: FisheyeGridItem; active: boolean }) {
  const [failed, setFailed] = useState(!item.image);
  const preview = usePlaceholder(item.image);

  if (failed) {
    return (
      <span className="flex h-full w-full items-end bg-[linear-gradient(135deg,#252525,#737373)] p-4 text-left text-white">
        <span className="type-caption uppercase tracking-[0.14em] opacity-70">
          Image unavailable
        </span>
      </span>
    );
  }

  return (
    <Image
      src={item.image}
      alt={item.alt}
      fill
      sizes="(min-width: 1200px) 18vw, (min-width: 640px) 27vw, 42vw"
      loader={isCloudinary(item.image) ? cloudinaryLoader : undefined}
      unoptimized={item.image.startsWith("https://") && !isCloudinary(item.image)}
      placeholder={preview ? "blur" : "empty"}
      blurDataURL={preview ?? undefined}
      preload={active}
      loading={active ? "eager" : "lazy"}
      fetchPriority={active ? "high" : "auto"}
      draggable={false}
      onError={() => setFailed(true)}
      className="object-cover object-center"
    />
  );
}
/**
 * Componentry-inspired bounded fisheye surface. The grid keeps a fixed 11x11
 * DOM footprint, while pointer position and momentum are painted directly to
 * the tiles so dragging does not cause a React render on every frame.
 */
export function FisheyeInfiniteGrid({
  items,
  activeIndex,
  onItemFocus,
  onItemActivate,
  tileWidth = 236,
  tileHeight = 294,
  gap = 24,
  lensStrength = 0.28,
  theme = "dark",
  hoverNudge = 0,
  inertia = 0.94,
  wheelSensitivity = 0.42,
  className,
  style,
  "aria-label": ariaLabel = "Infinite selected work gallery",
  ...rest
}: GridProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const positionRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const metricsRef = useRef<GridMetrics>({
    width: 1,
    height: 1,
    tileWidth,
    tileHeight,
    gap,
  });
  const dragRef = useRef<DragState | null>(null);
  const suppressClickRef = useRef(false);
  const animationRef = useRef<number | null>(null);
  const paintRef = useRef<(time: number) => void>(() => undefined);
  const visibleRef = useRef(true);
  const reducedMotionRef = useRef(false);
  const lastFocusedRef = useRef(activeIndex);
  const [isDragging, setIsDragging] = useState(false);

  const paint = useCallback((time: number) => {
    const root = rootRef.current;
    if (!root) return;
    const metrics = metricsRef.current;
    const drag = dragRef.current;
    const velocity = velocityRef.current;

    if (!drag && !reducedMotionRef.current) {
      positionRef.current.x += velocity.x;
      positionRef.current.y += velocity.y;
      const damping = clamp(inertia, 0, 0.99);
      velocity.x *= damping;
      velocity.y *= damping;
    } else if (!drag) {
      velocity.x = 0;
      velocity.y = 0;
    }

    const cellWidth = metrics.tileWidth + metrics.gap;
    const cellHeight = metrics.tileHeight + metrics.gap;
    positionRef.current.x = wrapOffset(
      positionRef.current.x,
      cellWidth * Math.max(items.length, 1),
    );
    positionRef.current.y = wrapOffset(
      positionRef.current.y,
      cellHeight * Math.max(items.length, 1),
    );
    const centreX = metrics.width / 2;
    const centreY = metrics.height / 2;
    const centreColumn = Math.floor(GRID_COLUMNS / 2);
    const centreRow = Math.floor(GRID_ROWS / 2);
    const maxScale = 1 + clamp(lensStrength, 0, 0.5);
    let hasVisibleMotion = false;

    tileRefs.current.forEach((tile, index) => {
      if (!tile) return;
      const row = Math.floor(index / GRID_COLUMNS);
      const column = index % GRID_COLUMNS;
      const x = centreX + (column - centreColumn) * cellWidth + positionRef.current.x;
      const y = centreY + (row - centreRow) * cellHeight + positionRef.current.y;
      const distance = Math.hypot(
        (x - centreX) / cellWidth,
        (y - centreY) / cellHeight,
      );
      const focus = clamp(1 - distance / 2.9, 0, 1);
      const scale = 0.84 + focus * (maxScale - 0.84);
      const opacity = 0.42 + focus * 0.58;
      const zIndex = Math.round(focus * 20);

      tile.style.transform = `translate3d(${x - metrics.tileWidth / 2}px, ${y - metrics.tileHeight / 2}px, 0) scale(${scale})`;
      tile.style.opacity = `${opacity}`;
      tile.style.zIndex = `${zIndex}`;
      tile.dataset.focused = focus > 0.92 ? "true" : "false";
      hasVisibleMotion ||= Math.abs(velocity.x) > 0.08 || Math.abs(velocity.y) > 0.08;
    });

    const nextIndex = focusedGridItem(
      positionRef.current.x,
      positionRef.current.y,
      cellWidth,
      cellHeight,
      GRID_ROWS,
      GRID_COLUMNS,
      items.length,
    );
    if (nextIndex !== lastFocusedRef.current) {
      lastFocusedRef.current = nextIndex;
      onItemFocus(nextIndex);
    }

    if (drag || hasVisibleMotion) {
      animationRef.current = requestAnimationFrame((time) => paintRef.current(time));
    } else {
      animationRef.current = null;
    }

    void time;
  }, [inertia, items.length, lensStrength, onItemFocus]);

  useEffect(() => {
    paintRef.current = paint;
  }, [paint]);

  const requestPaint = useCallback(() => {
    if (animationRef.current !== null || !visibleRef.current) return;
    animationRef.current = requestAnimationFrame(paint);
  }, [paint]);

  const focusTile = useCallback(
    (row: number, column: number, index: number) => {
      const metrics = metricsRef.current;
      const centreColumn = Math.floor(GRID_COLUMNS / 2);
      const centreRow = Math.floor(GRID_ROWS / 2);
      positionRef.current.x = -(column - centreColumn) * (metrics.tileWidth + metrics.gap);
      positionRef.current.y = -(row - centreRow) * (metrics.tileHeight + metrics.gap);
      velocityRef.current = { x: 0, y: 0 };
      lastFocusedRef.current = index;
      onItemFocus(index);
      requestPaint();
    },
    [onItemFocus, requestPaint],
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const syncMetrics = () => {
      const width = Math.max(1, root.clientWidth);
      const compact = width < 640;
      const nextTileWidth = clamp(
        Math.min(tileWidth, width * (compact ? 0.38 : 0.205)),
        compact ? 124 : 164,
        tileWidth,
      );
      const nextTileHeight = Math.min(
        tileHeight,
        nextTileWidth * (tileHeight / tileWidth),
      );
      metricsRef.current = {
        width,
        height: Math.max(1, root.clientHeight),
        tileWidth: nextTileWidth,
        tileHeight: nextTileHeight,
        gap: compact ? Math.min(gap, 14) : gap,
      };
      root.style.setProperty("--fisheye-tile-width", `${nextTileWidth}px`);
      root.style.setProperty("--fisheye-tile-height", `${nextTileHeight}px`);
      requestPaint();
    };

    const observer = new ResizeObserver(syncMetrics);
    observer.observe(root);
    syncMetrics();

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      reducedMotionRef.current = motionQuery.matches;
      if (motionQuery.matches) velocityRef.current = { x: 0, y: 0 };
      requestPaint();
    };
    syncMotion();
    motionQuery.addEventListener("change", syncMotion);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = Boolean(entry?.isIntersecting);
        if (visibleRef.current) requestPaint();
      },
      { threshold: 0.05 },
    );
    visibilityObserver.observe(root);

    return () => {
      observer.disconnect();
      visibilityObserver.disconnect();
      motionQuery.removeEventListener("change", syncMotion);
      if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    };
  }, [gap, requestPaint, tileHeight, tileWidth]);

  useEffect(() => {
    lastFocusedRef.current = activeIndex;
    requestPaint();
  }, [activeIndex, requestPaint]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !event.isPrimary) return;
    const now = performance.now();
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastY: event.clientY,
      lastTime: now,
      distance: 0,
      moved: false,
    };
    suppressClickRef.current = false;
    velocityRef.current = { x: 0, y: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    requestPaint();
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const deltaX = event.clientX - drag.lastX;
    const deltaY = event.clientY - drag.lastY;
    drag.distance = Math.hypot(
      event.clientX - drag.startX,
      event.clientY - drag.startY,
    );
    drag.moved ||= isDragGesture(drag.distance);
    suppressClickRef.current = drag.moved;
    const deltaTime = Math.max(8, performance.now() - drag.lastTime);
    positionRef.current.x += deltaX;
    positionRef.current.y += deltaY;
    velocityRef.current = {
      x: clamp(deltaX / deltaTime, -2.5, 2.5),
      y: clamp(deltaY / deltaTime, -2.5, 2.5),
    };
    drag.lastX = event.clientX;
    drag.lastY = event.clientY;
    drag.lastTime = performance.now();
    requestPaint();
  };

  const endPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    requestPaint();
  };

  const onWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    const wheelScale = 0.55 * clamp(wheelSensitivity / 0.42, 0, 2);
    positionRef.current.x -= clamp(event.deltaX, -120, 120) * wheelScale;
    positionRef.current.y -= clamp(event.deltaY, -120, 120) * wheelScale;
    velocityRef.current = {
      x: clamp(-event.deltaX * 0.025, -2.5, 2.5),
      y: clamp(-event.deltaY * 0.025, -2.5, 2.5),
    };
    requestPaint();
  };

  void hoverNudge;

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const directions: Record<string, [number, number]> = {
      ArrowLeft: [1, 0],
      ArrowRight: [-1, 0],
      ArrowUp: [0, 1],
      ArrowDown: [0, -1],
    };
    const direction = directions[event.key];
    if (direction) {
      event.preventDefault();
      const metrics = metricsRef.current;
      positionRef.current.x += direction[0] * (metrics.tileWidth + metrics.gap);
      positionRef.current.y += direction[1] * (metrics.tileHeight + metrics.gap);
      velocityRef.current = { x: 0, y: 0 };
      requestPaint();
    } else if (event.key === "Enter") {
      event.preventDefault();
      onItemActivate(activeIndex);
    }
  };

  return (
    <div
      {...rest}
      ref={rootRef}
      role="region"
      aria-label={ariaLabel}
      tabIndex={0}
      data-dragging={isDragging ? "true" : "false"}
      className={cn(
        "group/fisheye-grid relative isolate h-full min-h-128 w-full cursor-grab touch-none select-none overflow-hidden rounded-[6px] outline-none focus-visible:ring-2 focus-visible:ring-inset data-[dragging=true]:cursor-grabbing",
        theme === "light" ? "bg-[#ece9e1]" : "bg-[#101010]",
        className,
      )}
      style={{
        ...style,
        WebkitFontSmoothing: "antialiased",
      } as CSSProperties}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endPointer}
      onPointerCancel={endPointer}
      onWheel={onWheel}
      onKeyDown={onKeyDown}
    >
      <div className="pointer-events-none absolute inset-0 z-30 bg-[radial-gradient(circle_at_center,transparent_36%,rgba(0,0,0,0.35)_100%)]" />
      <div className="absolute inset-0">
        {Array.from({ length: GRID_ROWS * GRID_COLUMNS }, (_, cellIndex) => {
          const row = Math.floor(cellIndex / GRID_COLUMNS);
          const column = cellIndex % GRID_COLUMNS;
          const itemIndex = gridItemIndex(row, column, GRID_ROWS, GRID_COLUMNS, items.length);
          const item = items[itemIndex];
          if (!item) return null;
          const isActive = itemIndex === activeIndex;

          return (
            <button
              key={`${item.slug}-${cellIndex}`}
              ref={(node) => {
                tileRefs.current[cellIndex] = node;
              }}
              type="button"
              aria-hidden="true"
              tabIndex={-1}
              className="absolute left-0 top-0 overflow-hidden rounded-[4px] border border-white/15 bg-[#191919] text-left shadow-[0_22px_60px_rgba(0,0,0,0.28)] transition-[filter,border-color] duration-300 will-change-transform hover:border-white/60 focus-visible:z-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              style={{ width: "var(--fisheye-tile-width)", height: "var(--fisheye-tile-height)" }}
              data-active={isActive ? "true" : "false"}
              onClick={(event) => {
                event.stopPropagation();
                if (suppressClickRef.current) {
                  suppressClickRef.current = false;
                  return;
                }
                if (isActive) {
                  onItemActivate(itemIndex);
                } else {
                  focusTile(row, column, itemIndex);
                }
              }}
            >
              <span className="absolute inset-0 block">
                <ProjectImage item={item} active={isActive} />
              </span>
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <span className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 text-[9px] font-medium uppercase tracking-[0.13em] text-white/70">
                <span className="truncate">{item.category}</span>
                <span>{item.year}</span>
              </span>
            </button>
          );
        })}
      </div>
      <p className="sr-only">
        Drag in any direction, swipe, or use the arrow keys to explore. Select a
        project once to focus it and select it again to open the case study.
      </p>
    </div>
  );
}
