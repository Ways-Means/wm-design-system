import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor } from "storybook/test";
import {
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Field,
  Input,
  NativeSelect,
  NativeSelectOption,
} from "@ways-means/ui";

const meta = {
  title: "Components/Dialog",
  component: DialogContent,
  parameters: { layout: "padded" },
  args: { size: "md" },
  render: (args) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Share…</Button>
      </DialogTrigger>
      <DialogContent {...args}>
        <DialogHeader>
          <DialogTitle>Share Harbor Coffee "First Light"</DialogTitle>
          <DialogDescription>Only the people listed here can open this budget, and admins of The Means.</DialogDescription>
        </DialogHeader>
        <DialogBody className="grid gap-3">
          <Field label="Email">
            <Input type="email" placeholder="name@example.com" />
          </Field>
          <Field label="Access">
            <NativeSelect defaultValue="edit">
              <NativeSelectOption value="edit">Can edit</NativeSelectOption>
              <NativeSelectOption value="view">Can view</NativeSelectOption>
            </NativeSelect>
          </Field>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Cancel</Button>
          </DialogClose>
          <Button variant="primary">Share</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
} satisfies Meta<typeof DialogContent>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("button", { name: "Share…" });
    // Opens from the keyboard, and focus moves in.
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    const dialog = await screen.findByRole("dialog", { name: 'Share Harbor Coffee "First Light"' });
    await expect(dialog).toHaveAccessibleDescription(
      "Only the people listed here can open this budget, and admins of The Means.",
    );
    await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement));
    // Tab stays inside.
    for (let i = 0; i < 6; i++) {
      await userEvent.tab();
      await expect(dialog).toContainElement(document.activeElement as HTMLElement);
    }
    // Escape closes, and focus goes back to the trigger.
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await expect(trigger).toHaveFocus();
  },
};

export const Small: Story = { args: { size: "sm" } };

export const Large: Story = { args: { size: "lg" } };

export const WithCloseButton: Story = {
  name: "With a close button",
  args: { showCloseButton: true },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Share…" }));
    await userEvent.click(await screen.findByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  },
};

export const MenuInside: Story = {
  name: "A menu inside",
  render: (args) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Edit line…</Button>
      </DialogTrigger>
      <DialogContent {...args}>
        <DialogHeader>
          <DialogTitle>Line 11, Production Coordinator</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button>More</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Duplicate line</DropdownMenuItem>
              <DropdownMenuItem variant="destructive">Delete line</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Done</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("button", { name: "Edit line…" });
    await userEvent.click(trigger);
    const dialog = await screen.findByRole("dialog");
    await userEvent.click(screen.getByRole("button", { name: "More" }));
    await screen.findByRole("menu");
    // Escape closes the menu only.
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    await expect(dialog).toHaveAttribute("data-state", "open");
    // A second Escape closes the dialog.
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await expect(trigger).toHaveFocus();
  },
};
