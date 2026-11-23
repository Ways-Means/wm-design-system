import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor } from "storybook/test";
import { Button, Field, Input, Popover, PopoverContent, PopoverTrigger } from "@ways-means/ui";

const meta = {
  title: "Components/Popover",
  component: PopoverContent,
  parameters: { layout: "padded" },
  args: { align: "start" },
  render: (args) => (
    <Popover>
      <PopoverTrigger asChild>
        <Button>Rate…</Button>
      </PopoverTrigger>
      <PopoverContent {...args} aria-label="Day rate">
        <div className="grid gap-3">
          <Field label="Day rate" hint="Before fringes.">
            <Input inputMode="decimal" defaultValue="950.00" />
          </Field>
          <Field label="Days">
            <Input inputMode="numeric" defaultValue="5" />
          </Field>
        </div>
      </PopoverContent>
    </Popover>
  ),
} satisfies Meta<typeof PopoverContent>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The content's edge: a 1px border in the border role, or none. */
const edgeOf = (el: Element) => {
  const style = getComputedStyle(el);
  return { width: style.borderTopWidth, color: style.borderTopColor };
};
const borderRole = () => {
  const probe = document.createElement("div");
  probe.style.color = "var(--wm-border)";
  document.body.append(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return color;
};

export const Default: Story = {
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("button", { name: "Rate…" });
    await userEvent.click(trigger);
    const panel = await screen.findByRole("dialog", { name: "Day rate" });
    await expect(edgeOf(panel).width).toBe("0px");
    await waitFor(() => expect(panel).toContainElement(document.activeElement as HTMLElement));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await expect(trigger).toHaveFocus();
  },
};

export const Bordered: Story = {
  args: { bordered: true },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Rate…" }));
    const panel = await screen.findByRole("dialog", { name: "Day rate" });
    await expect(edgeOf(panel)).toEqual({ width: "1px", color: borderRole() });
    await userEvent.keyboard("{Escape}");
  },
};
