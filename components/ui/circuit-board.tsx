"use client";

import * as React from "react";
import { motion } from "motion/react";
import { shouldAnimateCircuit } from "@/lib/engineering-circuits";
import { cn } from "@/lib/cn";

export type CircuitNode = {
  id: string;
  x: number;
  y: number;
  label?: string;
  icon?: React.ReactNode;
  status?: "active" | "inactive" | "processing" | "error";
  size?: "sm" | "md" | "lg";
};

export type CircuitConnection = {
  from: string;
  to: string;
  animated?: boolean;
  bidirectional?: boolean;
  color?: string;
  pulseColor?: string;
};

export type CircuitStep = {
  nodes: string[];
  connections: number[];
  duration: number;
};

export type CircuitBoardProps = React.HTMLAttributes<HTMLDivElement> & {
  nodes: readonly CircuitNode[];
  connections: readonly CircuitConnection[];
  sequence?: readonly CircuitStep[];
  ariaLabel?: string;
  width?: number;
  height?: number;
  gridSize?: number;
  showGrid?: boolean;
  gridColor?: string;
  traceColor?: string;
  pulseColor?: string;
  nodeColor?: string;
  pulseSpeed?: number;
  traceWidth?: number;
};

function nodeSize(size: CircuitNode["size"] = "md") {
  return size === "sm" ? 42 : size === "lg" ? 64 : 52;
}

function calculatePath(from: CircuitNode, to: CircuitNode) {
  const fromRadius = nodeSize(from.size) / 2 + 8;
  const toRadius = nodeSize(to.size) / 2 + 8;
  const dx = to.x - from.x;
  const dy = to.y - from.y;

  if (Math.abs(dx) >= Math.abs(dy)) {
    const direction = dx >= 0 ? 1 : -1;
    const midX = from.x + dx / 2;
    return `M ${from.x + direction * fromRadius} ${from.y} H ${midX} V ${to.y} H ${to.x - direction * toRadius}`;
  }

  const direction = dy >= 0 ? 1 : -1;
  const midY = from.y + dy / 2;
  return `M ${from.x} ${from.y + direction * fromRadius} V ${midY} H ${to.x} V ${to.y - direction * toRadius}`;
}

function useCircuitActivity(ref: React.RefObject<HTMLDivElement | null>) {
  const [reducedMotion, setReducedMotion] = React.useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [inView, setInView] = React.useState(false);
  const [pageVisible, setPageVisible] = React.useState(true);

  React.useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? false),
      { rootMargin: "120px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionPreferenceChange = () => setReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener("change", onMotionPreferenceChange);

    const onVisibilityChange = () =>
      setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      mediaQuery.removeEventListener("change", onMotionPreferenceChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return {
    reducedMotion,
    shouldAnimate: shouldAnimateCircuit({
      reducedMotion,
      inViewport: inView,
      pageVisible,
    }),
  };
}

/**
 * Responsive Componentry-inspired circuit board primitive.
 *
 * The viewBox keeps architecture coordinates stable while the board scales
 * with its column. Sequence steps are intentionally coarse-grained: one timer
 * advances the active stage instead of updating React on every animation frame.
 */
export function CircuitBoard({
  nodes,
  connections,
  sequence = [],
  ariaLabel = "Animated engineering architecture",
  width = 600,
  height = 300,
  gridSize = 24,
  showGrid = true,
  gridColor = "rgba(188, 203, 220, 0.12)",
  traceColor = "rgba(188, 203, 220, 0.3)",
  pulseColor = "rgba(235, 242, 250, 0.94)",
  nodeColor = "rgba(208, 220, 232, 0.7)",
  pulseSpeed = 2.4,
  traceWidth = 1.6,
  className,
  ...props
}: CircuitBoardProps) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const { reducedMotion, shouldAnimate } = useCircuitActivity(rootRef);
  const [stepIndex, setStepIndex] = React.useState(0);
  const id = React.useId().replace(/:/g, "");
  const nodeMap = React.useMemo(
    () => new Map(nodes.map((node) => [node.id, node])),
    [nodes],
  );

  React.useEffect(() => {
    if (!shouldAnimate || sequence.length < 2) return;

    const duration = Math.max(900, sequence[stepIndex]?.duration ?? 2200);
    const timer = window.setTimeout(() => {
      setStepIndex((index) => (index + 1) % sequence.length);
    }, duration);
    return () => window.clearTimeout(timer);
  }, [sequence, shouldAnimate, stepIndex]);

  const step = sequence[stepIndex];
  const activeNodes = new Set(shouldAnimate && step ? step.nodes : []);
  const activeConnections = new Set(
    shouldAnimate && step ? step.connections : [],
  );
  const glowId = `${id}-glow`;
  const gridId = `${id}-grid`;

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label={ariaLabel}
      className={cn("relative isolate w-full overflow-visible", className)}
      {...props}
    >
      <svg
        aria-hidden="true"
        className="block h-auto w-full overflow-visible"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {showGrid && (
            <pattern
              id={gridId}
              width={gridSize}
              height={gridSize}
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx={gridSize / 2}
                cy={gridSize / 2}
                r="0.7"
                fill={gridColor}
              />
            </pattern>
          )}
        </defs>

        {showGrid && (
          <rect
            width={width}
            height={height}
            fill={`url(#${gridId})`}
            opacity="0.65"
          />
        )}

        {connections.map((connection, index) => {
          const from = nodeMap.get(connection.from);
          const to = nodeMap.get(connection.to);
          if (!from || !to) return null;
          const path = calculatePath(from, to);
          const isActive = activeConnections.has(index);
          const connectionPulse = connection.pulseColor ?? pulseColor;

          return (
            <g key={`${connection.from}-${connection.to}-${index}`}>
              <motion.path
                d={path}
                fill="none"
                stroke={connection.color ?? traceColor}
                strokeWidth={traceWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                initial={
                  reducedMotion ? false : { pathLength: 0, opacity: 0.2 }
                }
                animate={{ pathLength: 1, opacity: isActive ? 0.92 : 0.72 }}
                transition={{ duration: 0.8, delay: index * 0.08 }}
              />
              {shouldAnimate && connection.animated !== false && isActive && (
                <motion.path
                  d={path}
                  fill="none"
                  stroke={connectionPulse}
                  strokeWidth={traceWidth + 2.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray="0.08 0.92"
                  filter={`url(#${glowId})`}
                  initial={{ strokeDashoffset: 1 }}
                  animate={{ strokeDashoffset: -1 }}
                  transition={{
                    duration: pulseSpeed,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              )}
              {shouldAnimate && connection.bidirectional && isActive && (
                <motion.path
                  d={path}
                  fill="none"
                  stroke={connectionPulse}
                  strokeWidth={traceWidth + 1.8}
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="0.06 0.94"
                  filter={`url(#${glowId})`}
                  initial={{ strokeDashoffset: -1 }}
                  animate={{ strokeDashoffset: 1 }}
                  transition={{
                    duration: pulseSpeed,
                    repeat: Infinity,
                    ease: "linear",
                    delay: pulseSpeed / 2,
                  }}
                />
              )}
            </g>
          );
        })}

        {nodes.map((node, index) => {
          const size = nodeSize(node.size);
          const active = activeNodes.has(node.id);
          const color = node.status === "error" ? "#d9a39d" : nodeColor;
          const labelColor = active ? "#f3f6fa" : "#a4b0bd";
          const iconSize =
            node.size === "lg" ? 18 : node.size === "sm" ? 13 : 15;

          return (
            <g
              key={node.id}
              transform={`translate(${node.x - size / 2} ${node.y - size / 2})`}
            >
              <motion.rect
                width={size}
                height={size}
                rx="9"
                fill={
                  active
                    ? "rgba(226, 235, 245, 0.15)"
                    : "rgba(28, 31, 35, 0.94)"
                }
                stroke={active ? "#e5edf6" : color}
                strokeWidth={active ? 1.6 : 1.1}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.35 + index * 0.07, duration: 0.55 }}
                style={{ transformOrigin: `${size / 2}px ${size / 2}px` }}
              />
              {active && shouldAnimate && (
                <motion.rect
                  width={size - 4}
                  height={size - 4}
                  x="2"
                  y="2"
                  rx="7"
                  fill="none"
                  stroke="#e5edf6"
                  strokeWidth="1"
                  opacity="0.45"
                  animate={{ opacity: [0.2, 0.75, 0.2] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              )}
              {node.icon && (
                <foreignObject x={(size - 24) / 2} y="7" width="24" height="24">
                  <div
                    className="flex h-6 w-6 items-center justify-center"
                    style={{ color: labelColor, fontSize: iconSize }}
                  >
                    {node.icon}
                  </div>
                </foreignObject>
              )}
              <text
                x={size / 2}
                y={size + 18}
                textAnchor="middle"
                fill={labelColor}
                fontSize="11"
                fontWeight="500"
                letterSpacing="-0.1"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
