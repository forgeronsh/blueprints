/**
 * `renderBlueprint`: a `.bp` text in, an SVG out. The path a tool takes when a person or a model
 * writes a scene: the text is read and validated (errors name the faulty value by JSON Pointer),
 * one scene is drawn at a time `t` with its vars, filtered like the site's pictures and returned
 * as a static SVG. No DOM, no `node:*`: it runs in a Worker once the engine is started
 * (`await initBlueprint(module)` there; Node and Bun start it by themselves).
 */
import { type Filter, dither, pixelate, plan } from "./core/filters";
import { toSvg } from "./core/svg";
import { createScene } from "./engine/scene";
import { type Library, readBlueprint } from "./format/index";

export interface RenderBlueprintOptions {
  /** The scene to draw; the first of the file by default. */
  scene?: string;
  /** The time in seconds the timelines are evaluated at. Default 0. */
  t?: number;
  /** Values of the scene's number and flag vars, by name. */
  vars?: Record<string, number>;
  /** CSS size of the picture. Default 480 by 320. */
  width?: number;
  height?: number;
  /** Raster pixel in CSS pixels. Default 2. */
  pixel?: number;
  /** The filters; pixelate and a 4 by 4 Bayer dither by default. */
  filters?: Filter[];
  /** Text read by assistive technology. */
  title?: string;
  /** The file's location in error messages. Default "scene.bp". */
  location?: string;
}

export interface RenderedBlueprint {
  svg: string;
  /** The scene drawn. */
  scene: string;
  /** Every scene of the file. */
  scenes: string[];
  /** Raster pixels drawn (not background): 0 means the scene is empty at that time. */
  drawn: number;
}

export async function renderBlueprint(
  text: string,
  options: RenderBlueprintOptions = {},
): Promise<RenderedBlueprint> {
  const lib: Library = await readBlueprint(text, { location: options.location ?? "scene.bp" });
  const scenes = [...lib.scenes.keys()];
  const name = options.scene ?? scenes[0];
  if (!name || !lib.scenes.has(name))
    throw new Error(
      name
        ? `no scene "${name}" in the file (it has: ${scenes.join(", ")})`
        : "the file has no scene",
    );
  const { width = 480, height = 320, pixel = 2 } = options;
  const p = plan(options.filters ?? [pixelate(pixel), dither({ matrix: 4 })]);
  const s = lib.scenes.get(name);
  const handle = createScene(lib, name, {
    fill: s?.camera.fit.fill ?? 0.8,
    unit: s?.camera.fit.unit ?? "any",
    labels: true,
  });
  try {
    handle.resize(Math.floor(width / pixel), Math.floor(height / pixel));
    handle.shading(p.dither, p.glow);
    for (const [key, value] of Object.entries(options.vars ?? {})) handle.set(key, value);
    handle.frame(options.t ?? 0, 0);
    const frame = handle.snapshot();
    let drawn = 0;
    for (const c of frame.color) if (c !== 0) drawn++;
    const svg = toSvg(
      { frame, view: handle.view, plan: p },
      { title: options.title ?? s?.title ?? name },
    );
    return { svg, scene: name, scenes, drawn };
  } finally {
    handle.dispose();
  }
}
