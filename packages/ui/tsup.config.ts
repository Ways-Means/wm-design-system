import { defineConfig } from "tsup";

const react = ["react", "react-dom", "react-dom/client", "react/jsx-runtime"];

export default defineConfig([
  // For apps: one ESM bundle with declarations. Radix and the class helpers
  // stay external too, so the app's copies are used.
  {
    entry: ["src/index.ts"],
    format: ["esm"],
    dts: true,
    sourcemap: true,
    target: "es2022",
    external: [...react, "radix-ui", "class-variance-authority", "clsx", "tailwind-merge", "lucide-react"],
  },
  // For a page with no build (a Claude artifact): everything bundled in,
  // React included, so the page imports one module and has one React.
  {
    entry: { browser: "src/browser.ts" },
    format: ["esm"],
    target: "es2022",
    minify: true,
    noExternal: [/.*/],
    define: { "process.env.NODE_ENV": '"production"' },
  },
]);
