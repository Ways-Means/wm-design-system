import { defineConfig } from "vitest/config";
import { playwright } from "@vitest/browser-playwright";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";

// Every component story runs as a test, once in means light and once in means
// dark: it renders, its play function passes, and axe finds no violations.
// Locally it uses the installed Chrome; CI installs Playwright's Chromium.
const appearance = (name: "light" | "dark") => ({
  extends: true as const,
  plugins: [storybookTest({ configDir: ".storybook" })],
  define: { "import.meta.env.VITE_APPEARANCE": JSON.stringify(name) },
  test: {
    name: `means-${name}`,
    setupFiles: [".storybook/vitest.setup.ts"],
    browser: {
      enabled: true,
      headless: true,
      provider: playwright({ launchOptions: process.env.CI ? {} : { channel: "chrome" } }),
      instances: [{ browser: "chromium" as const }],
    },
  },
});

// Plain checks of the pages' words, in Node.
const copy = { test: { name: "copy", include: ["test/**/*.test.ts"], environment: "node" } };

export default defineConfig({ test: { projects: [appearance("light"), appearance("dark"), copy] } });
