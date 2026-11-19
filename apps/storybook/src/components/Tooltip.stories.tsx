import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor } from "storybook/test";
import { LockIcon } from "lucide-react";
import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@ways-means/ui";

const meta = {
  title: "Components/Tooltip",
  component: TooltipContent,
  parameters: { layout: "centered" },
  args: { children: "Lock this scenario" },
  render: (args) => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button size="icon-sm" variant="ghost" aria-label="Lock this scenario">
          <LockIcon />
        </Button>
      </TooltipTrigger>
      <TooltipContent {...args} />
    </Tooltip>
  ),
} satisfies Meta<typeof TooltipContent>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Lock this scenario" });
    // Keyboard focus shows it too.
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await expect(await screen.findByRole("tooltip")).toHaveTextContent("Lock this scenario");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
  },
};
