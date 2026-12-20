import { describe, expect, it } from "vitest";
import { renderBlueprint } from "./render-file";

const FILE = JSON.stringify({
  $schema: "https://blueprint.forgeron.sh/schema/v1.json",
  version: 1,
  id: "test/render-file",
  parts: { plate: { prims: [{ kind: "box", at: [0, 0, 0], size: [6, 6, 1.5], plate: true }] } },
  scenes: {
    one: {
      title: "A plate",
      depth: "painter",
      camera: { view: 0, fit: { fill: 0.8, unit: "any" } },
      root: { instances: [{ id: "p", use: "plate" }] },
    },
  },
});

describe("renderBlueprint", () => {
  it("draws a scene of a file as an SVG", async () => {
    const out = await renderBlueprint(FILE);
    expect(out.scene).toBe("one");
    expect(out.scenes).toEqual(["one"]);
    expect(out.drawn).toBeGreaterThan(0);
    expect(out.svg.startsWith("<svg")).toBe(true);
    expect(out.svg).toContain("A plate");
  });

  it("names the faulty value of an invalid file", async () => {
    const bad = JSON.stringify({ ...JSON.parse(FILE), version: 2 });
    await expect(renderBlueprint(bad, { location: "mine.bp" })).rejects.toThrow(/mine\.bp/);
  });

  it("names the scenes of the file when the one asked for does not exist", async () => {
    await expect(renderBlueprint(FILE, { scene: "two" })).rejects.toThrow(/one/);
  });
});
