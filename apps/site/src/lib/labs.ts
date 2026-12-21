// The scenes of the site: the labs files of `@forgeronsh/blueprints` (written by
// scripts/blueprint/labs-scenes.py), read as text.
const FILES = import.meta.glob<string>("../../../../packages/blueprints/scenes/labs/*.bp", {
  query: "?raw",
  import: "default",
  eager: true,
});

/** A scene file of the site. */
export interface LabsFile {
  /** "cache.bp" */
  name: string;
  /** The title of its first scene: "Cache". */
  title: string;
  /** Lines of the file as written. */
  lines: number;
  /** The file as written (compact JSON). */
  text: string;
}

const ALL: readonly LabsFile[] = Object.entries(FILES)
  .map(([path, text]): LabsFile => {
    const doc = JSON.parse(text) as { scenes?: Record<string, { title?: string }> };
    return {
      name: path.slice(path.lastIndexOf("/") + 1),
      title: Object.values(doc.scenes ?? {})[0]?.title ?? "",
      lines: text.split("\n").length - 1,
      text,
    };
  })
  .sort((a, b) => (a.name < b.name ? -1 : 1));

/** A file by name ("ship.bp"); throws when the library has no such file. */
export function labs(name: string): LabsFile {
  const file = ALL.find((f) => f.name === name);
  if (!file) throw new Error(`no labs scene ${name}`);
  return file;
}

/** Pretty JSON close to how the files are written: short number arrays on one line. */
export function pretty(text: string): string {
  const s = JSON.stringify(JSON.parse(text), null, 2);
  return s.replace(
    /\[\s+([-\d.,\s]+?)\s+\]/g,
    (_m, inner: string) => `[${inner.split(/,\s*/).join(", ")}]`,
  );
}
