import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input, Label } from "@ways-means/ui";

const meta = {
  title: "Components/Label",
  component: Label,
  parameters: { layout: "padded" },
  args: { children: "Job number" },
} satisfies Meta<typeof Label>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ForAControl: Story = {
  name: "For a control",
  render: (args) => (
    <div className="grid max-w-80 gap-1">
      <Label {...args} htmlFor="job-number" />
      <Input id="job-number" defaultValue="0042" />
    </div>
  ),
};
