import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, userEvent, waitFor } from "storybook/test";
import { EditableCell, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@ways-means/ui";

type Line = { description: string; quantity: string; rate: string; formula?: string };

const start: Line[] = [
  { description: "Line Producer", quantity: "2", rate: "1,800.00", formula: "=1200*1.5" },
  { description: "Production Coordinator", quantity: "3", rate: "725.00" },
  { description: "Production Assistant", quantity: "5", rate: "350.00" },
];

const commits: [string, string][] = [];

// A few lines of a budget, each cell typed in as in a spreadsheet. What a
// change means is the app's: here it only keeps the text (a formula as typed).
function Sheet() {
  const [lines, setLines] = useState(start);
  const commit = (i: number, field: keyof Line) => (text: string) => {
    commits.push([`${field} ${i + 1}`, text]);
    setLines((ls) =>
      ls.map((l, n) =>
        n !== i
          ? l
          : field === "rate" && text.startsWith("=")
            ? { ...l, formula: text }
            : { ...l, [field]: text, ...(field === "rate" ? { formula: undefined } : {}) },
      ),
    );
  };
  return (
    <Table aria-label="Lines" className="w-[560px]">
      <TableHeader>
        <TableRow>
          <TableHead>Description</TableHead>
          <TableHead numeric>Qty</TableHead>
          <TableHead numeric>Rate</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {lines.map((l, i) => (
          <TableRow key={i}>
            <TableCell className="p-0">
              <EditableCell label={`Line ${i + 1} description`} value={l.description} onCommit={commit(i, "description")} />
            </TableCell>
            <TableCell numeric className="p-0">
              <EditableCell numeric label={`Line ${i + 1} quantity`} value={l.quantity} onCommit={commit(i, "quantity")} />
            </TableCell>
            <TableCell numeric className="p-0">
              <EditableCell
                numeric
                label={`Line ${i + 1} rate`}
                value={l.rate}
                formula={l.formula}
                onCommit={commit(i, "rate")}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

const meta = {
  title: "Components/EditableCell",
  component: EditableCell,
  parameters: { layout: "padded" },
  args: { label: "Line 1 description", value: "Line Producer", onCommit: () => {} },
} satisfies Meta<typeof EditableCell>;
export default meta;
type Story = StoryObj<typeof meta>;

const paste = (el: HTMLElement, text: string) => {
  const data = new DataTransfer();
  data.setData("text/plain", text);
  el.dispatchEvent(new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }));
};
const copied = (el: HTMLElement) => {
  const data = new DataTransfer();
  el.dispatchEvent(new ClipboardEvent("copy", { clipboardData: data, bubbles: true, cancelable: true }));
  return data.getData("text/plain");
};

export const ASheet: Story = {
  name: "A sheet of cells",
  render: () => <Sheet />,
  play: async ({ canvas, step }) => {
    commits.length = 0;
    const cell = (name: string) => canvas.getByRole("textbox", { name: new RegExp(`^${name}`) }) as HTMLInputElement;
    await step("Landing chooses a cell and selects its text", async () => {
      const d = cell("Line 1 description");
      d.focus();
      await expect(d.selectionStart).toBe(0);
      await expect(d.selectionEnd).toBe(d.value.length);
      await expect(d).toHaveAttribute("data-cell");
      await expect(d).not.toHaveAttribute("data-editing");
      await expect(d).toHaveAttribute("data-untouched");
    });
    await step("Typing replaces; Enter keeps and goes down", async () => {
      await userEvent.keyboard("Grip");
      const d = cell("Line 1 description");
      await expect(d).toHaveAttribute("data-editing");
      await expect(d).not.toHaveAttribute("data-untouched");
      await expect(d).toHaveValue("Grip");
      await userEvent.keyboard("{Enter}");
      await expect(commits).toEqual([["description 1", "Grip"]]);
      await waitFor(() => expect(cell("Line 2 description")).toHaveFocus());
      await expect(cell("Line 1 description")).not.toHaveAttribute("data-editing");
    });
    await step("Shift+Enter keeps and goes up", async () => {
      await userEvent.keyboard("Coordinator{Shift>}{Enter}{/Shift}");
      await expect(commits.at(-1)).toEqual(["description 2", "Coordinator"]);
      await waitFor(() => expect(cell("Line 1 description")).toHaveFocus());
    });
    await step("Escape puts back what it held", async () => {
      const q = cell("Line 2 quantity");
      q.focus();
      await userEvent.keyboard("9");
      await expect(q).toHaveValue("9");
      const before = commits.length;
      await userEvent.keyboard("{Escape}");
      await expect(q).toHaveValue("3");
      await expect(commits).toHaveLength(before);
      await expect(q).toHaveFocus();
      await expect(q).not.toHaveAttribute("data-editing");
    });
    await step("Arrows move between chosen cells; in an open cell they move the caret", async () => {
      cell("Line 2 quantity").focus();
      await userEvent.keyboard("{ArrowRight}");
      await expect(cell("Line 2 rate")).toHaveFocus();
      await userEvent.keyboard("{ArrowUp}");
      await expect(cell("Line 1 rate")).toHaveFocus();
      cell("Line 3 description").focus();
      await userEvent.keyboard("{Enter}");
      await expect(cell("Line 3 description")).toHaveAttribute("data-editing");
      await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
      await expect(cell("Line 3 description")).toHaveFocus();
      await expect(cell("Line 3 description").selectionStart).toBe("Production Assistant".length - 2);
      await userEvent.keyboard("{Escape}");
    });
    await step("Leaving any other way keeps the change", async () => {
      const q = cell("Line 3 quantity");
      q.focus();
      await userEvent.keyboard("6");
      q.blur();
      await expect(commits.at(-1)).toEqual(["quantity 3", "6"]);
    });
    await step("A formula shows its value, copies and opens as the formula", async () => {
      const r = cell("Line 1 rate");
      await expect(r).toHaveValue("1,800.00");
      await expect(r).toHaveAttribute("data-formula");
      await expect(r).toHaveAccessibleName("Line 1 rate, formula =1200*1.5");
      r.focus();
      await expect(copied(r)).toBe("=1200*1.5");
      await userEvent.keyboard("{Enter}");
      await expect(r).toHaveValue("=1200*1.5");
      await expect(r).toHaveAttribute("data-editing");
      await userEvent.keyboard("{Escape}");
      await expect(r).toHaveValue("1,800.00");
    });
    await step("Pasting onto a chosen cell replaces it with the first field", async () => {
      const q = cell("Line 2 quantity");
      q.focus();
      paste(q, "4\t5\n");
      await expect(commits.at(-1)).toEqual(["quantity 2", "4"]);
      await waitFor(() => expect(q).toHaveValue("4"));
      await expect(q).not.toHaveAttribute("data-editing");
    });
  },
};

const moves: string[] = [];

// An app that moves its own way: up and down here go nowhere but are noted.
export const OwnMoves: Story = {
  name: "An app's own moves",
  render: () => (
    <Table aria-label="One line" className="w-[320px]">
      <TableBody>
        <TableRow>
          <TableCell className="p-0">
            <EditableCell
              label="Description"
              value="Line Producer"
              onCommit={() => {}}
              onArrow={(from, key) => {
                moves.push(`${from.getAttribute("aria-label")} ${key}`);
                return true;
              }}
            />
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
  play: async ({ canvas }) => {
    moves.length = 0;
    canvas.getByRole("textbox", { name: "Description" }).focus();
    await userEvent.keyboard("{ArrowUp}{ArrowRight}");
    await expect(moves).toEqual(["Description ArrowUp", "Description ArrowRight"]);
  },
};

export const Looks: Story = {
  name: "Its looks",
  render: () => (
    <div className="grid w-[420px] grid-cols-[120px_1fr] items-center gap-x-4 gap-y-2 text-body">
      <span className="text-muted-foreground">At rest</span>
      <EditableCell label="At rest" value="Line Producer" onCommit={() => {}} />
      <span className="text-muted-foreground">A figure</span>
      <EditableCell numeric label="A figure" value="1,250.00" onCommit={() => {}} />
      <span className="text-muted-foreground">A formula</span>
      <EditableCell numeric label="A formula" value="1,800.00" formula="=1200*1.5" onCommit={() => {}} />
      <span className="text-muted-foreground">In a range</span>
      <EditableCell numeric label="In a range" value="725.00" onCommit={() => {}} ref={(el) => el?.setAttribute("data-range", "")} />
      <span className="text-muted-foreground">Empty</span>
      <EditableCell label="Empty" value="" placeholder="what it is" onCommit={() => {}} />
    </div>
  ),
  play: async ({ canvas }) => {
    const ranged = canvas.getByRole("textbox", { name: "In a range" });
    await expect(ranged).toHaveAttribute("data-range");
    await expect(getComputedStyle(ranged).boxShadow).toContain("inset");
    const figure = canvas.getByRole("textbox", { name: "A figure" });
    await expect(getComputedStyle(figure).textAlign).toBe("right");
  },
};
