# Architecture

## Overview

One format, one Rust engine, three ways to show it.

```text
 .bp file ─▶ reader + validator (TS) ─▶ SceneBin ─▶ Rust engine (WebAssembly) ─▶ pixels
                                                       │
                          SVG (build, server) ◀────────┼────────▶ canvas (browser, Worker) · <Blueprint> (React)
```

## Layout

| Path | What it holds |
| --- | --- |
| `packages/blueprints/` | `@forgeronsh/blueprints`: the published package. The format and its reader (`format`), the engine bindings (`engine`), the browser players (`dom`), React (`react`), the Vite plugin (`vite`), the scene library (`scenes/`), the JSON Schema (`schema/`) and the committed WebAssembly module (`wasm/`). |
| `packages/blueprints/test/reference/` | The TypeScript scene functions the Rust engine was checked against (parity suites). Test code, never published. |
| `crates/fg-blueprint/` | The engine: SceneBin reader, scenes with vars, timelines, machines and rigs, raster, labels, shading. `raster/` is its inner crate. |
| `crates/fg-math/` | The numeric kernel the engine and the raster share. |
| `apps/site/` | `blueprint.forgeron.sh`: one page: write a scene, pixels, motion, the library (Astro, Cloudflare). |
| `scripts/blueprint/` | Build and generation scripts: `build-wasm.ts` (the module in `wasm/`), `gen-schema.ts`, `gen-font.ts`, `gen-layout.ts`, `village.ts`, `by-hand.ts`, `check-presenters.ts`. |
| `scripts/stage-package.ts` | Stages the package for publication (version, published exports). |
| `.moon/`, `.prototools` | The workspace, the toolchains, the pinned tool versions. |
| `.github/` | CI, release (GitHub Packages and the site), previews, security analyses. |

## Rules

- `packages/*` never import an app: `.dependency-cruiser.cjs` checks it (`bun run deps`).
- The package runs without Rust: `wasm/` is committed. After a change in `crates/`, `bun scripts/blueprint/build-wasm.ts` rebuilds it and `--check` fails when it is stale.
- `format`, `engine` and the core are free of `node:*` and of the DOM, so they run in a Worker. Only `vite` uses Node.
- The Rust engine and the TypeScript reference agree on pixels: the parity suites under `packages/blueprints/test/parity` compare them; trig results may differ in the last digit between platforms, so those comparisons use a tolerance (`tolerance.ts`).
- `fg-math` and `fg-blueprint-raster` depend on nothing of ours; `fg-blueprint` depends on both.
