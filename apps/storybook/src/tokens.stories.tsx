import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { Categories, Inputs, Mapping, Shape, Swatches, TypeScale, Typefaces } from "./tokens";

function Page({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <main className="page">
      <h1>{title}</h1>
      <p className="intro">{intro}</p>
      {children}
    </main>
  );
}

// Token pages are references, not components: no story tests.
const meta: Meta = { title: "Tokens", tags: ["!test"] };
export default meta;
type Story = StoryObj;

const isColour = (path: string) => path.startsWith("color.");

export const ColourRoles: Story = {
  name: "Colour roles",
  render: () => (
    <Page
      title="Colour roles"
      intro="What each colour is for. Use the toolbar to see each theme in light and dark."
    >
      <Swatches filter={(r) => isColour(r.path) && !r.path.startsWith("color.stage.") && !r.path.startsWith("color.event.") && !r.path.startsWith("color.category.") && !r.path.startsWith("color.brand.")} />
    </Page>
  ),
};

export const StageColours: Story = {
  name: "Stage and calendar colours",
  render: () => (
    <Page
      title="Stage and calendar colours"
      intro="A job's stage, and the kind of each calendar entry. Both are the same in every theme and app."
    >
      <h3>Stages</h3>
      <Swatches filter={(r) => r.path.startsWith("color.stage.")} />
      <h3>Calendar</h3>
      <Swatches filter={(r) => r.path.startsWith("color.event.")} />
    </Page>
  ),
};

export const BrandPalette: Story = {
  name: "Brand palette",
  render: () => (
    <Page
      title="Brand palette"
      intro="The Ways & Means palette from ways-means.co, the same in every theme. Each colour's -ink is black or white by the site's own luminance rule."
    >
      <Swatches filter={(r) => r.path.startsWith("color.brand.")} />
    </Page>
  ),
};

export const CostCategories: Story = {
  name: "Cost categories",
  render: () => (
    <Page title="Cost categories" intro="A tint for each kind of recorded cost, with text that reads on it.">
      <Categories />
      <Swatches filter={(r) => r.path.startsWith("color.category.")} />
    </Page>
  ),
};

export const Type: Story = {
  render: () => (
    <Page title="Type" intro="The text sizes, each with its utility, in the theme's text face and its figure face; the letter spacing steps; then every typeface the tokens offer: Inter and JetBrains Mono, shipped in fonts.css, and the system faces. To use your own, see Fonts.">
      <TypeScale />
      <Typefaces />
    </Page>
  ),
};

export const SpaceRadiusShadow: Story = {
  name: "Space, radius and shadow",
  render: () => (
    <Page
      title="Space, radius and shadow"
      intro="The roles in use first, then control heights, layers and motion, then the steps they are drawn from."
    >
      <Shape />
    </Page>
  ),
};

export const TokenMapping: Story = {
  name: "Token mapping",
  render: () => (
    <Page
      title="Token mapping"
      intro="Every role and its name in each place it is used. Now is the value in the theme and appearance chosen in the toolbar."
    >
      <Mapping />
      <h2>Inputs</h2>
      <p className="intro">Set by an element at runtime, not by a theme. Utilities read them where they're used.</p>
      <Inputs />
    </Page>
  ),
};
