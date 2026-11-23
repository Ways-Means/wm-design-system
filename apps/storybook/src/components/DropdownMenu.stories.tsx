import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fn, screen, userEvent, waitFor } from "storybook/test";
import { EllipsisIcon } from "lucide-react";
import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@ways-means/ui";

const meta = {
  title: "Components/DropdownMenu",
  component: DropdownMenuItem,
  parameters: { layout: "padded" },
  args: { onSelect: fn() },
  render: (args, { parameters }) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="icon-sm" variant="ghost" aria-label="Line 11 actions">
          <EllipsisIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent bordered={parameters.bordered}>
        <DropdownMenuItem {...args}>
          Duplicate line<DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>Insert line above</DropdownMenuItem>
        <DropdownMenuItem>Insert line below</DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Move to section</DropdownMenuSubTrigger>
          <DropdownMenuSubContent bordered={parameters.bordered}>
            <DropdownMenuItem>A Pre-Pro & Wrap Crew</DropdownMenuItem>
            <DropdownMenuItem>B Shooting Crew</DropdownMenuItem>
            <DropdownMenuItem>D Location Expenses</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          Delete line<DropdownMenuShortcut>⌫</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
} satisfies Meta<typeof DropdownMenuItem>;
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
  play: async ({ canvas, args }) => {
    const trigger = canvas.getByRole("button", { name: "Line 11 actions" });
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    const menu = await screen.findByRole("menu");
    await expect(edgeOf(menu).width).toBe("0px");
    await waitFor(() => expect(screen.getByRole("menuitem", { name: /Duplicate line/ })).toHaveFocus());
    // Arrow keys move; the submenu opens with the right arrow.
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}{ArrowRight}");
    await waitFor(() => expect(screen.getByRole("menuitem", { name: "A Pre-Pro & Wrap Crew" })).toHaveFocus());
    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(() => expect(screen.getByRole("menuitem", { name: "Move to section" })).toHaveFocus());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(menu).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
    // Choosing an item runs it and closes the menu.
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole("menuitem", { name: /Duplicate line/ }));
    await expect(args.onSelect).toHaveBeenCalledOnce();
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  },
};

function ChecksAndChoices() {
  const [empty, setEmpty] = useState(false);
  const [layout, setLayout] = useState("stacked");
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>View</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuCheckboxItem checked={empty} onCheckedChange={setEmpty}>
          Hide empty lines
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Scenarios</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={layout} onValueChange={setLayout}>
          <DropdownMenuRadioItem value="stacked">Stacked</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="side">Side by side</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export const ChecksAndChoicesStory: Story = {
  name: "Checks and choices",
  render: () => <ChecksAndChoices />,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "View" }));
    const check = await screen.findByRole("menuitemcheckbox", { name: "Hide empty lines" });
    await expect(check).not.toBeChecked();
    await userEvent.click(check);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    await userEvent.click(await canvas.findByRole("button", { name: "View" }));
    await expect(await screen.findByRole("menuitemcheckbox", { name: "Hide empty lines" })).toBeChecked();
    await expect(screen.getByRole("menuitemradio", { name: "Stacked" })).toBeChecked();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  },
};

export const InAClippedBox: Story = {
  name: "Inside a box that clips",
  render: (args, context) => (
    <div className="h-16 w-64 overflow-hidden rounded-control border border-border p-2">
      {meta.render(args, context)}
    </div>
  ),
  play: async ({ canvas, canvasElement }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Line 11 actions" }));
    const menu = await screen.findByRole("menu");
    // The menu is in a portal, so the box doesn't clip it: its last item is
    // the topmost thing at its own position.
    await expect(canvasElement.contains(menu)).toBe(false);
    const last = screen.getByRole("menuitem", { name: /Delete line/ });
    const box = last.getBoundingClientRect();
    await expect(last.contains(document.elementFromPoint(box.left + 8, box.top + box.height / 2))).toBe(true);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  },
};

export const Bordered: Story = {
  name: "Bordered",
  parameters: { bordered: true },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Line 11 actions" }));
    const content = await screen.findByRole("menu");
    await expect(edgeOf(content)).toEqual({ width: "1px", color: borderRole() });
    await userEvent.keyboard("{Escape}");
  },
};
