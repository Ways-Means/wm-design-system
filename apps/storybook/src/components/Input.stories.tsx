import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";
import { Input } from "@ways-means/ui";

const meta = {
  title: "Components/Input",
  component: Input,
  parameters: { layout: "padded" },
  args: { "aria-label": "Vendor", placeholder: "Acme Lighting" },
  decorators: [(Story) => <div className="max-w-80"><Story /></div>],
} satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox", { name: "Vendor" });
    await userEvent.type(input, "Northbound Grip");
    await expect(input).toHaveValue("Northbound Grip");
  },
};

export const Filled: Story = { args: { defaultValue: "Northbound Grip" } };

export const Invalid: Story = { args: { defaultValue: "N/A", "aria-invalid": true } };

export const Disabled: Story = { args: { defaultValue: "Locked by the producer", disabled: true } };

export const NumberInput: Story = {
  name: "Number", args: { "aria-label": "Rate", type: "number", defaultValue: 650, inputMode: "decimal" } };
