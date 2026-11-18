import type { Meta, StoryObj } from "@storybook/react-vite";
import { Num, Text } from "@ways-means/ui";

const meta = {
  title: "Components/Num",
  component: Num,
  parameters: { layout: "padded" },
  args: { children: "42,037.86" },
} satisfies Meta<typeof Num>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OverAndUnder: Story = {
  name: "Over and under",
  render: () => (
    <div className="flex gap-6">
      <Num tone="over">+2,214.50</Num>
      <Num tone="under">−918.00</Num>
    </div>
  ),
};

export const InAColumn: Story = {
  name: "In a column",
  render: () => (
    <div className="grid w-72 grid-cols-[1fr_auto] gap-x-6 gap-y-1">
      <Text>Pre-pro and wrap crew</Text>
      <Num>10,790.00</Num>
      <Text>Shooting crew</Text>
      <Num>5,647.00</Num>
      <Text>Location expenses</Text>
      <Num>2,600.00</Num>
      <Text variant="label">Production total</Text>
      <Num tone="over">42,037.86</Num>
    </div>
  ),
};
