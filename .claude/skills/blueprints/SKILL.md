---
name: blueprints
description: Write, check and show isometric pixel scenes as .bp files. Use when asked for a small technical illustration, a diagram of a stack, a pipeline or a rack room, or when a .bp file is mentioned.
---

# Blueprints scenes

A scene is a JSON file named `*.bp`. The format is validated, so write it, check it, then show it.

1. Read `docs/format.md` (or <https://blueprint.forgeron.sh/format>) for the keys. The schema is <https://blueprint.forgeron.sh/schema/v1.json>; the first line of a file is `"$schema": "<https://blueprint.forgeron.sh/schema/v1.json">` and `"version": 1`.
2. Build bottom up: **parts** (prims: `box`, `line`, `dot`, `label`, `rig`), then **assemblies** that place parts with `instances` (`at`, `turn`, `scale`, `snap`), then a **scene** with `root`, `camera`, `depth: "painter"`. Add `timelines` (tracks: `spin`, `blink`, `wave`, `key`, `path`, `conveyor`) to move things, `machines` for states.
3. Keep it small: one idea per scene, 3 to 8 parts, labels in plain words, `ink` names `ink`, `dim`, `faint`, `accent`, `signal`, `alert` (the colours come from the page).
4. Check it by drawing it:

```ts
import { renderBlueprint } from "@forgeronsh/blueprints/render";
const { svg, drawn, scenes } = await renderBlueprint(text, { scene: "main", t: 1.2 });
// `drawn` is 0 when the scene is empty at that time. Errors name the faulty value by JSON Pointer.
```

Fix every error it reports, then look at the SVG before saying it is done. Examples to copy from: `packages/blueprints/scenes/*.bp` (a stack: `stack.bp`, a pipeline: `pipeline.bp`, a village: `erp-village.bp`) and the live library at <https://blueprint.forgeron.sh/library>.

Do not invent keys: unknown keys are errors everywhere.
