import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";
import { Checkbox, Field } from "@ways-means/ui";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  parameters: { layout: "padded" },
  args: { "aria-label": "Hide empty lines" },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const box = canvas.getByRole("checkbox", { name: "Hide empty lines" });
    await expect(box).not.toBeChecked();
    await userEvent.click(box);
    await expect(box).toBeChecked();
    await userEvent.keyboard(" ");
    await expect(box).not.toBeChecked();
  },
};

export const Checked: Story = { args: { defaultChecked: true } };

export const Disabled: Story = { args: { defaultChecked: true, disabled: true } };

export const WithLabel: Story = {
  name: "With a label",
  render: () => (
    <Field label="Hide empty lines" orientation="horizontal" hint="Lines with no amount in any scenario.">
      <Checkbox />
    </Field>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByText("Hide empty lines"));
    await expect(canvas.getByRole("checkbox", { name: "Hide empty lines" })).toBeChecked();
  },
};
