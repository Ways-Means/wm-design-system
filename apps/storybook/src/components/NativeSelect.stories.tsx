import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "@ways-means/ui";

const meta = {
  title: "Components/NativeSelect",
  component: NativeSelect,
  parameters: { layout: "padded" },
  args: { "aria-label": "Variance against", defaultValue: "actual" },
  render: (args) => (
    <NativeSelect {...args}>
      <NativeSelectOption value="none">None</NativeSelectOption>
      <NativeSelectOption value="2-day">2 Day Shoot</NativeSelectOption>
      <NativeSelectOption value="post">Post</NativeSelectOption>
      <NativeSelectOption value="actual">Actual</NativeSelectOption>
    </NativeSelect>
  ),
} satisfies Meta<typeof NativeSelect>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const select = canvas.getByRole("combobox", { name: "Variance against" });
    await userEvent.selectOptions(select, "post");
    await expect(select).toHaveValue("post");
  },
};

export const Grouped: Story = {
  render: (args) => (
    <NativeSelect {...args} aria-label="Category" defaultValue="timecard">
      <NativeSelectOptGroup label="Paid">
        <NativeSelectOption value="invoice">Invoice</NativeSelectOption>
        <NativeSelectOption value="timecard">Timecard</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Planned">
        <NativeSelectOption value="projection">Projection</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  ),
};

export const Invalid: Story = { args: { "aria-invalid": true } };

export const Disabled: Story = { args: { disabled: true } };
