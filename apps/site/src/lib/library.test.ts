import { library } from "@forgeronsh/blueprints/scenes";
import { describe, expect, it } from "vitest";
import { blank, HOME_FILES, libraryEntries, moves, playgroundHref } from "./library";

describe("the library page's data", () => {
  it("has one entry per file, each with a picture of its first scene", async () => {
    const entries = await libraryEntries();
    expect(entries.map((e) => e.name)).toEqual(library.map((f) => f.name));
    expect(blank(entries)).toEqual([]);
    // The one file without prims: the page's script layer draws stack6.
    expect(entries.filter((e) => e.prims === 0).map((e) => e.name)).toEqual(["stack6.bp"]);
    for (const e of entries.filter((e) => e.prims > 0))
      expect(e.svg).toMatch(/^<svg [^>]*viewBox="0 0 180 120"[\s\S]*<path fill="var\(--/);
    for (const e of entries) {
      expect(e.scenes.length).toBeGreaterThan(0);
      expect(e.lines).toBeGreaterThan(3);
    }
  }, 60_000);

  it("tells the files that move from the ones that do not", async () => {
    const entries = await libraryEntries();
    const moving = entries.filter((e) => e.moves);
    expect(moving.length).toBeGreaterThan(0);
    expect(moving.length).toBeLessThan(entries.length);
    expect(entries.find((e) => e.name === "host-servers.bp")?.moves).toBe(true);
    expect(entries.find((e) => e.name === "bars.bp")?.moves).toBe(false);
  }, 60_000);

  it("finds the home page's eight cards in the library", async () => {
    const names = (await libraryEntries()).map((e) => e.name);
    expect(HOME_FILES).toHaveLength(8);
    for (const n of HOME_FILES) expect(names).toContain(n);
  });

  it("opens a file in the playground", () => {
    expect(playgroundHref("erp-village.bp")).toBe("/playground?file=erp-village.bp");
  });

  it("calls a file that has a timeline or a machine moving", () => {
    const scene = { title: "s", depth: "painter", camera: { view: 0, fit: {} }, root: {} };
    const doc = (extra: object) =>
      ({ version: 1, id: "x", scenes: { s: { ...scene, ...extra } } }) as never;
    expect(moves(doc({}))).toBe(false);
    expect(moves(doc({ timelines: {} }))).toBe(false);
    expect(moves(doc({ timelines: { t: { tracks: [] } } }))).toBe(true);
    expect(moves(doc({ machines: { m: {} } }))).toBe(true);
  });
});
