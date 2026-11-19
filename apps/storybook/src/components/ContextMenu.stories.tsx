import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fireEvent, fn, screen, userEvent, waitFor } from "storybook/test";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@ways-means/ui";

const meta = {
  title: "Components/ContextMenu",
  component: ContextMenuItem,
  parameters: { layout: "padded" },
  args: { onSelect: fn() },
  render: (args) => (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <div
          tabIndex={0}
          className="flex h-control-md w-96 items-center justify-between rounded-control border border-border bg-card px-3 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span>11 Production Coordinator</span>
          <span className="font-mono tabular-nums">4,750.00</span>
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem {...args}>
          Duplicate line<ContextMenuShortcut>⌘D</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>Insert line above</ContextMenuItem>
        <ContextMenuItem>Insert line below</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete line</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
} satisfies Meta<typeof ContextMenuItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, args }) => {
    const row = canvas.getByText("11 Production Coordinator").parentElement as HTMLElement;
    await userEvent.pointer({ keys: "[MouseRight]", target: row });
    const menu = await screen.findByRole("menu");
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(args.onSelect).toHaveBeenCalledOnce();
    await waitFor(() => expect(menu).not.toBeInTheDocument());
    // From the keyboard, the browser sends the same contextmenu event
    // (the menu key or Shift+F10) to the focused row.
    row.focus();
    fireEvent.contextMenu(row);
    await screen.findByRole("menu");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  },
};
