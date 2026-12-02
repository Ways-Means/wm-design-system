import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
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
    // The menu draws above the dialog and its backdrop: each item is the
    // topmost thing at its own position.
    for (const item of screen.getAllByRole("menuitem")) {
      const box = item.getBoundingClientRect();
      await expect(item.contains(document.elementFromPoint(box.left + 8, box.top + box.height / 2))).toBe(true);
    }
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

// Opened from state, with no DialogTrigger, and removed when it closes: the
// way an app shows a dialog for something it is doing (a preview, an import).
function OpenedFromState() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Save as PDF
      </Button>
      {open && (
        <Dialog open onOpenChange={setOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>PO 2609-01 Northstar Casting.pdf</DialogTitle>
              <DialogDescription>1 page. This is what will be saved.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button>Cancel</Button>
              </DialogClose>
              <Button variant="primary">Save PDF</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}

export const FromState: Story = {
  name: "Opened from state",
  render: () => <OpenedFromState />,
  play: async ({ canvas }) => {
    const opener = canvas.getByRole("button", { name: "Save as PDF" });
    await userEvent.click(opener);
    await screen.findByRole("dialog");
    // Escape, then Cancel: either way focus goes back to what opened it.
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(opener).toHaveFocus());
    await userEvent.click(opener);
    await userEvent.click(await screen.findByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(opener).toHaveFocus());
  },
};

// New budget: the form wraps the body and footer, so Enter in a field submits it.
function NewBudget() {
  const [open, setOpen] = useState(false);
  const [created, setCreated] = useState("");
  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="primary">New budget</Button>
        </DialogTrigger>
        <DialogContent aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>New budget</DialogTitle>
          </DialogHeader>
          <form
            className="flex min-h-0 flex-1 flex-col"
            onSubmit={(e) => {
              e.preventDefault();
              setCreated(String(new FormData(e.currentTarget).get("name") || "Untitled budget"));
              setOpen(false);
            }}
          >
            <DialogBody>
              <Field label="Budget name">
                <Input name="name" placeholder="2701 Client, Project" />
              </Field>
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button">Cancel</Button>
              </DialogClose>
              <Button variant="primary" type="submit">
                Create budget
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      {created && <p>Created {created}</p>}
    </>
  );
}

export const FormInside: Story = {
  name: "Form in a dialog",
  render: () => <NewBudget />,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "New budget" }));
    const dialog = await screen.findByRole("dialog", { name: "New budget" });
    await userEvent.type(screen.getByRole("textbox", { name: "Budget name" }), "2701 Harbor Coffee{Enter}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(canvas.getByText("Created 2701 Harbor Coffee")).toBeVisible();
  },
};
