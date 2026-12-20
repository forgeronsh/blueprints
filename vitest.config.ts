import { defineConfig } from "vitest/config";
import { blueprint } from "./packages/blueprints/src/vite";

// One project per folder that has tests: the package (unit, parity and perf suites, under Node) and
// the site (its library checks need the `.bp` imports of the Vite plugin).
export default defineConfig({
  test: {
    projects: [
      "packages/blueprints/vitest.config.ts",
      {
        plugins: [blueprint()],
        test: {
          name: "site",
          include: ["apps/site/src/**/*.test.ts", "scripts/**/*.test.ts"],
          sequence: { groupOrder: 1 },
          maxWorkers: 2,
        },
      },
    ],
  },
});
