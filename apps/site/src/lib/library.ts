/**
 * The library page's data at build time: one entry per file of `@forgeronsh/blueprints/scenes`,
 * its first scene drawn as a static SVG. Node only, like `draw.ts`.
 */
import { type BlueprintFile, readBlueprint } from "@forgeronsh/blueprints/format";
import { library } from "@forgeronsh/blueprints/scenes";
import { drawStill } from "./draw";

/** One card of the library. */
export interface LibraryEntry {
  /** The file's name, "erp-village.bp". */
  name: string;
  /** The scenes of the file, the first one is drawn. */
  scenes: readonly string[];
  /** True when a scene has timelines or state machines. */
  moves: boolean;
  /** Lines of the file as the playground shows it (pretty-printed). */
  lines: number;
  parts: number;
  assemblies: number;
  /** Prims in all the parts: a file with none (stack6.bp, drawn by the page's script) has no picture. */
  prims: number;
  /** The still picture of the first scene: an SVG, empty when nothing is drawn. */
  svg: string;
  /** Raster pixels drawn (not background). */
  drawn: number;
}

/** Where the playground opens a file. */
export const playgroundHref = (name: string): string =>
  `/playground?file=${encodeURIComponent(name)}`;

/** A scene moves when it has timelines or state machines. */
export function moves(doc: BlueprintFile): boolean {
  return Object.values(doc.scenes ?? {}).some(
    (s) => Object.keys(s.timelines ?? {}).length > 0 || Object.keys(s.machines ?? {}).length > 0,
  );
}

/** Files that have prims and draw nothing: none may. */
export const blank = (entries: readonly LibraryEntry[]): string[] =>
  entries
    .filter((e) => e.prims > 0 && (e.drawn === 0 || !e.svg.includes("<path")))
    .map((e) => e.name);

/** Instants a still is looked for at: a moving scene has a light on or a gear turned past 0. */
const TIMES = [0.6, 1.7, 0];

let cache: Promise<LibraryEntry[]> | undefined;

/** Every top-level file of the library, with the still of its first scene (cached per build). */
export function libraryEntries(): Promise<LibraryEntry[]> {
  cache ??= (async () => {
    const out: LibraryEntry[] = [];
    for (const file of library) {
      const text = await file.load();
      const doc = JSON.parse(text) as BlueprintFile;
      const lib = await readBlueprint(doc, { location: file.name });
      const scenes = Object.keys(doc.scenes ?? {});
      const first = scenes[0];
      let still = { svg: "", drawn: 0 };
      if (first)
        for (const t of TIMES) {
          still = drawStill(lib, first, file.name, { t, vars: {} });
          if (still.drawn) break;
        }
      out.push({
        name: file.name,
        scenes,
        moves: moves(doc),
        lines: JSON.stringify(doc, null, 2).split("\n").length,
        parts: Object.keys(doc.parts ?? {}).length,
        assemblies: Object.keys(doc.assemblies ?? {}).length,
        prims: Object.values(doc.parts ?? {}).reduce((n, p) => n + p.prims.length, 0),
        ...still,
      });
    }
    return out;
  })();
  return cache;
}

/** The home page's eight cards. */
export const HOME_FILES = [
  "erp-village.bp",
  "hero-pipeline.bp",
  "ai-gateway.bp",
  "production-line.bp",
  "permissions-iso.bp",
  "market.bp",
  "release.bp",
  "usage-iso.bp",
] as const;
