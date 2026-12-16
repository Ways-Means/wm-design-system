import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentType } from "react";
import { expect } from "storybook/test";
import * as ui from "@ways-means/ui";

// Every icon @ways-means/ui exports, read from the package so the page can't
// drift from the list (openspec/specs/icons).
const icons = Object.entries(ui).filter(([name]) => /^[A-Z]\w*Icon$/.test(name)) as [string, ComponentType<ui.IconProps>][];

const example = `import { Button, PlusIcon } from "@ways-means/ui";

<Button size="icon" aria-label="Add">
  <PlusIcon />
</Button>`;

// A reference page like the token pages, but tested: it renders in light and
// dark and axe checks it.
const meta: Meta = { title: "Icons" };
export default meta;

export const Icons: StoryObj = {
  render: () => (
    <main className="page">
      <h1>Icons</h1>
      <p className="intro">
        The icons <code>@ways-means/ui</code> exports, at 16px and 24px. Each is lucide's drawing, stroked in the colour of the
        text around it, and hidden from screen readers unless it is given a name.
      </p>
      <div className="icons">
        {icons.map(([name, Icon]) => (
          <figure key={name} className="icon">
            <div className="glyphs">
              <Icon className="size-4" />
              <Icon />
            </div>
            <figcaption>
              <code>{name}</code>
            </figcaption>
          </figure>
        ))}
      </div>
      <h2>Using one</h2>
      <p>
        Import icons from <code>@ways-means/ui</code>, never from <code>lucide-react</code> or another icon package. An icon
        inside a button takes the button's size and colour; a button with only an icon needs an <code>aria-label</code>.
      </p>
      <pre className="example">
        <code>{example}</code>
      </pre>
      <h2>Adding an icon</h2>
      <p>
        The package holds the whole lucide set, but exports only these. To use another, propose a change to the design system
        that gives it a file in <code>packages/ui/src/icons</code>, exports it, and adds it to this page and to Figma's Icons
        page. It is released as a minor version. An icon lucide has added since the vendored version comes with a change
        that updates the whole set, and one lucide doesn't have is drawn there on the same 24px grid and stroke.
      </p>
    </main>
  ),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll(".icon")).toHaveLength(icons.length);
    await expect(icons.length).toBeGreaterThan(0);
  },
};
