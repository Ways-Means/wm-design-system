import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fireEvent, userEvent, waitFor } from "storybook/test";
import { Panel, PanelBody, PanelHeader, PanelTitle, ResizeHandle } from "@ways-means/ui";

// The panels docked on the right of the budget: the edge is dragged left to widen them.
function DockEdge() {
  const [width, setWidth] = useState(300);
  const [kept, setKept] = useState<number[]>([]);
  return (
    <div className="flex h-64 rounded-panel border border-border">
      <div className="flex-1 p-3 text-muted-foreground">The budget</div>
      <ResizeHandle
        aria-label="Width of the panels on the right"
        value={width}
        min={220}
        max={320}
        defaultValue={260}
        reverse
        onValueChange={setWidth}
        onValueCommit={(w) => setKept((k) => [...k, w])}
      />
      <Panel style={{ width }} className="border-l border-border">
        <PanelHeader>
          <PanelTitle>Fringes</PanelTitle>
        </PanelHeader>
        <PanelBody className="px-4 py-2">
          <span data-testid="kept">{kept.join(",")}</span>
        </PanelBody>
      </Panel>
    </div>
  );
}

const meta = {
  title: "Components/ResizeHandle",
  component: ResizeHandle,
  parameters: { layout: "padded" },
  args: { "aria-label": "Width of the panels on the right", value: 300, min: 220, max: 320 },
  render: () => <DockEdge />,
} satisfies Meta<typeof ResizeHandle>;
export default meta;
type Story = StoryObj<typeof meta>;

/** A pointer drag along the handle's axis, from x (or y) 100. */
function drag(handle: HTMLElement, by: number, axis: "x" | "y" = "x") {
  const at = (n: number) => (axis === "x" ? { clientX: n, clientY: 0 } : { clientX: 0, clientY: n });
  fireEvent.pointerDown(handle, { button: 0, pointerId: 1, ...at(100) });
  for (let step = 1; step <= 4; step++) fireEvent.pointerMove(handle, { pointerId: 1, ...at(100 + (by * step) / 4) });
  fireEvent.pointerUp(handle, { pointerId: 1, ...at(100 + by) });
}

export const Default: Story = {
  name: "Dock edge",
  play: async ({ canvas, step }) => {
    const handle = canvas.getByRole("separator", { name: "Width of the panels on the right" });
    await expect(handle).toHaveAttribute("aria-orientation", "vertical");
    await expect(handle).toHaveAttribute("aria-valuemin", "220");
    await expect(handle).toHaveAttribute("aria-valuemax", "320");
    await expect(handle).toHaveAttribute("aria-valuenow", "300");
    await step("A drag past the limit stops at it, and is kept once", async () => {
      // Reversed: moving left widens.
      drag(handle, -40);
      await waitFor(() => expect(handle).toHaveAttribute("aria-valuenow", "320"));
      await expect(canvas.getByTestId("kept")).toHaveTextContent(/^320$/);
      await expect(document.documentElement).not.toHaveAttribute("data-wm-resizing");
    });
    await step("The keyboard", async () => {
      await userEvent.tab();
      await expect(handle).toHaveFocus();
      await userEvent.keyboard("{ArrowRight}");
      await expect(handle).toHaveAttribute("aria-valuenow", "312");
      await userEvent.keyboard("{Shift>}{ArrowRight}{/Shift}");
      await expect(handle).toHaveAttribute("aria-valuenow", "280");
      await userEvent.keyboard("{Home}");
      await expect(handle).toHaveAttribute("aria-valuenow", "220");
      await userEvent.keyboard("{Enter}");
      await expect(handle).toHaveAttribute("aria-valuenow", "260");
      // The other axis's arrows are left alone.
      await userEvent.keyboard("{ArrowDown}");
      await expect(handle).toHaveAttribute("aria-valuenow", "260");
    });
  },
};

// Two columns of windows sharing the row by weight: the handle reports the left one's.
function Divider() {
  const [left, setLeft] = useState(1);
  const total = 2;
  const rowWidth = 200;
  return (
    <div className="flex h-40" style={{ width: rowWidth }}>
      <div className="rounded-panel border border-border p-2" style={{ flex: left }}>
        Budget
      </div>
      <ResizeHandle
        aria-label="Width of the windows on either side"
        className="-mx-1.5"
        value={left}
        min={0.3}
        max={1.7}
        step={0.08}
        scale={total / rowWidth}
        defaultValue={1}
        onValueChange={setLeft}
      />
      <div className="rounded-panel border border-border p-2" style={{ flex: total - left }}>
        Proposal
      </div>
    </div>
  );
}

export const BetweenColumns: Story = {
  name: "Between columns, by weight",
  render: () => <Divider />,
  play: async ({ canvas }) => {
    const handle = canvas.getByRole("separator", { name: "Width of the windows on either side" });
    // 2 units across 200px: 20px is 0.2.
    drag(handle, 20);
    await waitFor(() => expect(Number(handle.getAttribute("aria-valuenow"))).toBeCloseTo(1.2));
    await userEvent.dblClick(handle);
    await expect(handle).toHaveAttribute("aria-valuenow", "1");
  },
};

// The edge under a stacked window, setting its height.
function WindowHeight() {
  const [height, setHeight] = useState(400);
  return (
    <div className="w-80 overflow-hidden rounded-panel border border-border">
      <div className="p-3 text-muted-foreground" style={{ height: height / 4 }}>
        Proposal, {height}px
      </div>
      <ResizeHandle
        aria-label="Height of the Proposal window"
        orientation="horizontal"
        variant="bar"
        value={height}
        min={200}
        max={900}
        defaultValue={480}
        onValueChange={setHeight}
      />
    </div>
  );
}

export const WindowBar: Story = {
  name: "Under a window",
  render: () => <WindowHeight />,
  play: async ({ canvas }) => {
    const handle = canvas.getByRole("separator", { name: "Height of the Proposal window" });
    await expect(handle).toHaveAttribute("aria-orientation", "horizontal");
    handle.focus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(handle).toHaveAttribute("aria-valuenow", "408");
    await userEvent.keyboard("{Shift>}{ArrowDown}{/Shift}");
    await expect(handle).toHaveAttribute("aria-valuenow", "440");
    await userEvent.keyboard("{End}");
    await expect(handle).toHaveAttribute("aria-valuenow", "900");
    await userEvent.keyboard("{Enter}");
    await expect(handle).toHaveAttribute("aria-valuenow", "480");
    drag(handle, 30, "y");
    await waitFor(() => expect(handle).toHaveAttribute("aria-valuenow", "510"));
  },
};

// A table's column edge, placed at the heading's right edge.
function ColumnEdges() {
  const [widths, setWidths] = useState([120, 220, 100]);
  const names = ["Account", "Description", "Total"];
  return (
    <table className="border-collapse text-body" style={{ tableLayout: "fixed" }}>
      <colgroup>
        {widths.map((w, i) => (
          <col key={i} style={{ width: w }} />
        ))}
      </colgroup>
      <thead>
        <tr>
          {names.map((name, i) => (
            <th key={name} className="relative border-b border-border px-2 py-1 text-left">
              {name}
              {i < names.length - 1 && (
                <ResizeHandle
                  aria-label={`Width of ${name}`}
                  className="absolute inset-y-0 -right-1.5"
                  value={widths[i]}
                  min={60}
                  max={400}
                  defaultValue={[120, 220, 100][i]}
                  onValueChange={(w) => setWidths((ws) => ws.map((x, k) => (k === i ? w : x)))}
                />
              )}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="px-2 py-1">2-01</td>
          <td className="px-2 py-1">Director</td>
          <td className="px-2 py-1 text-right">12,500.00</td>
        </tr>
      </tbody>
    </table>
  );
}

export const ColumnEdge: Story = {
  name: "Column edges",
  render: () => <ColumnEdges />,
  play: async ({ canvas }) => {
    const account = canvas.getByRole("separator", { name: "Width of Account" });
    await userEvent.tab();
    await expect(account).toHaveFocus();
    // Focus shows a ring, as any control's does.
    await expect(getComputedStyle(account).outlineStyle).toBe("solid");
    await userEvent.keyboard("{ArrowRight}");
    await expect(account).toHaveAttribute("aria-valuenow", "128");
    // The next edge is the next Tab stop.
    await userEvent.tab();
    await expect(canvas.getByRole("separator", { name: "Width of Description" })).toHaveFocus();
  },
};
