import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, userEvent, waitFor, within } from "storybook/test";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from "@ways-means/ui";

const meta = {
  title: "Components/AlertDialog",
  component: AlertDialogAction,
  parameters: { layout: "padded" },
  args: { variant: "destructive", children: "Delete", onClick: fn() },
  render: (args) => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Delete</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Delete Harbor Coffee "First Light"?</AlertDialogTitle>
        <AlertDialogDescription>
          It is deleted for everyone it is shared with. Admins can restore it for 30 days.
        </AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction {...args} />
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
} satisfies Meta<typeof AlertDialogAction>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, args }) => {
    const trigger = canvas.getByRole("button", { name: "Delete" });
    await userEvent.click(trigger);
    const alert = await screen.findByRole("alertdialog", { name: 'Delete Harbor Coffee "First Light"?' });
    // Cancel has focus first, so Enter does no harm.
    await waitFor(() => expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus());
    // A click on the backdrop does nothing.
    await userEvent.click(document.querySelector("[data-slot=alert-dialog-overlay]") as HTMLElement);
    await expect(alert).toHaveAttribute("data-state", "open");
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
    await expect(args.onClick).not.toHaveBeenCalled();
    await expect(trigger).toHaveFocus();
    // The action runs and closes.
    await userEvent.click(trigger);
    await userEvent.click(within(await screen.findByRole("alertdialog")).getByRole("button", { name: "Delete" }));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const NotDestructive: Story = {
  name: "When nothing is lost",
  args: { variant: "primary", children: "Send" },
  render: (args) => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button>Send to vendor</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Send PO 2609-014 to Acme Lighting?</AlertDialogTitle>
        <AlertDialogDescription>It is emailed to billing@acme.test with the PDF attached.</AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction {...args} />
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};
