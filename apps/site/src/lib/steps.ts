import type { BlueprintFile, Part, Scene, Turn } from "@forgeronsh/blueprints/format";
import { EXAMPLE } from "./example";

/** One step of "How a scene is built": what it says, and the part of the file that is new. */
export interface Step {
  title: string;
  body: string;
  /** The new part of the file, for the view chosen. */
  fragment: (view: number) => object;
}

const server = EXAMPLE.parts?.server as Part;
const rack = EXAMPLE.assemblies?.rack;
const rackScene = EXAMPLE.scenes?.rack as Scene;
const three = { rack: { instances: (rack?.instances ?? []).slice(0, 3) } };

export const STEPS: readonly Step[] = [
  {
    title: "Part",
    body: "A part is a few prims in its own frame: here a box with vents and a dot. The dot's ink reads the flag `light`, so the part can change without being drawn again.",
    fragment: () => server,
  },
  {
    title: "Assembly",
    body: "An assembly places instances of parts: three servers stacked, the middle one with its light on. Parts and assemblies nest, turn by quarter turns and snap by sockets.",
    fragment: () => three,
  },
  {
    title: "Scene",
    body: "A scene is an assembly with a camera: one isometric projection, four views. Turn the view below; the gear of the rack joins in.",
    fragment: (view) => ({ camera: { view, fit: { fill: 0.8, unit: "any" } }, depth: "painter" }),
  },
  {
    title: "Motion",
    body: "Timelines move params: the gear spins, a light blinks. State machines answer events from the page; vars come in from the page too.",
    fragment: () => ({ timelines: rackScene.timelines }),
  },
];

/** The whole file of a step (0 to 3) seen from a view (0 to 3): what the canvas plays. */
export function stepFile(step: number, view: number): BlueprintFile {
  const scene = (use: string, extra: Partial<Scene> = {}): Record<string, Scene> => ({
    s: {
      title: "step",
      depth: "painter",
      camera: { view: view as Turn, fit: { fill: 0.7, unit: "any" } },
      root: { instances: [{ id: "x", use }] },
      ...extra,
    },
  });
  const base = { $schema: EXAMPLE.$schema, version: 1 as const, id: "examples/steps" };
  if (step === 0) return { ...base, parts: { server }, scenes: scene("server") };
  if (step === 1) return { ...base, parts: { server }, assemblies: three, scenes: scene("rack") };
  const all = { ...base, parts: EXAMPLE.parts, assemblies: EXAMPLE.assemblies };
  if (step === 2) return { ...all, scenes: scene("rack") };
  // The scene's instance is "x", not "rack": the tracks name it.
  const timelines = JSON.parse(
    JSON.stringify(rackScene.timelines ?? {}).replaceAll("rack/", "x/"),
  ) as Scene["timelines"];
  return { ...all, scenes: scene("rack", { timelines }) };
}
