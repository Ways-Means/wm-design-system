import type { Meta, StoryObj } from "@storybook/react-vite";
import { AArrowDown, AArrowUp } from "lucide-react";
import { expect, userEvent, waitFor } from "storybook/test";
import { Toolbar, ToolbarButton, ToolbarSeparator, ToolbarToggleGroup, ToolbarToggleItem } from "@ways-means/ui";

// The Title page's tools, on a cell of the page.
function TitlePageTools() {
  return (
    <div className="grid gap-3">
      <Toolbar aria-label="Title page tools">
        <ToolbarToggleGroup type="multiple" aria-label="Type style" defaultValue={["bold"]}>
          <ToolbarToggleItem value="bold" aria-label="Bold" className="font-bold">
            B
          </ToolbarToggleItem>
          <ToolbarToggleItem value="italic" aria-label="Italic" className="italic">
            I
          </ToolbarToggleItem>
          <ToolbarToggleItem value="underline" aria-label="Underline" className="underline">
            U
          </ToolbarToggleItem>
        </ToolbarToggleGroup>
        <ToolbarToggleGroup type="single" aria-label="Alignment" defaultValue="left">
          <ToolbarToggleItem value="left">Left</ToolbarToggleItem>
          <ToolbarToggleItem value="center">Center</ToolbarToggleItem>
          <ToolbarToggleItem value="right">Right</ToolbarToggleItem>
        </ToolbarToggleGroup>
        <ToolbarSeparator />
        <ToolbarButton variant="ghost" size="icon-sm" aria-label="Smaller type">
          <AArrowDown />
        </ToolbarButton>
        <ToolbarButton variant="ghost" size="icon-sm" aria-label="Larger type">
          <AArrowUp />
        </ToolbarButton>
      </Toolbar>
      <button type="button" className="w-fit">
        After
      </button>
    </div>
  );
}

const meta = {
  title: "Components/Toolbar",
  component: Toolbar,
  parameters: { layout: "padded" },
  args: { "aria-label": "Title page tools" },
  render: () => <TitlePageTools />,
} satisfies Meta<typeof Toolbar>;
export default meta;
type Story = StoryObj<typeof meta>;

// Radix moves focus a moment after the key goes down, so keys are held.
async function press(key: string) {
  await userEvent.keyboard(`{${key}>}`);
  await userEvent.keyboard(`{/${key}}`);
}

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("toolbar", { name: "Title page tools" })).toBeVisible();
    // Inside a toolbar, a toggle group is a group, not a toolbar or radio group of its own.
    await expect(canvas.getByRole("group", { name: "Type style" })).toBeVisible();
    await expect(canvas.getByRole("group", { name: "Alignment" })).toBeVisible();
    await expect(canvas.queryByRole("radiogroup")).toBeNull();
    const bold = canvas.getByRole("button", { name: "Bold" });
    const underline = canvas.getByRole("button", { name: "Underline" });
    await expect(bold).toHaveAttribute("aria-pressed", "true");
    // A pressed item looks pressed, as a chosen one does.
    const italic = canvas.getByRole("button", { name: "Italic" });
    await expect(getComputedStyle(bold).backgroundColor).not.toBe(getComputedStyle(italic).backgroundColor);
    const left = canvas.getByRole("radio", { name: "Left" });
    const center = canvas.getByRole("radio", { name: "Center" });
    await expect(getComputedStyle(left).backgroundColor).not.toBe(getComputedStyle(center).backgroundColor);
    // One Tab stop: Tab reaches the first tool.
    await userEvent.tab();
    await expect(bold).toHaveFocus();
    // The arrow keys cross from one group into the next.
    await press("ArrowRight");
    await press("ArrowRight");
    await waitFor(() => expect(underline).toHaveFocus());
    await press("ArrowRight");
    await waitFor(() => expect(canvas.getByRole("radio", { name: "Left" })).toHaveFocus());
    // End and Home reach the last and first tools.
    await press("End");
    await waitFor(() => expect(canvas.getByRole("button", { name: "Larger type" })).toHaveFocus());
    await press("Home");
    await waitFor(() => expect(bold).toHaveFocus());
    // One Tab leaves the toolbar.
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "After" })).toHaveFocus();
  },
};

export const SingleKeepsItsChoice: Story = {
  name: "A single group keeps its choice",
  play: async ({ canvas }) => {
    const left = canvas.getByRole("radio", { name: "Left" });
    const center = canvas.getByRole("radio", { name: "Center" });
    await userEvent.click(center);
    await expect(center).toHaveAttribute("aria-checked", "true");
    await expect(left).toHaveAttribute("aria-checked", "false");
    await userEvent.click(center);
    await expect(center).toHaveAttribute("aria-checked", "true");
  },
};

// With no cell chosen, the cell tools are all disabled: the toolbar is no Tab
// stop until one is enabled, and a disabled tool is passed over by the arrows.
export const NothingToActOn: Story = {
  name: "Disabled tools",
  render: () => (
    <div className="grid gap-3">
      <Toolbar aria-label="Tools for the chosen cells">
        <ToolbarToggleGroup type="multiple" aria-label="Type style" disabled>
          <ToolbarToggleItem value="bold" aria-label="Bold" className="font-bold">
            B
          </ToolbarToggleItem>
          <ToolbarToggleItem value="italic" aria-label="Italic" className="italic">
            I
          </ToolbarToggleItem>
        </ToolbarToggleGroup>
        <ToolbarButton variant="ghost" size="icon-sm" aria-label="Smaller type" disabled>
          <AArrowDown />
        </ToolbarButton>
      </Toolbar>
      <Toolbar aria-label="Tools for the page">
        <ToolbarToggleGroup type="single" aria-label="Alignment" defaultValue="left">
          <ToolbarToggleItem value="left">Left</ToolbarToggleItem>
          <ToolbarToggleItem value="center" disabled>
            Center
          </ToolbarToggleItem>
          <ToolbarToggleItem value="right">Right</ToolbarToggleItem>
        </ToolbarToggleGroup>
      </Toolbar>
      <button type="button" className="w-fit">
        After
      </button>
    </div>
  ),
  play: async ({ canvas }) => {
    // The first toolbar has nothing to focus, so Tab passes it.
    await userEvent.tab();
    const left = canvas.getByRole("radio", { name: "Left" });
    await expect(left).toHaveFocus();
    await expect(canvas.getByRole("toolbar", { name: "Tools for the chosen cells" })).toHaveAttribute("tabindex", "-1");
    // Right passes over the disabled Center.
    await press("ArrowRight");
    await waitFor(() => expect(canvas.getByRole("radio", { name: "Right" })).toHaveFocus());
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "After" })).toHaveFocus();
  },
};
