import type { Decorator, Preview } from "@storybook/react-vite";
import { useEffect } from "react";
import tokens from "@ways-means/tokens/tokens.json";
import "../src/app.css";
import "../src/page.css";

// The theme and appearance from the toolbar go on the page, as an app sets them.
const withTheme: Decorator = (Story, { globals }) => {
  const theme = globals.theme as string;
  const appearances = tokens.themes[theme as keyof typeof tokens.themes].appearances;
  const appearance = appearances.includes(globals.appearance) ? globals.appearance : appearances[0];
  useEffect(() => {
    const page = document.documentElement;
    page.dataset.wmTheme = theme;
    page.dataset.theme = appearance;
  }, [theme, appearance]);
  return <Story />;
};

const preview: Preview = {
  decorators: [withTheme],
  globalTypes: {
    theme: {
      description: "Theme",
      toolbar: {
        title: "Theme",
        icon: "paintbrush",
        items: Object.keys(tokens.themes),
        dynamicTitle: true,
      },
    },
    appearance: {
      description: "Light or dark",
      toolbar: {
        title: "Appearance",
        icon: "mirror",
        items: ["light", "dark"],
        dynamicTitle: true,
      },
    },
  },
  // Story tests run once per appearance (vitest.config.ts sets VITE_APPEARANCE).
  initialGlobals: { theme: tokens.defaultTheme, appearance: import.meta.env.VITE_APPEARANCE ?? "light" },
  parameters: {
    layout: "fullscreen",
    // An accessibility violation fails the story's test.
    a11y: { test: "error" },
    options: { storySort: { order: ["Introduction", "Use in an artifact", "Writing", "Tokens", "Icons", "Components"] } },
  },
};
export default preview;
