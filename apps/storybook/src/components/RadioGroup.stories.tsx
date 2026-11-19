import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, userEvent, waitFor } from "storybook/test";
import { Label, RadioGroup, RadioGroupItem } from "@ways-means/ui";

function OpenAs(props: { orientation?: "vertical" | "horizontal"; withDisabled?: boolean }) {
  const [how, setHow] = useState("new");
  return (
    <div className="grid gap-3">
      <RadioGroup aria-label="This Showbiz file" value={how} onValueChange={setHow} orientation={props.orientation}>
        <Label className="flex items-center gap-2">
          <RadioGroupItem value="new" />
          Open as a new budget
        </Label>
        <Label className="flex items-center gap-2">
          <RadioGroupItem value="into" />
          Bring into "Tandem Bikes Full Circle"
        </Label>
        {props.withDisabled && (
          <Label className="flex items-center gap-2">
            <RadioGroupItem value="none" disabled />
            Keep it for later
          </Label>
        )}
      </RadioGroup>
      <button type="button" className="w-fit">After</button>
    </div>
  );
}

const meta = {
  title: "Components/RadioGroup",
  component: RadioGroup,
  parameters: { layout: "padded" },
  render: (args) => <OpenAs orientation={args.orientation} />,
} satisfies Meta<typeof RadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const first = canvas.getByRole("radio", { name: "Open as a new budget" });
    const second = canvas.getByRole("radio", { name: /Bring into/ });
    await expect(first).toBeChecked();
    // A click on the label chooses.
    await userEvent.click(canvas.getByText(/Bring into/));
    await expect(second).toBeChecked();
    // The arrow keys move and choose. Radix moves focus a moment after the
    // key goes down and chooses only while it is still down, as when a
    // person presses it, so the key is held.
    second.focus();
    await userEvent.keyboard("{ArrowUp>}");
    await waitFor(() => expect(first).toHaveFocus());
    await userEvent.keyboard("{/ArrowUp}");
    await expect(first).toBeChecked();
    await expect(first).toHaveFocus();
    // One Tab leaves the group.
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "After" })).toHaveFocus();
  },
};

export const Horizontal: Story = { args: { orientation: "horizontal" } };

export const WithADisabledChoice: Story = {
  name: "With a disabled choice",
  render: () => <OpenAs withDisabled />,
  // A disabled control's text is exempt from contrast (WCAG 1.4.3), but axe
  // can't tell the dimmed label belongs to a disabled radio.
  parameters: { a11y: { config: { rules: [{ id: "color-contrast", enabled: false }] } } },
};
