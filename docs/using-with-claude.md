# Using Blueprints from Claude and from Stackforge

Blueprints is built so that a model can write a scene and a program can check it. This page says how the pieces fit. Nothing here needs a change in Blueprints itself, except where it says so.

## 1. Teach Claude the format

- The **schema** is public: `https://blueprint.forgeron.sh/schema/v1.json`. A file that does not match is rejected with the JSON Pointer of the faulty value, which is the message a model needs to fix its own output.
- The site serves [`/llms.txt`](https://blueprint.forgeron.sh/llms.txt): the links a model should read, and the three lines that make a file.
- `.claude/skills/blueprints/SKILL.md` is a Claude skill: how to build a scene bottom up and how to check it by drawing it. Copy it to a project's `.claude/skills/`, or add it to a Claude project.

## 2. Check and draw a scene: `renderBlueprint`

```ts
import { renderBlueprint } from "@forgeronsh/blueprints/render";

const { svg, scenes, drawn } = await renderBlueprint(text, { scene: "main", t: 1.2 });
```

It reads and validates the text, draws one scene at time `t` with the given vars, applies pixelate and a Bayer dither, and returns an SVG string. No DOM and no `node:*`: it runs in a Worker once the engine is started (`await initBlueprint(wasmModule)`; Node and Bun start it by themselves). `drawn` is `0` when the scene is empty, which a model should treat as a mistake.

## 3. In Stackforge, from Claude

The Stackforge organisation MCP is in code mode (`search` and `execute`) with `forgeron_show` and `forgeron_open` for cards and panels. Blueprints fits there in three steps, from the cheapest.

1. **A scene as a picture in a tool result.** An app action `blueprint.render` takes the `.bp` text, calls `renderBlueprint` and returns the SVG as an image content block (`image/svg+xml`), with the validation error as text when the file is wrong. Claude writes the file, sees the picture, fixes it. This needs only `@forgeronsh/blueprints` in the app's dependencies and the `wasm` module imported as a `WebAssembly.Module` in the Worker.
2. **A scene as a card.** A `view()` of the app (`ui/views/scene.view.tsx`) takes `{ file, scene }`, plays it with `playCompiled` from `@forgeronsh/blueprints/dom`, and `forgeron_show` draws it in the chat, animated, with its vars as controls. The `.bp` is compiled by the Vite plugin at build time for the scenes an app ships, and read with `readBlueprint` for a scene a person or Claude sends at run time (that path ships the reader, about 60 KB gzip).
3. **A scene in an app's data.** A table column of type `blueprint` (text, validated on write by `readBlueprint`) lets an app store diagrams next to its records, for example an infrastructure map in Knowledge or a floor plan in Tasks. The panel shows it with the same view.

Install: the package is on GitHub Packages, so a Stackforge app needs the scope in its `.npmrc` (`@forgeronsh:registry=https://npm.pkg.github.com`) and a token that reads packages (in CI, `GITHUB_TOKEN` with `packages: read`). The release also attaches the `.tgz` to the GitHub release, which installs from its URL without a token. While Stackforge builds sealed bundles, vendoring the `.tgz` is the simplest.

## 4. In a Claude artifact

An artifact is sandboxed HTML. It can include the player as one script (`dist/dom` bundled) and a `.bp` text inline, with no network. That needs a standalone bundle of the `dom` entry and the wasm module as a data URL; it is not built yet, and it is the first thing to add if artifacts become a main use.

## What is not done

- The three Stackforge steps are a design, not code: nothing was changed in `forgeronsh/stackforge`.
- The canvas viewer (four views, scrub, vars panel) stayed in `stackforge-legacy` with `@forgeron/canvas`. The site's playground replaces it for editing; the pan and zoom viewer can come back when `@forgeron/canvas` is released.
- `@forgeron/font`, `@forgeron/shaders`, `@forgeron/ui` and `@forgeron/icons` are not on npm yet: they are installed from the release tarballs of `forgeronsh/ui` (see `overrides` in the root `package.json`). When `ui` publishes, replace the URLs by versions.
