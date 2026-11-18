import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, badgeCategories } from "@ways-means/ui";

const meta = {
  title: "Components/Badge",
  component: Badge,
  parameters: { layout: "padded" },
  args: { children: "Draft" },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};

export const Tones: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge tone="neutral">Draft</Badge>
      <Badge tone="accent">Editing</Badge>
      <Badge tone="warn">Example data</Badge>
      <Badge tone="good">Paid</Badge>
      <Badge tone="destructive">Over budget</Badge>
    </div>
  ),
};

const categoryNames: Record<string, string> = {
  invoice: "Invoice",
  timecard: "Timecard",
  expense: "Expense",
  check: "Check",
  "petty-cash": "Petty cash",
  "credit-card": "Credit card",
  eft: "EFT",
  projection: "Projection",
  internal: "Internal",
};

export const CostCategories: Story = {
  name: "Cost categories",
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      {badgeCategories.map((category) => (
        <Badge key={category} category={category}>{categoryNames[category] ?? category}</Badge>
      ))}
    </div>
  ),
};
