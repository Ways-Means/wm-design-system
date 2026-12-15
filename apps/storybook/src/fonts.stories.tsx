import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Button, Num } from "@ways-means/ui";

const config = `// fonts.config.ts
import { defineFonts } from "@ways-means/tokens/fonts";

export default defineFonts({
  sans: {
    family: "Your Sans",
    faces: [
      { src: "./fonts/your-sans.woff2", weight: "100 900" },
      { src: "./fonts/your-sans-italic.woff2", weight: "100 900", style: "italic" },
    ],
  },
  // A face a font loader already declares, such as next/font's variable.
  mono: { variable: "--font-your-mono" },
});`;

const command = `npx wm-fonts --out src/styles/fonts.css`;

const imports = `@import "tailwindcss";
@import "@ways-means/tokens/tokens.css";
@import "./styles/fonts.css";
@import "@ways-means/ui/styles.css";`;

const byHand = `:root {
  --wm-custom-font-sans: "Your Sans", system-ui, sans-serif;
  --wm-custom-font-mono: "Your Mono", ui-monospace, monospace;
}`;

// The page's own sample: text in the sans face and figures in the mono face,
// in the default theme and in a theme set on an element inside the page.
function Sample() {
  return (
    <div className="fonts-sample">
      {["means", "board"].map((theme) => (
        <section key={theme} data-wm-theme={theme} className="font-sans bg-background text-foreground" data-testid={theme}>
          <Button>Save changes</Button>
          <Num>12,480.00</Num>
        </section>
      ))}
    </div>
  );
}

function Fonts() {
  return (
    <main className="page">
      <h1>Your own fonts</h1>
      <p className="intro">
        Every theme sets text in Inter and figures in JetBrains Mono, which <code>fonts.css</code> ships. An app can name its
        own faces once instead: they replace Inter and JetBrains Mono in every theme, every Tailwind <code>font-sans</code> and{" "}
        <code>font-mono</code>, and every component. Use the toolbar's Fonts control to see it with the system's fonts.
      </p>
      <Sample />
      <h2>The config</h2>
      <p>
        Name a sans face, a mono face or both. A face is a family with its font files, or the CSS variable a font loader
        gives it. TypeScript checks the config.
      </p>
      <pre className="example">
        <code>{config}</code>
      </pre>
      <h2>Making the CSS</h2>
      <p>
        <code>wm-fonts</code> writes the <code>@font-face</code> rules and the two variables to one file, with the font
        files' URLs relative to it, and stops without writing if the config is wrong or a file is missing. Import that file
        after <code>tokens.css</code>.
      </p>
      <pre className="example">
        <code>{command}</code>
      </pre>
      <pre className="example">
        <code>{imports}</code>
      </pre>
      <h2>Without a build step</h2>
      <p>
        On a page with no build, set the two variables yourself, after the <code>@font-face</code> rules for your files. Never
        override <code>--wm-font-sans</code>, <code>--wm-font-mono</code> or Tailwind's <code>--font-*</code>: themes set
        those again.
      </p>
      <pre className="example">
        <code>{byHand}</code>
      </pre>
      <h2>Before you switch</h2>
      <p>
        Include weights 400 to 700, upright and italic, so the browser doesn't fake them. The type sizes are tuned to Inter,
        so check dense tables and controls in your face. The fonts are yours to license for the web; the package ships only
        Inter and JetBrains Mono.
      </p>
    </main>
  );
}

const font = (element: Element) => getComputedStyle(element).fontFamily;
const within = (canvas: HTMLElement, theme: string) => canvas.querySelector(`[data-testid="${theme}"]`)!;

const meta: Meta = { title: "Fonts", render: () => <Fonts /> };
export default meta;

export const YourOwnFonts: StoryObj = {
  name: "Your own fonts",
  play: async ({ canvasElement }) => {
    for (const theme of ["means", "board"]) {
      await expect(font(within(canvasElement, theme).querySelector("button")!)).toMatch(/^Inter\b/);
      await expect(font(within(canvasElement, theme).querySelector('[data-slot="num"]')!)).toMatch(/^"?JetBrains Mono/);
    }
  },
};

// The toolbar's System fonts, fixed for this story: the custom variables reach
// the components in both themes.
export const WithSystemFonts: StoryObj = {
  name: "With the system's fonts",
  globals: { fonts: "system" },
  play: async ({ canvasElement }) => {
    for (const theme of ["means", "board"]) {
      await expect(font(within(canvasElement, theme).querySelector("button")!)).toMatch(/^-apple-system\b/);
      await expect(font(within(canvasElement, theme).querySelector('[data-slot="num"]')!)).toMatch(/^ui-monospace\b/);
    }
  },
};
