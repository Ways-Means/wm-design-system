import type { Meta, StoryObj } from "@storybook/react-vite";
import { Kbd, KbdGroup, Text } from "@ways-means/ui";

const meta = {
  title: "Components/Kbd",
  component: Kbd,
  parameters: { layout: "padded" },
  args: { children: "⌘S" },
} satisfies Meta<typeof Kbd>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const InAMenuItem: Story = {
  name: "In a menu item",
  render: () => (
    <div className="flex w-56 items-center justify-between">
      <Text>Save a copy</Text>
      <KbdGroup>
        <Kbd>⇧</Kbd>
        <Kbd>⌘S</Kbd>
      </KbdGroup>
    </div>
  ),
};
