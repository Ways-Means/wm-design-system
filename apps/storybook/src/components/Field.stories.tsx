import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Field, Input, NativeSelect, NativeSelectOption } from "@ways-means/ui";

const meta = {
  title: "Components/Field",
  component: Field,
  parameters: { layout: "padded" },
  args: { label: "Vendor", children: <Input placeholder="Acme Lighting" /> },
  decorators: [(Story) => <div className="max-w-80"><Story /></div>],
} satisfies Meta<typeof Field>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHint: Story = {
  name: "With a hint",
  args: { hint: "As it appears on the invoice." },
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox", { name: "Vendor" });
    await expect(input).toHaveAccessibleDescription("As it appears on the invoice.");
  },
};

export const WithError: Story = {
  name: "With an error",
  args: {
    hint: "As it appears on the invoice.",
    error: "Add the vendor so the purchase order can be sent.",
    children: <Input defaultValue="" />,
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox", { name: "Vendor" });
    await expect(input).toBeInvalid();
    await expect(input).toHaveAccessibleDescription(
      "As it appears on the invoice. Add the vendor so the purchase order can be sent.",
    );
  },
};

export const WithASelect: Story = {
  name: "With a select",
  args: {
    label: "Variance against",
    hint: "The scenario the figures are compared with.",
    children: (
      <NativeSelect defaultValue="actual">
        <NativeSelectOption value="none">None</NativeSelectOption>
        <NativeSelectOption value="actual">Actual</NativeSelectOption>
      </NativeSelect>
    ),
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox", { name: "Variance against" })).toHaveAccessibleDescription(
      "The scenario the figures are compared with.",
    );
  },
};
