import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Alert, AlertActions, AlertDescription, AlertTitle, Button } from "@ways-means/ui";

// A budget that stopped saving, as The Means says it.
function SaveFailed() {
  return (
    <Alert tone="destructive">
      <AlertDescription>
        <AlertTitle>This budget is not being saved on The Means.</AlertTitle> The connection was refused. Save a
        copy to a file to keep your work.
      </AlertDescription>
      <AlertActions>
        <Button size="sm">Save a copy</Button>
        <Button size="sm">Try again</Button>
      </AlertActions>
    </Alert>
  );
}

const meta = {
  title: "Components/Alert",
  component: Alert,
  parameters: { layout: "padded" },
  render: () => <SaveFailed />,
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const alert = canvas.getByRole("alert");
    await expect(alert).toHaveTextContent("not being saved");
    // A plain Button inside has no fill and an edge in the Alert's colour.
    const button = canvas.getByRole("button", { name: "Try again" });
    const look = getComputedStyle(button);
    await expect(look.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(look.borderTopColor).toBe(getComputedStyle(alert).color);
  },
};

export const Tones: Story = {
  render: () => (
    <div className="grid gap-3">
      <Alert tone="info">
        <AlertDescription>The rates were read from the company's rate card.</AlertDescription>
      </Alert>
      <Alert tone="warn">
        <AlertDescription>
          <AlertTitle>You are offline.</AlertTitle> Your changes are kept on this device and saved when the connection
          returns.
        </AlertDescription>
        <AlertActions>
          <Button size="sm">Try now</Button>
        </AlertActions>
      </Alert>
      <Alert tone="destructive">
        <AlertDescription>Someone else changed this budget while you were editing it.</AlertDescription>
        <AlertActions>
          <Button size="sm" variant="primary">
            Compare
          </Button>
          <Button size="sm">Dismiss</Button>
        </AlertActions>
      </Alert>
      <Alert tone="neutral">
        <AlertDescription>Nothing has been sent to the client yet.</AlertDescription>
      </Alert>
    </div>
  ),
  play: async ({ canvas }) => {
    // Destructive and warn interrupt; info and neutral are status.
    await expect(canvas.getAllByRole("alert")).toHaveLength(2);
    await expect(canvas.getAllByRole("status")).toHaveLength(2);
    // A primary Button keeps its own look.
    const compare = canvas.getByRole("button", { name: "Compare" });
    await expect(getComputedStyle(compare).backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
  },
};

// A warning that's only a note: read as status, not alert.
export const Note: Story = {
  name: "A warning that's a note",
  render: () => (
    <Alert tone="warn" role="status">
      <AlertDescription>This template's rates are from 2025.</AlertDescription>
    </Alert>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("2025");
    await expect(canvas.queryByRole("alert")).toBeNull();
  },
};

// Inside a window or dialog: rounded, no rule.
export const Inset: Story = {
  render: () => (
    <div className="w-96 rounded-panel border border-border bg-popover p-3">
      <Alert tone="warn" variant="inset">
        <AlertDescription>Two lines have no account code yet.</AlertDescription>
      </Alert>
    </div>
  ),
};
