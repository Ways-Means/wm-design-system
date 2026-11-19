import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";
import { Field, Textarea } from "@ways-means/ui";

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  parameters: { layout: "padded" },
  args: { "aria-label": "Billing address", placeholder: "Street\nCity, State ZIP", rows: 3 },
  decorators: [(Story) => <div className="max-w-80"><Story /></div>],
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const InAField: Story = {
  name: "In a field",
  render: (args) => (
    <Field label="Billing address" hint="A line to a line. Shown on the title page and the bid letter.">
      <Textarea {...args} aria-label={undefined} />
    </Field>
  ),
  play: async ({ canvas }) => {
    const box = canvas.getByRole("textbox", { name: "Billing address" });
    await expect(box).toHaveAccessibleDescription("A line to a line. Shown on the title page and the bid letter.");
    await userEvent.type(box, "2828 Newell St{Enter}Los Angeles, CA 90039");
    await expect(box).toHaveValue("2828 Newell St\nLos Angeles, CA 90039");
  },
};

export const Invalid: Story = { args: { "aria-invalid": true, defaultValue: "2828 Newell St" } };

export const Disabled: Story = { args: { disabled: true, defaultValue: "2828 Newell St\nLos Angeles, CA 90039" } };
