// Imports of Blueprint files (`*.bp`, JSON), resolved by `@forgeronsh/blueprints/vite`:
//   import file from "./scene.bp";               // the file as written (BlueprintFile)
//   import compiled from "./scene.bp?compiled";  // its scenes compiled to SceneBin at build time
//   import meta from "./scene.bp?meta";          // the same without the bytes (camera, scope, states)
// A project that imports them adds `/// <reference types="@forgeronsh/blueprints/bp" />`.
declare module "*.bp" {
  import type { BlueprintFile } from "@forgeronsh/blueprints/format";
  const file: BlueprintFile;
  export default file;
}

declare module "*.bp?compiled" {
  import type { CompiledBlueprint } from "@forgeronsh/blueprints/format";
  const compiled: CompiledBlueprint;
  export default compiled;
}

declare module "*.bp?meta" {
  import type { BlueprintMeta } from "@forgeronsh/blueprints/format";
  const meta: BlueprintMeta;
  export default meta;
}
