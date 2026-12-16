import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Button, Popover, PopoverContent, PopoverTrigger } from "@ways-means/ui";

// A printed page shown on screen, drawn with role utilities only. The sheet
// carries data-wm-theme="paper", so it stays white with black ink whatever the
// toolbar chooses around it.
function Sheet() {
  return (
    <article
      data-wm-theme="paper"
      data-testid="sheet"
      className="mx-auto mt-6 max-w-xl bg-background p-12 font-sans text-body text-foreground shadow-page"
    >
      <h2 className="text-heading font-bold">A printed page</h2>
      <p className="mt-2">
        Body text is set in Helvetica as a PDF sets it, at 12px with a line height of 1.25, so lines break where the printed
        copy's do.
      </p>
      <hr className="my-4 border-border" />
      <p className="text-muted-foreground" data-testid="placeholder">
        Add a paragraph…
      </p>
      <p className="mt-2 bg-highlight px-1 text-highlight-foreground" data-testid="highlight">
        A block brought in from elsewhere, picked out like a highlighter.
      </p>
      <table className="mt-4 w-full border-collapse">
        <tbody>
          <tr>
            <td className="border border-border p-1">Item</td>
            <td className="border border-border bg-accent p-1 outline-2 outline-ring" data-testid="chosen">
              Chosen cell
            </td>
          </tr>
          <tr>
            <td className="border border-border p-1 hover:bg-primary/5">Hover wash</td>
            <td className="border border-dashed border-border-strong p-1">Non-printing guide</td>
          </tr>
        </tbody>
      </table>
      <Popover defaultOpen modal={false}>
        <PopoverTrigger asChild>
          <Button variant="secondary" className="mt-4">
            Block options
          </Button>
        </PopoverTrigger>
        {/* The content is portalled out of the sheet, so it carries the theme too. */}
        <PopoverContent data-wm-theme="paper" data-testid="tools" aria-label="Block options" className="w-56">
          A tool menu over the page.
        </PopoverContent>
      </Popover>
    </article>
  );
}

function Paper() {
  return (
    <main className="page">
      <h1>Paper</h1>
      <p className="intro">
        The <code>paper</code> theme draws a printed page on screen: white paper and black ink in any theme and appearance.
        Put <code>data-wm-theme="paper"</code> on the page element and use the usual role utilities inside it, with{" "}
        <code>shadow-page</code> on the sheet. Selection, guides, placeholders and popovers on the page are the{" "}
        <code>means</code> theme's light values. Content in a portal (popovers, menus, tooltips) leaves the page, so give it{" "}
        <code>data-wm-theme="paper"</code> as well.
      </p>
      <Sheet />
    </main>
  );
}

const style = (element: Element) => getComputedStyle(element);
const get = (root: ParentNode, id: string) => root.querySelector(`[data-testid="${id}"]`)!;

const meta: Meta = { title: "Paper", render: () => <Paper /> };
export default meta;

export const InTheChosenTheme: StoryObj = {
  name: "Paper",
  play: async ({ canvasElement }) => {
    const sheet = get(canvasElement, "sheet");
    await expect(style(sheet).backgroundColor).toBe("rgb(255, 255, 255)");
    await expect(style(sheet).color).toBe("rgb(0, 0, 0)");
    await expect(style(sheet).fontFamily).toMatch(/^Helvetica, Arial/);
    await expect(style(sheet).fontSize).toBe("12px");
    await expect(style(sheet).colorScheme).toBe("light");
    // means light underneath: the placeholder, the accent and the ring.
    await expect(style(get(canvasElement, "placeholder")).color).toBe("rgb(110, 110, 115)");
    await expect(style(get(canvasElement, "chosen")).backgroundColor).toBe("rgb(233, 242, 253)");
    await expect(style(get(canvasElement, "chosen")).outlineColor).toBe("rgb(0, 113, 227)");
    await expect(style(get(canvasElement, "highlight")).backgroundColor).toBe("rgb(255, 244, 214)");
    const tools = get(canvasElement.ownerDocument, "tools");
    await expect(style(tools).backgroundColor).toBe("rgb(255, 255, 255)");
  },
};

// The sheet in a dark interface: the canvas is dark, the paper isn't.
export const InADarkInterface: StoryObj = {
  name: "In a dark interface",
  globals: { theme: "means", appearance: "dark" },
  play: async ({ canvasElement }) => {
    await expect(style(canvasElement.ownerDocument.body).backgroundColor).not.toBe("rgb(255, 255, 255)");
    const sheet = get(canvasElement, "sheet");
    await expect(style(sheet).backgroundColor).toBe("rgb(255, 255, 255)");
    await expect(style(sheet).color).toBe("rgb(0, 0, 0)");
    await expect(style(sheet).colorScheme).toBe("light");
    await expect(style(get(canvasElement.ownerDocument, "tools")).backgroundColor).toBe("rgb(255, 255, 255)");
  },
};
