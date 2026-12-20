/**
 * Draws a scene of a library as a static SVG at build time (`toSvg`, colours as
 * `var(--token, fallback)`): the same Rust core the pages play. Node only: it starts the engine
 * from the module file.
 */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { dither, pixelate, plan, toSvg } from "@forgeronsh/blueprints";
import { createScene, initBlueprintSync } from "@forgeronsh/blueprints/engine";
import type { Library } from "@forgeronsh/blueprints/format";

/** CSS size of a still, and its raster pixel. */
const PREVIEW = { width: 360, height: 240, pixel: 2 } as const;

let started = false;

/** Starts the engine from `packages/blueprints/wasm/` (a bundled build cannot find it by itself). */
function startEngine(): void {
  if (started) return;
  const entry = createRequire(import.meta.url).resolve("@forgeronsh/blueprints");
  const root = dirname(dirname(entry));
  initBlueprintSync(readFileSync(join(root, "wasm", "fg_blueprint_bg.wasm")));
  started = true;
}

const FILTERS = [pixelate(PREVIEW.pixel), dither({ matrix: 4 })];

/** A picture of a page. */
export interface Still {
  svg: string;
  /** Raster pixels drawn (not background). */
  drawn: number;
}

/** Draws `scene` of `lib` at time `t` with these vars, as an SVG; empty when nothing is drawn. */
export function drawStill(
  lib: Library,
  scene: string,
  title: string,
  at: { t: number; vars: Record<string, number> },
): Still {
  startEngine();
  const p = plan(FILTERS);
  const s = lib.scenes.get(scene);
  const handle = createScene(lib, scene, {
    fill: s?.camera.fit.fill ?? 0.8,
    unit: s?.camera.fit.unit ?? "any",
    labels: true,
  });
  try {
    handle.resize(
      Math.floor(PREVIEW.width / PREVIEW.pixel),
      Math.floor(PREVIEW.height / PREVIEW.pixel),
    );
    handle.shading(p.dither, p.glow);
    for (const [name, value] of Object.entries(at.vars)) handle.set(name, value);
    handle.frame(at.t, 0);
    const frame = handle.snapshot();
    let drawn = 0;
    for (const c of frame.color) if (c !== 0) drawn++;
    const svg = drawn ? toSvg({ frame, view: handle.view, plan: p }, { title }) : "";
    return { svg, drawn };
  } finally {
    handle.dispose();
  }
}
