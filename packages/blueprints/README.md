# @forgeronsh/blueprints

Isometric pixel illustrations, the way the site draws them: describe **blocks** (box, line, dot, label), assemble them into a **scene**, apply **filters** (pixelate, Bayer dither, glow, palette, pixel grid), and output a static SVG (build, server rendering, no JavaScript) or an animated canvas. Also the site's dithered backgrounds (generator fields, WebGL), dithered images, and Forge Sans, its bitmap face (`textSvg`).

Published as `@forgeronsh/blueprints` on GitHub Packages (see the repository README to install it). The API is not frozen before 1.0. Design and decisions: [`docs/design.md`](docs/design.md); how the site's lab pages were migrated and checked: [`docs/migration.md`](docs/migration.md).

## Example

```tsx
import { Blueprint, Box, Dither, Glow, Line, Pixelate } from "@forgeronsh/blueprints/react";

<Blueprint width={480} height={320} title="A plate on a post">
  <Box at={[0, 0, 0]} size={[10, 10, 1.6]} plate accent />
  <Line a={[5, 5, 1.6]} b={[5, 5, 8]} ink="dim" dash={2} />
  <Pixelate size={3} />
  <Dither matrix={4} />
  <Glow />
</Blueprint>;
```

Without React, at build time:

```ts
import { dither, examples, pixelate, renderSvg } from "@forgeronsh/blueprints";

const svg = renderSvg(examples.cube, { width: 480, height: 360, filters: [pixelate(3), dither()] });
```

An animated scene is a function of `{ t, active }` that returns data: `examples.cube`, `examples.stack`.

`render` and `renderSvg` rasterise with the Rust core (`crates/fg-blueprint`, D-150), built into [`wasm/`](wasm/) and committed: no Rust is needed to use or test the package. Under Node and Bun the engine starts by itself; in a browser or a Worker, `await initBlueprint()` once first (a Worker passes a `WebAssembly.Module`). The site plays its scenes with `play` (`/dom`, P4); the TypeScript raster is gone, and the parity suites check the engine's frames against the hashes frozen from it, [`test/parity/golden.json`](test/parity/golden.json) (`bunx vitest run --config packages/blueprints/vitest.config.ts`).

## Layers

```text
 blocks ─▶ scene ─▶ rasteriser ─▶ frame of materials ─▶ filters ─▶ outputs
 data      iso 2:1   low resolution  face · edge · label   pixelate   SVG (core)
           fit       (pixelate)      ink · tone            dither     canvas (/dom)
                                                           glow       <Blueprint> (/react)
                                                           palette
                                                           grid
```

| Entry                        | Contents                                                                                                                                                                                         | Runs                                    |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| `@forgeronsh/blueprints`        | blocks, scene, projection and fit, frame, filters, SVG                                                                                                                                           | anywhere: no DOM, no React, no `node:*` |
| `@forgeronsh/blueprints/dom`    | `play(canvas, scene, options)`, `playCompiled` (no reader, no writer) and `mount`: observers, loop, tokens, presenters; `mountField`, `mountImage`                                               | browser                                 |
| `@forgeronsh/blueprints/engine` | the Rust core: `initBlueprint`, immediate mode (`EngineHandle`), scenes from a SceneBin (`EngineScene`), `createScene`, `loadScene` (a compiled scene)                                           | anywhere: no DOM, no React, no `node:*` |
| `@forgeronsh/blueprints/format` | the `.bp` format: types, schema, `readBlueprint`, `flatten`, `writeBlueprint`, `writeSceneBin`, `compileBlueprint`, the converter ([`docs/format.md`](../../docs/format.md)) | anywhere: no DOM, no React, no `node:*` |
| `@forgeronsh/blueprints/react`  | `<Blueprint>` and the marker components                                                                                                                                                          | server (SVG) and browser (canvas)       |
| `@forgeronsh/blueprints/vite`   | `blueprint()`: Vite, Astro and Vitest import `*.bp` files, `?compiled` as SceneBin bytes built at build time (Node)                                                                              | Node (build) |
| `@forgeronsh/blueprints/render` | `renderBlueprint(text, options)`: a `.bp` text in, a validated SVG out | anywhere, once the engine is started |
| `@forgeronsh/blueprints/scenes` | the scene library (`.bp` files, loaded on demand) and `scenes/*.bp` | bundlers (`import.meta.glob`) |
| `@forgeronsh/blueprints/bp`     | types only: the `*.bp` and `*.bp?compiled` modules (`/// <reference types>`)                                                                                                                     | types only |

The scene is rasterised at the final low resolution before any filter runs, and every pixel keeps its material: dither shades faces only, never an edge or a letter.
