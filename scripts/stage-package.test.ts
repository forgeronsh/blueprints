import { describe, expect, it } from "vitest";
import { stageManifest } from "./stage-package";

const manifest = {
  name: "@forgeronsh/blueprints",
  version: "0.0.0",
  private: true,
  exports: { ".": "./src/index.ts" },
  publishConfig: { exports: { ".": { default: "./dist/index.js" } } },
  devDependencies: { vitest: "1.0.0" },
};

describe("stageManifest", () => {
  it("writes the version, the published exports and drops what a consumer does not need", () => {
    const out = stageManifest(manifest, "1.2.3");
    expect(out.version).toBe("1.2.3");
    expect(out.exports).toEqual({ ".": { default: "./dist/index.js" } });
    expect(out.private).toBeUndefined();
    expect(out.devDependencies).toBeUndefined();
    expect(out.publishConfig).toEqual({
      registry: "https://npm.pkg.github.com",
      access: "restricted",
    });
  });

  it("refuses a version that is not X.Y.Z", () => {
    expect(() => stageManifest(manifest, "v1.2")).toThrow(/X\.Y\.Z/);
  });
});
