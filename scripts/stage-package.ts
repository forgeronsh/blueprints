// Stages @forgeronsh/blueprints for publication: copies the package to a folder, writes the
// version, and replaces the fields npm does not apply by itself (`publishConfig` exports).
// Run as `bun scripts/stage-package.ts <X.Y.Z> <out-dir>` after `moon run blueprints:build`.
// `npm publish <out-dir>` then publishes that folder as it is. The repository keeps 0.0.0:
// a release is a tag, not a commit.
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const SEMVER = /^\d+\.\d+\.\d+$/;

type Manifest = Record<string, unknown> & {
  name: string;
  publishConfig?: Record<string, unknown>;
  devDependencies?: Record<string, string>;
};

export function stageManifest(manifest: Manifest, version: string): Manifest {
  if (!SEMVER.test(version)) throw new Error(`the version is X.Y.Z, without the v: ${version}`);
  const out: Manifest = { ...manifest, version };
  delete out.private;
  Object.assign(out, manifest.publishConfig);
  delete out.publishConfig;
  out.publishConfig = { registry: "https://npm.pkg.github.com", access: "restricted" };
  delete out.devDependencies;
  return out;
}

if (import.meta.main) {
  const [version, outDir] = process.argv.slice(2);
  if (!version || !outDir) {
    console.error("usage: bun scripts/stage-package.ts <X.Y.Z> <out-dir>");
    process.exit(2);
  }
  const src = join(root, "packages", "blueprints");
  const manifest = JSON.parse(await readFile(join(src, "package.json"), "utf8")) as Manifest;
  const staged = stageManifest(manifest, version);
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });
  for (const entry of ["dist", "scenes", "schema", "wasm", "README.md"]) {
    await cp(join(src, entry), join(outDir, entry), {
      recursive: true,
      filter: (path) => !path.includes("node_modules") && !path.includes("/wasm/debug"),
    });
  }
  await cp(join(root, "LICENSE"), join(outDir, "LICENSE"));
  await writeFile(join(outDir, "package.json"), `${JSON.stringify(staged, null, 2)}\n`);
  console.log(`staged ${manifest.name}@${version} in ${outDir}`);
}
