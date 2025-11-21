import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/sse.ts", "src/stdio.ts"],
  format: ["esm"],
  dts: true,
  splitting: false,
  clean: true,
  outDir: "dist",
  sourcemap: true,
});
