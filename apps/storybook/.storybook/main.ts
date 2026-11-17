import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import type { StorybookConfig } from "@storybook/react-vite";

// What the site was built from, shown on the Introduction page.
const require = createRequire(import.meta.url);
const tokens = JSON.parse(readFileSync(require.resolve("@ways-means/tokens/package.json"), "utf8"));
const build = { tokens: tokens.version as string, commit: process.env.GITHUB_SHA?.slice(0, 7) ?? "local" };

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  stories: ["../src/**/*.mdx", "../src/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs"],
  viteFinal: (vite) => ({ ...vite, define: { ...vite.define, __WM_BUILD__: JSON.stringify(build) } }),
};
export default config;
