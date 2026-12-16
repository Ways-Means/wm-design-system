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

// "System fonts" sets the font roles' custom variables (tokens.json names them)
// to the system faces on the page, as an app's font config would, to show the
// setting reaching every component. "Shipped fonts" sets nothing.
const systemFonts: Record<string, string> = { "font.sans": "var(--wm-typeface-system)", "font.mono": "var(--wm-typeface-system-mono)" };
const withFonts: Decorator = (Story, { globals }) => {
  const system = globals.fonts === "system";
  useEffect(() => {
    const page = document.documentElement;
    for (const role of tokens.roles) {
      if (!role.custom) continue;
      if (system) page.style.setProperty(role.custom, systemFonts[role.path]);
      else page.style.removeProperty(role.custom);
    }
  }, [system]);
  return <Story />;
};

const preview: Preview = {
  decorators: [withTheme, withFonts],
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
    fonts: {
      description: "The shipped fonts, or the system's set as an app's own",
      toolbar: {
        title: "Fonts",
        icon: "type",
        items: [
          { value: "shipped", title: "Shipped fonts" },
          { value: "system", title: "System fonts" },
        ],
        dynamicTitle: true,
      },
    },
  },
  // Story tests run once per appearance (vitest.config.ts sets VITE_APPEARANCE).
  initialGlobals: { theme: tokens.defaultTheme, appearance: import.meta.env.VITE_APPEARANCE ?? "light", fonts: "shipped" },
  parameters: {
    layout: "fullscreen",
    // An accessibility violation fails the story's test.
    a11y: { test: "error" },
    options: { storySort: { order: ["Introduction", "Use in an artifact", "Writing", "Tokens", "Icons", "Fonts", "Paper", "Tint", "Components"] } },
  },
};
export default preview;
