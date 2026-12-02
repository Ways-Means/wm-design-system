import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, userEvent, waitFor } from "storybook/test";
import { ToggleGroup, ToggleGroupItem } from "@ways-means/ui";

// History's "Compare by": one of two modes, always one chosen.
function CompareBy(props: { size?: "md" | "sm" }) {
  const [by, setBy] = useState("sections");
  return (
    <div className="grid gap-3">
      <ToggleGroup type="single" aria-label="Compare by" size={props.size} value={by} onValueChange={setBy}>
        <ToggleGroupItem value="sections">By section</ToggleGroupItem>
        <ToggleGroupItem value="lines">By line</ToggleGroupItem>
      </ToggleGroup>
      <button type="button" className="w-fit">After</button>
    </div>
  );
}

const meta = {
  title: "Components/ToggleGroup",
  component: ToggleGroup,
  parameters: { layout: "padded" },
  args: { type: "single" },
  render: () => <CompareBy />,
} satisfies Meta<typeof ToggleGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("radiogroup", { name: "Compare by" })).toBeVisible();
    const sections = canvas.getByRole("radio", { name: "By section" });
    const lines = canvas.getByRole("radio", { name: "By line" });
    await expect(sections).toHaveAttribute("aria-checked", "true");
    await userEvent.click(lines);
    await expect(lines).toHaveAttribute("aria-checked", "true");
    await expect(sections).toHaveAttribute("aria-checked", "false");
    // Choosing it again keeps it chosen: the group can't be emptied.
    await userEvent.click(lines);
    await expect(lines).toHaveAttribute("aria-checked", "true");
    // The arrow keys move focus; Space chooses. One Tab leaves the group.
    await userEvent.keyboard("{ArrowLeft>}");
    await waitFor(() => expect(sections).toHaveFocus());
    await userEvent.keyboard("{/ArrowLeft}");
    await userEvent.keyboard(" ");
    await expect(sections).toHaveAttribute("aria-checked", "true");
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "After" })).toHaveFocus();
  },
};

// Without a value from the app, the group still can't be emptied.
export const Uncontrolled: Story = {
  render: () => (
    <ToggleGroup type="single" aria-label="Arrangement of windows" defaultValue="stacked">
      <ToggleGroupItem value="stacked">Stacked</ToggleGroupItem>
      <ToggleGroupItem value="side">Side by side</ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvas }) => {
    const stacked = canvas.getByRole("radio", { name: "Stacked" });
    await userEvent.click(stacked);
    await expect(stacked).toHaveAttribute("aria-checked", "true");
  },
};

export const Small: Story = { render: () => <CompareBy size="sm" /> };

// A text editor's styles: each on or off, in Toggle's look.
export const Multiple: Story = {
  name: "Several at once",
  render: () => (
    <ToggleGroup type="multiple" variant="ghost" aria-label="Text style" defaultValue={["italic"]}>
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvas }) => {
    // Radix makes a multiple group a toolbar; ours is a group.
    await expect(canvas.getByRole("group", { name: "Text style" })).toBeInTheDocument();
    await expect(canvas.queryByRole("toolbar")).toBeNull();
    const bold = canvas.getByRole("button", { name: "Bold" });
    const italic = canvas.getByRole("button", { name: "Italic" });
    await userEvent.click(bold);
    await expect(bold).toHaveAttribute("aria-pressed", "true");
    await expect(italic).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(bold);
    await expect(bold).toHaveAttribute("aria-pressed", "false");
    await expect(italic).toHaveAttribute("aria-pressed", "true");
  },
};

export const Ghost: Story = {
  name: "Ghost, one of several",
  render: () => (
    <ToggleGroup type="single" variant="ghost" size="sm" aria-label="Align" defaultValue="left">
      <ToggleGroupItem value="left">Left</ToggleGroupItem>
      <ToggleGroupItem value="center">Centre</ToggleGroupItem>
      <ToggleGroupItem value="right">Right</ToggleGroupItem>
    </ToggleGroup>
  ),
};
