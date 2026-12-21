import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { compileBlueprint, readBlueprint } from "./format/index";

// The scenes of the site (blueprint.forgeron.sh), written by scripts/blueprint/labs-scenes.py.
const dir = new URL("../scenes/labs/", import.meta.url);
const files = readdirSync(dir)
  .filter((n) => n.endsWith(".bp"))
  .sort();

describe("the labs scenes", () => {
  it("has the whole set", () => {
    expect(files.length).toBeGreaterThanOrEqual(17);
  });

  it.each(files)("%s reads and compiles", async (name) => {
    const text = readFileSync(new URL(name, dir), "utf8");
    const compiled = await compileBlueprint(await readBlueprint(text, { location: name }));
    expect(Object.keys(compiled.scenes).length).toBeGreaterThan(0);
  });
});
