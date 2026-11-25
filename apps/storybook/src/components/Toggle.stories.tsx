import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";
import { Toggle } from "@ways-means/ui";

const meta = {
  title: "Components/Toggle",
  component: Toggle,
  parameters: { layout: "padded" },
  args: { children: "Bold" },
} satisfies Meta<typeof Toggle>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const bold = canvas.getByRole("button", { name: "Bold" });
    await expect(bold).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(bold);
    await expect(bold).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(bold).toHaveAttribute("aria-pressed", "false");
  },
};

export const On: Story = { args: { defaultPressed: true } };

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Toggle size="md" defaultPressed>Bold</Toggle>
      <Toggle size="sm">Bold</Toggle>
      <Toggle size="xs">Bold</Toggle>
      <Toggle size="icon" aria-label="Bold" defaultPressed>
        <b>B</b>
      </Toggle>
      <Toggle size="icon-sm" aria-label="Italic">
        <i>I</i>
      </Toggle>
    </div>
  ),
};
