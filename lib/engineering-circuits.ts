import type {
  CircuitConnection,
  CircuitNode,
  CircuitStep,
} from "@/components/ui/circuit-board";

export type EngineeringCircuitKey = "frontend" | "backend" | "cloud";
export type CircuitIcon =
  | "monitor"
  | "layers"
  | "layout"
  | "send"
  | "globe"
  | "request"
  | "server"
  | "database"
  | "cache"
  | "github"
  | "pipeline"
  | "container"
  | "cloud"
  | "activity";

export type EngineeringCircuit = {
  key: EngineeringCircuitKey;
  ariaLabel: string;
  accent: string;
  nodes: Array<CircuitNode & { iconName: CircuitIcon }>;
  connections: CircuitConnection[];
  sequence: CircuitStep[];
};

export function shouldAnimateCircuit({
  reducedMotion,
  inViewport,
  pageVisible,
}: {
  reducedMotion: boolean;
  inViewport: boolean;
  pageVisible: boolean;
}) {
  return !reducedMotion && inViewport && pageVisible;
}

/** Stable, viewBox-sized architecture data; CMS copy remains in home.services. */
export const ENGINEERING_CIRCUITS: Record<
  EngineeringCircuitKey,
  EngineeringCircuit
> = {
  frontend: {
    key: "frontend",
    ariaLabel:
      "Frontend architecture: browser to Next.js, React, UI components and API client",
    accent: "#b9d8ff",
    nodes: [
      {
        id: "browser",
        x: 68,
        y: 150,
        label: "Browser",
        iconName: "monitor",
        status: "active",
        size: "lg",
      },
      {
        id: "next",
        x: 230,
        y: 150,
        label: "Next.js",
        iconName: "layers",
        size: "lg",
      },
      {
        id: "react",
        x: 370,
        y: 62,
        label: "React",
        iconName: "layout",
        size: "md",
      },
      {
        id: "components",
        x: 524,
        y: 62,
        label: "UI Components",
        iconName: "layers",
        size: "md",
      },
      {
        id: "api",
        x: 370,
        y: 238,
        label: "API Client",
        iconName: "send",
        size: "md",
      },
    ],
    connections: [
      { from: "browser", to: "next", animated: true, pulseColor: "#e5f1ff" },
      { from: "next", to: "react", animated: true, pulseColor: "#c6e1ff" },
      {
        from: "react",
        to: "components",
        animated: true,
        pulseColor: "#c6e1ff",
      },
      {
        from: "next",
        to: "api",
        animated: true,
        bidirectional: true,
        pulseColor: "#c6e1ff",
      },
    ],
    sequence: [
      { nodes: ["browser", "next"], connections: [0], duration: 1700 },
      { nodes: ["next", "react"], connections: [1], duration: 1500 },
      { nodes: ["react", "components"], connections: [2], duration: 1600 },
      { nodes: ["next", "api"], connections: [3], duration: 1900 },
    ],
  },
  backend: {
    key: "backend",
    ariaLabel:
      "Backend architecture: request through API gateway and FastAPI to cache or PostgreSQL",
    accent: "#a7e4cf",
    nodes: [
      {
        id: "request",
        x: 74,
        y: 62,
        label: "Client Request",
        iconName: "request",
        size: "md",
      },
      {
        id: "gateway",
        x: 250,
        y: 62,
        label: "API Gateway",
        iconName: "server",
        size: "md",
      },
      {
        id: "fastapi",
        x: 420,
        y: 62,
        label: "FastAPI",
        iconName: "server",
        status: "active",
        size: "lg",
      },
      {
        id: "cache",
        x: 310,
        y: 238,
        label: "Redis Cache",
        iconName: "cache",
        size: "md",
      },
      {
        id: "postgres",
        x: 500,
        y: 238,
        label: "PostgreSQL",
        iconName: "database",
        size: "md",
      },
    ],
    connections: [
      { from: "request", to: "gateway", animated: true, pulseColor: "#e9fff7" },
      { from: "gateway", to: "fastapi", animated: true, pulseColor: "#d2f9e9" },
      {
        from: "fastapi",
        to: "cache",
        animated: true,
        bidirectional: true,
        pulseColor: "#a7e4cf",
      },
      {
        from: "fastapi",
        to: "postgres",
        animated: true,
        bidirectional: true,
        pulseColor: "#a7e4cf",
      },
    ],
    sequence: [
      { nodes: ["request", "gateway"], connections: [0], duration: 1500 },
      { nodes: ["gateway", "fastapi"], connections: [1], duration: 1500 },
      { nodes: ["fastapi", "cache"], connections: [2], duration: 1900 },
      { nodes: ["fastapi", "postgres"], connections: [3], duration: 2100 },
      {
        nodes: ["cache", "fastapi", "gateway", "request"],
        connections: [2, 0],
        duration: 1800,
      },
    ],
  },
  cloud: {
    key: "cloud",
    ariaLabel:
      "Cloud delivery architecture: GitHub through CI/CD and Docker to AWS with monitoring",
    accent: "#f0d19b",
    nodes: [
      {
        id: "github",
        x: 68,
        y: 150,
        label: "GitHub",
        iconName: "github",
        size: "lg",
      },
      {
        id: "pipeline",
        x: 220,
        y: 150,
        label: "CI/CD",
        iconName: "pipeline",
        size: "lg",
      },
      {
        id: "docker",
        x: 370,
        y: 150,
        label: "Docker",
        iconName: "container",
        size: "lg",
      },
      {
        id: "aws",
        x: 522,
        y: 150,
        label: "AWS Cloud",
        iconName: "cloud",
        size: "lg",
      },
      {
        id: "monitoring",
        x: 450,
        y: 258,
        label: "Monitoring",
        iconName: "activity",
        size: "sm",
      },
    ],
    connections: [
      { from: "github", to: "pipeline", animated: true, pulseColor: "#fff4d8" },
      { from: "pipeline", to: "docker", animated: true, pulseColor: "#f8dfae" },
      { from: "docker", to: "aws", animated: true, pulseColor: "#f8dfae" },
      {
        from: "aws",
        to: "monitoring",
        animated: true,
        bidirectional: true,
        pulseColor: "#f0d19b",
      },
      {
        from: "monitoring",
        to: "pipeline",
        animated: true,
        pulseColor: "#f0d19b",
      },
    ],
    sequence: [
      { nodes: ["github", "pipeline"], connections: [0], duration: 1600 },
      { nodes: ["pipeline", "docker"], connections: [1], duration: 1600 },
      { nodes: ["docker", "aws"], connections: [2], duration: 1800 },
      { nodes: ["aws", "monitoring"], connections: [3], duration: 1700 },
      {
        nodes: ["monitoring", "pipeline"],
        connections: [4],
        duration: 1900,
      },
    ],
  },
};
