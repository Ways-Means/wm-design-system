import type { Decorator, Preview } from "@storybook/react-vite";
import { useEffect } from "react";
import "@ways-means/tokens/tokens.css";
import "@ways-means/tokens/fonts.css";
import tokens from "@ways-means/tokens/tokens.json";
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
  initialGlobals: { theme: tokens.defaultTheme, appearance: "light" },
  parameters: { layout: "fullscreen", options: { storySort: { order: ["Introduction", "Tokens"] } } },
};
export default preview;
