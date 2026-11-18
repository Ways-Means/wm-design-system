import { defineConfig } from "tsup";

// One ESM bundle with declarations. React, Radix and the class helpers stay
// external, so the app's copies are used.
export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: true,
  clean: true,
  sourcemap: true,
  target: "es2022",
  external: ["react", "react-dom", "react/jsx-runtime", "radix-ui", "class-variance-authority", "clsx", "tailwind-merge", "lucide-react"],
});
