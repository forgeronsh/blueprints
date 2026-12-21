<p align="center">
  <img src="assets/banner.svg" alt="blueprints" width="100%" />
</p>

<p align="center">
  <strong>Isometric pixel scenes with their own format and engine</strong><br />
  <sub>A text format, a Rust engine in WebAssembly, the same pixels in a page, on a server or in a Worker.</sub>
</p>

<p align="center">
  <a href="https://github.com/forgeronsh/blueprints/actions/workflows/ci.yml"><img src="https://github.com/forgeronsh/blueprints/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="https://github.com/forgeronsh/blueprints/releases"><img src="https://img.shields.io/github/v/release/forgeronsh/blueprints?style=flat-square&labelColor=0a0a0a&color=2e2e2e&label=version" alt="Version" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/forgeronsh/blueprints?style=flat-square&labelColor=0a0a0a&color=2e2e2e" alt="License" /></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/forgeronsh/blueprints"><img src="https://img.shields.io/ossf-scorecard/github.com/forgeronsh/blueprints?style=flat-square&labelColor=0a0a0a&color=2e2e2e&label=openssf+scorecard" alt="OpenSSF Scorecard" /></a>
</p>

<p align="center">
  <a href="docs/white-paper.md">White paper</a> ·
  <a href="https://blueprint.forgeron.sh">Site</a> ·
  <a href="docs/README.md">Docs</a> ·
  <a href="docs/ARCHITECTURE.md">Architecture</a> ·
  <a href="CONTRIBUTING.md">Contributing</a> ·
  <a href="SECURITY.md">Security</a>
</p>

## About

Blueprints draws small isometric pixel scenes (a stack, a pipeline, a village of servers) from a plain text file, `.bp`. A scene has parts, timelines, state machines and rigs, so it can move. One Rust engine, compiled to WebAssembly, renders it to an SVG at build time or to a canvas in the browser, with the same pixels everywhere. The format is validated by a JSON Schema, so a person or a model can write it. It is not a 3D engine and not a drawing tool.

Site, one page to write a scene, change its pixels and browse the library: [blueprint.forgeron.sh](https://blueprint.forgeron.sh). The thesis is in the [white paper](docs/white-paper.md), the layout in [ARCHITECTURE.md](docs/ARCHITECTURE.md), the format in [docs/format.md](docs/format.md).

## Install

The package is on GitHub Packages, under the scope `@forgeronsh`. Tell npm, Bun or pnpm where the scope lives, with a token that can read packages:

```ini
# .npmrc
@forgeronsh:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

```bash
bun add @forgeronsh/blueprints
```

Each release also attaches the package as a `.tgz` to its [GitHub release](https://github.com/forgeronsh/blueprints/releases), which installs from its URL without a token.

```tsx
import { Blueprint, Box, Dither, Pixelate } from "@forgeronsh/blueprints/react";

<Blueprint width={480} height={320} title="A plate on a post">
  <Box at={[0, 0, 0]} size={[10, 10, 1.6]} plate accent />
  <Pixelate size={3} />
  <Dither matrix={4} />
</Blueprint>;
```

More in [packages/blueprints/README.md](packages/blueprints/README.md), and how to use it from Claude and from Stackforge in [docs/using-with-claude.md](docs/using-with-claude.md).

## Getting started

```bash
./scripts/setup   # the tools of .prototools (proto), the packages (bun install) and the git hooks (pre-commit)
./scripts/check   # what the CI checks
```

Prerequisites, conventions and the full check are in [CONTRIBUTING.md](CONTRIBUTING.md).

## Contributing

Contributions go through pull requests to `main`. Read the [contributing guide](CONTRIBUTING.md) and the [code of conduct](CODE_OF_CONDUCT.md) first.

## Security

Found a vulnerability? Do not open a public issue: report it privately as the [security policy](SECURITY.md) explains.

## License

Apache-2.0. See [LICENSE](LICENSE).
