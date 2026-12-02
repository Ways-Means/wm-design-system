import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Button, Empty } from "@ways-means/ui";

const meta = {
  title: "Components/Empty",
  component: Empty,
  parameters: { layout: "padded" },
  render: () => (
    <Empty>
      No contacts yet. Add one with{" "}
      <Button variant="link" className="text-[length:inherit]">
        New contact
      </Button>
      , or import a list.
    </Empty>
  ),
} satisfies Meta<typeof Empty>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// Purchase orders with none yet: the cell spans the table's row.
export const InATable: Story = {
  name: "In a table",
  render: () => (
    <table className="w-full border-collapse">
      <thead>
        <tr className="text-left">
          <th>Number</th>
          <th>Vendor</th>
          <th className="text-right">Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <Empty asChild>
            <td colSpan={3}>No purchase orders yet. Choose "New purchase order" to raise the first one.</td>
          </Empty>
        </tr>
      </tbody>
    </table>
  ),
  play: async ({ canvas }) => {
    const cell = canvas.getByRole("cell");
    await expect(cell).toHaveAttribute("colspan", "3");
    await expect(cell).toHaveAttribute("data-slot", "empty");
  },
};
