import type { Meta, StoryObj } from "@storybook/react-vite";
import { Text } from "@ways-means/ui";

const meta = {
  title: "Components/Text",
  component: Text,
  parameters: { layout: "padded" },
  args: { children: "Every cost recorded against the job, by category." },
} satisfies Meta<typeof Text>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Body: Story = {};

export const Hint: Story = { args: { variant: "hint", children: "Not kept on this device." } };

export const Label: Story = { args: { variant: "label", children: "Variance against" } };

export const AsAParagraph: Story = {
  name: "As a paragraph",
  render: (args) => (
    <Text {...args} variant="hint" asChild>
      <p>1 recorded cost is not assigned to a line. It counts in the grand total, but in no section until assigned.</p>
    </Text>
  ),
};
