import { readBlueprint, schemaErrors } from "@forgeronsh/blueprints/format";
import { describe, expect, it } from "vitest";
import { drawStill } from "./draw";
import { EXAMPLE } from "./example";
import { STEPS, stepFile } from "./steps";

describe("the home page's example", () => {
  it("is a valid file", async () => {
    expect(schemaErrors(EXAMPLE)).toEqual([]);
    const lib = await readBlueprint(EXAMPLE);
    expect([...lib.scenes.keys()]).toEqual(["rack"]);
  });

  it("draws", async () => {
    const lib = await readBlueprint(EXAMPLE);
    const { svg, drawn } = drawStill(lib, "rack", "rack", { t: 0.6, vars: {} });
    expect(drawn).toBeGreaterThan(500);
    expect(svg).toContain("var(--accent");
  });
});

describe("how a scene is built", () => {
  it("has four steps, each a valid file that draws in every view", async () => {
    expect(STEPS).toHaveLength(4);
    for (let step = 0; step < STEPS.length; step++)
      for (const view of [0, 1, 2, 3]) {
        const file = stepFile(step, view);
        expect(schemaErrors(file)).toEqual([]);
        const lib = await readBlueprint(file);
        const { drawn } = drawStill(lib, "s", "step", { t: 0.6, vars: {} });
        expect(drawn).toBeGreaterThan(0);
      }
  });

  it("moves in the last step only", () => {
    expect(stepFile(2, 0).scenes?.s?.timelines).toBeUndefined();
    const tracks = stepFile(3, 0).scenes?.s?.timelines?.idle?.tracks ?? [];
    expect(tracks.length).toBeGreaterThan(0);
    expect(JSON.stringify(tracks)).not.toContain("rack/");
  });
});
