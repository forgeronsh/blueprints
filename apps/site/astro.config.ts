import react from "@astrojs/react";
import { blueprint } from "@forgeronsh/blueprints/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://blueprint.forgeron.sh",
  server: { port: 5182 },
  integrations: [react()],
  // Monochrome code: no syntax colours.
  markdown: { syntaxHighlight: false },
  // The workspace package ships as TypeScript sources: Vite compiles them.
  // `blueprint()`: imports of `*.bp` files, compiled to SceneBin at build time (`?compiled`).
  vite: {
    plugins: [blueprint()],
    ssr: { noExternal: ["@forgeron/ui", "@forgeron/icons", "@forgeronsh/blueprints"] },
  },
});
