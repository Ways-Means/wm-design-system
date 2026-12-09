import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";

// What the site was built from, shown on the Introduction page, and the
// versions the artifact snippet pins.
const require = createRequire(import.meta.url);
const version = (name: string) =>
  JSON.parse(readFileSync(require.resolve(`${name}/package.json`), "utf8")).version as string;
const build = {
  tokens: version("@ways-means/tokens"),
  ui: version("@ways-means/ui"),
  commit: process.env.GITHUB_SHA?.slice(0, 7) ?? "local",
};

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  stories: ["../src/**/*.mdx", "../src/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y", "@storybook/addon-vitest"],
  // Props tables come from the components' TypeScript types.
  typescript: {
    reactDocgen: "react-docgen-typescript",
    reactDocgenTypescriptOptions: {
      include: ["../../packages/ui/src/**/*.tsx"],
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      propFilter: (prop) => !prop.parent || !/node_modules/.test(prop.parent.fileName),
    },
  },
  // Tailwind compiles the component classes; @ways-means/ui resolves to its
  // source, so a component edit shows at once without building the package.
  viteFinal: (vite) => ({
    ...vite,
    plugins: [...(vite.plugins ?? []), tailwindcss()],
    resolve: {
      ...vite.resolve,
      alias: [
        { find: /^@ways-means\/ui$/, replacement: new URL("../../../packages/ui/src/index.ts", import.meta.url).pathname },
        ...(Array.isArray(vite.resolve?.alias) ? vite.resolve.alias : Object.entries(vite.resolve?.alias ?? {}).map(([find, replacement]) => ({ find, replacement: replacement as string }))),
      ],
    },
    define: { ...vite.define, __WM_BUILD__: JSON.stringify(build) },
  }),
};
export default config;
