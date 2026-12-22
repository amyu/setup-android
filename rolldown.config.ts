import { defineConfig, type RolldownOptions } from "rolldown";

export default defineConfig(
  ["setup", "cleanup"].map<RolldownOptions>((entry, index) => ({
    input: `src/${entry}-android.ts`,
    platform: "node",
    tsconfig: "tsconfig.json",
    output: {
      dir: "dist",
      entryFileNames: `${entry}/index.js`,
      // Both bundles share dist, so only the first build should empty it.
      cleanDir: index === 0,
      format: "esm",
      sourcemap: true,
    },
  })),
);
