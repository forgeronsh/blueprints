# @forgeronsh/blueprints-site

The site of Blueprints, served on `blueprint.forgeron.sh` (phase P6 of [`docs/engine.md`](../../docs/engine.md)). The moon project id is `blueprint-site`, because `packages/blueprints` already takes `blueprint`.

```sh
bun run --cwd apps/site dev     # http://localhost:5182
bun run --cwd apps/site build   # static output in dist/
bun apps/site/scripts/check-links.ts   # after a build: links, anchors, the schema
```

## Pages

One page, `/`, drawn with the Forgeron kit (`@forgeron/ui`): the static text is Astro, the interactive parts are React islands (`src/islands`). The theme follows the system.

- Header and footer: `src/components` (the kit's `SiteFooter`, with the lockups of the Forgeron sites).
- Sections: the hero (`ship.bp`), Write it (an editable file and its scene), Pixels (pixel size, dither), Motion (timeline, state machine, conveyor), Library (twelve scenes; a click opens the file in the editor), Use it.
- The scenes are the labs files of `@forgeronsh/blueprints` (`packages/blueprints/scenes/labs/`, written by `scripts/blueprint/labs-scenes.py`), read as text by `src/lib/labs.ts`.
- `/library`, `/playground`, `/viewer`, `/notes` and `/format` redirect to a section of the page or to `docs/format.md` on GitHub.
- `/schema/v1.json`: the JSON Schema every `.bp` names in `$schema`; `public/_headers` serves it with CORS.
- `public/fonts`: Forgeron Pixel, Forgeron Pixel Mono and Forgeron Text, not released yet; they move to the `@forgeron/font` release later. `src/styles/site.css` also holds a block that stands in for `@forgeron/ui` 0.6.2 (ui PR #49) until the kit is upgraded.

## Checks

- `src/lib/schema.test.ts`; the labs scenes are read and compiled by `packages/blueprints/src/labs-scenes.test.ts`.
- `scripts/check-links.ts` (moon task `links`): every internal `href` and `src` of the built pages resolves, every anchor too, and the schema's `$id` is right.

## Release

The site is wired like the other sites (`font`, `ui-gallery`): a Workers static-assets Worker, `forgeron-blueprint`, whose `wrangler.jsonc` carries the custom domain `blueprint.forgeron.sh` and serves `dist/`. Nothing in this folder deploys.
