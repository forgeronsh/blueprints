import { defineConfig } from "tsdown";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    "dom/index": "src/dom/index.ts",
    "engine/index": "src/engine/index.ts",
    "format/index": "src/format/index.ts",
    "react/index": "src/react/index.ts",
    "render/index": "src/render-file.ts",
    vite: "src/vite.ts",
  },
  format: "esm",
  dts: true,
  clean: true,
  fixedExtension: false,
  outDir: "dist",
  // The glue loads `fg_blueprint_bg.wasm` next to itself: the bundle puts it in dist/.
  copy: [{ from: "wasm/fg_blueprint_bg.wasm", to: "dist" }],
});
