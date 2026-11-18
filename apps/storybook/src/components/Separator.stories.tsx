import type { Meta, StoryObj } from "@storybook/react-vite";
import { Separator, Text } from "@ways-means/ui";

const meta = {
  title: "Components/Separator",
  component: Separator,
  parameters: { layout: "padded" },
} satisfies Meta<typeof Separator>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: (args) => (
    <div className="grid max-w-80 gap-2">
      <Text>Production</Text>
      <Separator {...args} />
      <Text>Post</Text>
    </div>
  ),
};

export const Vertical: Story = {
  render: (args) => (
    <div className="flex h-5 items-center gap-2">
      <Text>Costs</Text>
      <Separator {...args} orientation="vertical" />
      <Text>Purchase orders</Text>
    </div>
  ),
};
