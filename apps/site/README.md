# @forgeronsh/blueprints-site

The site of Blueprints, served on `blueprint.forgeron.sh` (phase P6 of [`docs/engine.md`](../../docs/engine.md)). The moon project id is `blueprint-site`, because `packages/blueprints` already takes `blueprint`.

```sh
bun run --cwd apps/site dev     # http://localhost:5182
bun run --cwd apps/site build   # static output in dist/
bun apps/site/scripts/check-links.ts   # after a build: links, anchors, the schema
```

## Pages

Drawn with the Forgeron kit (`@forgeron/ui`) only: static parts are server-rendered kit components, the interactive ones are React islands (`src/islands`). The theme follows the system.

- `/`: a Labs experiment. A big live scene (`host-servers.bp`, pixel size and dither), an editable file, "How a scene is built" in four steps, the library, the notes.
- `/library`: one card per file of `@forgeronsh/blueprints/scenes`, its first scene drawn at build time as a static SVG (`src/lib/library.ts`, `draw.ts`). Search and the moving/still filter hide cards in the page. Each card opens `/playground?file=<name>`.
- `/playground`: the files, the text of one, a live canvas, scene, pixel size and dither, and the reader's error with its JSON Pointer. `/viewer` redirects to it.
- `/format`: the whole of `docs/format.md`, rendered by Astro, with the kit's outline rail. Relative links to `engine.md` go to GitHub (`src/lib/doc-links.ts`).
- `/notes`: `docs/white-paper.md` and the changelog.
- `/schema/v1.json`: the JSON Schema every `.bp` names in `$schema`; `public/_headers` serves it with CORS.

The logo is always "forgeron / blueprints" (`src/components/Brand.tsx`). `src/styles/site.css` is layout only, with kit tokens.

## Checks

- `src/lib/library.test.ts`: every file of the library has a picture (only `stack6.bp`, with no prims, has none) and its card data.
- `src/lib/example.test.ts`: the home page's file and the four steps are valid and draw.
- `src/lib/schema.test.ts`, `src/lib/doc-links.test.ts`.
- `scripts/check-links.ts` (moon task `links`): every internal `href` and `src` of the built pages resolves, every anchor too, and the schema's `$id` is right.

## Release

The site is wired like the other sites (`font`, `ui-gallery`): a Workers static-assets Worker, `forgeron-blueprint`, whose `wrangler.jsonc` carries the custom domain `blueprint.forgeron.sh` and serves `dist/`. Nothing in this folder deploys.
