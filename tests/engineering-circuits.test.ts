import { describe, expect, it } from "vitest";
import {
  ENGINEERING_CIRCUITS,
  shouldAnimateCircuit,
} from "@/lib/engineering-circuits";

describe("engineering circuit presets", () => {
  it("defines a distinct, readable architecture for each service row", () => {
    expect(Object.keys(ENGINEERING_CIRCUITS)).toEqual([
      "frontend",
      "backend",
      "cloud",
    ]);

    for (const circuit of Object.values(ENGINEERING_CIRCUITS)) {
      expect(circuit.nodes.length).toBeGreaterThanOrEqual(5);
      expect(circuit.connections.length).toBeGreaterThanOrEqual(4);
      expect(circuit.sequence.length).toBeGreaterThanOrEqual(4);
      expect(circuit.ariaLabel).toContain("architecture");

      const nodeIds = new Set(circuit.nodes.map((node) => node.id));
      for (const connection of circuit.connections) {
        expect(nodeIds.has(connection.from)).toBe(true);
        expect(nodeIds.has(connection.to)).toBe(true);
      }
      for (const step of circuit.sequence) {
        expect(step.duration).toBeGreaterThan(0);
        expect(step.nodes.every((node) => nodeIds.has(node))).toBe(true);
        expect(
          step.connections.every((index) => index < circuit.connections.length),
        ).toBe(true);
      }
    }
  });

  it("keeps architecture coordinates inside the responsive viewBox", () => {
    for (const circuit of Object.values(ENGINEERING_CIRCUITS)) {
      expect(
        circuit.nodes.every(
          ({ x, y }) => x >= 40 && x <= 560 && y >= 35 && y <= 265,
        ),
      ).toBe(true);
    }
  });

  it("only runs signal sequences when motion is allowed and the board is visible", () => {
    expect(
      shouldAnimateCircuit({
        reducedMotion: false,
        inViewport: true,
        pageVisible: true,
      }),
    ).toBe(true);
    expect(
      shouldAnimateCircuit({
        reducedMotion: true,
        inViewport: true,
        pageVisible: true,
      }),
    ).toBe(false);
    expect(
      shouldAnimateCircuit({
        reducedMotion: false,
        inViewport: false,
        pageVisible: true,
      }),
    ).toBe(false);
    expect(
      shouldAnimateCircuit({
        reducedMotion: false,
        inViewport: true,
        pageVisible: false,
      }),
    ).toBe(false);
  });
});
