import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent } from "storybook/test";
import { PlusIcon, XIcon } from "lucide-react";
import { Button } from "@ways-means/ui";

const meta = {
  title: "Components/Button",
  component: Button,
  parameters: { layout: "padded" },
  args: { children: "Save draft", onClick: fn() },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save draft" }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const Primary: Story = { args: { variant: "primary", children: "Send to client" } };

export const Destructive: Story = { args: { variant: "destructive", children: "Delete budget" } };

export const Ghost: Story = { args: { variant: "ghost", children: "Show details" } };

export const Link: Story = { args: { variant: "link", children: "See every version" } };

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-2">
      <Button {...args} size="md">Medium (28px)</Button>
      <Button {...args} size="sm">Small (22px)</Button>
      <Button {...args} size="xs">Extra small (20px)</Button>
    </div>
  ),
};

export const IconOnly: Story = {
  name: "Icon only",
  render: (args) => (
    <div className="flex items-center gap-2">
      <Button {...args} size="icon" aria-label="Add a line"><PlusIcon /></Button>
      <Button {...args} size="icon-sm" variant="ghost" aria-label="Close"><XIcon /></Button>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Add a line" })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Close" })).toBeVisible();
  },
};

export const WithIcon: Story = {
  name: "With an icon",
  args: { variant: "primary" },
  render: (args) => <Button {...args}><PlusIcon />New budget</Button>,
};

export const Disabled: Story = {
  args: { variant: "primary", disabled: true, children: "Send to client" },
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: "Send to client" });
    await expect(button).toBeDisabled();
    await userEvent.click(button, { pointerEventsCheck: 0 });
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const AsALink: Story = {
  name: "As a link",
  render: (args) => (
    <Button {...args} asChild>
      <a href="#versions">Open the bid letter</a>
    </Button>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Open the bid letter" })).toHaveAttribute("href", "#versions");
  },
};

export const OnePrimaryPerPlace: Story = {
  name: "One primary per place",
  render: () => (
    <div className="flex items-center gap-2">
      <Button variant="link">Cancel</Button>
      <Button>Save draft</Button>
      <Button variant="primary">Send to client</Button>
    </div>
  ),
};
