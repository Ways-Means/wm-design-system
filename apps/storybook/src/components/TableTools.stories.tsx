import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef, useState } from "react";
import { expect, fireEvent, userEvent, waitFor } from "storybook/test";
import {
  SelectionSum,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  useColumnWidths,
  useRowDrag,
  useSelectionSum,
} from "@ways-means/ui";

const fringes = [
  ["N", "Non Union", "22%", "3.00"],
  ["PHM", "PHBP Minimum", "22%", "58.00"],
  ["PP", "Post-Production", "19%", "3.00"],
  ["DGA", "Directors Guild", "18.5%", "1,250.00"],
];

const KEY = "storybook.table-tools.widths";

const NAMES = ["Code", "Name", "Percent", "Flat amount"];

// Fringes whose columns can be made wider or narrower: Name, the widest, takes
// the rest, and each edge sits in the head to its right.
function Widths({ storageKey = KEY }: { storageKey?: string }) {
  const columns = useColumnWidths({ storageKey, usual: [80, 220, 100, 120], names: NAMES });
  return (
    <div className="w-[600px] overflow-x-auto">
      <Table aria-label="Fringes" {...columns.tableProps}>
        {columns.colgroup}
        <TableHeader>
          <TableRow>
            {NAMES.map((name, i) => (
              <TableHead key={name} numeric={i >= 2} aside={columns.edge(i)}>
                {name}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {fringes.map(([code, name, percent, flat]) => (
            <TableRow key={code}>
              <TableCell>{code}</TableCell>
              <TableCell>{name}</TableCell>
              <TableCell numeric>{percent}</TableCell>
              <TableCell numeric>{flat}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

// Fringes in the order the person puts them: the app moves its rows.
function Rows({ onMove }: { onMove?: (from: number, to: number) => void }) {
  const [rows, setRows] = useState(fringes);
  const drag = useRowDrag((from, to) => {
    onMove?.(from, to);
    setRows((r) => {
      const next = [...r];
      next.splice(to, 0, ...next.splice(from, 1));
      return next;
    });
  });
  return (
    <Table aria-label="Fringes in order" className="w-[480px]">
      <TableHeader>
        <TableRow>
          <TableHead className="w-8">
            <span className="sr-only">Move</span>
          </TableHead>
          <TableHead>Code</TableHead>
          <TableHead>Name</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map(([code, name], i) => (
          <TableRow key={code} {...drag.rowProps(i)}>
            <TableCell className="px-1">{drag.handle(i, `fringe ${code}`)}</TableCell>
            <TableCell>{code}</TableCell>
            <TableCell>{name}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

const costs = [
  ["Line Producer", "10,692.00"],
  ["Director of Photography", "6,413.00"],
  ["Camera Rental", "4,356.00"],
  ["Credit from the rental house", "(300.00)"],
  ["Hotels", "3,910.00"],
];

// Recorded costs, with the sum of the figures chosen.
function Sum() {
  const box = useRef<HTMLDivElement>(null);
  const sum = useSelectionSum(box);
  return (
    <div ref={box} className="w-[480px]">
      <Table aria-label="Recorded costs">
        <TableHeader>
          <TableRow>
            <TableHead>Line</TableHead>
            <TableHead numeric>Fringe</TableHead>
            <TableHead numeric>Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {costs.map(([line, amount], i) => (
            <TableRow key={line}>
              <TableCell>{line}</TableCell>
              <TableCell numeric>{i % 2 ? "22%" : "18.5%"}</TableCell>
              <TableCell numeric>{amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <SelectionSum sum={sum} />
    </div>
  );
}

const meta = {
  title: "Components/TableTools",
  component: SelectionSum,
  parameters: { layout: "padded" },
  args: { sum: null },
} satisfies Meta<typeof SelectionSum>;
export default meta;
type Story = StoryObj<typeof meta>;

const widthOf = (canvas: { getByRole: (r: string, o: object) => HTMLElement }, name: string) =>
  canvas.getByRole("columnheader", { name }).getBoundingClientRect().width;

export const ColumnWidths: Story = {
  name: "Column widths",
  render: () => {
    localStorage.removeItem(KEY);
    return <Widths />;
  },
  play: async ({ canvas, canvasElement }) => {
    const table = canvasElement.querySelector("table")!;
    const [c0, n0, p0, f0] = NAMES.map((n) => widthOf(canvas, n));
    await expect([c0, p0, f0].map(Math.round)).toEqual([80, 100, 120]);
    await expect(table.style.tableLayout).toBe("fixed");
    // Code's edge, five steps wider: only Code grows, and Name gives the room.
    const code = canvas.getByRole("separator", { name: "Width of Code" });
    code.focus();
    for (let i = 0; i < 5; i++) await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(Math.round(widthOf(canvas, "Code"))).toBe(120));
    await expect(Math.round(widthOf(canvas, "Name"))).toBe(Math.round(n0 - 40));
    await expect(Math.round(widthOf(canvas, "Percent"))).toBe(100);
    await expect((JSON.parse(localStorage.getItem(KEY) ?? "null") as number[])[0]).toBe(120);
    // Right of Name, an edge sizes the column after it: dragged 30px left,
    // Flat amount is 30px wider and Percent keeps its width.
    const flat = canvas.getByRole("separator", { name: "Width of Flat amount" });
    const x = flat.getBoundingClientRect().left + 6;
    fireEvent.pointerDown(flat, { button: 0, pointerId: 1, clientX: x, clientY: 10 });
    fireEvent.pointerMove(flat, { pointerId: 1, clientX: x - 30, clientY: 10 });
    fireEvent.pointerUp(flat, { pointerId: 1, clientX: x - 30, clientY: 10 });
    await waitFor(() => expect(Math.round(widthOf(canvas, "Flat amount"))).toBe(150));
    await expect(Math.round(widthOf(canvas, "Percent"))).toBe(100);
    await expect(Math.round(widthOf(canvas, "Name"))).toBe(Math.round(n0 - 70));
    // The edge can be taken either side of its line.
    const line = canvas.getByRole("columnheader", { name: "Code" }).getBoundingClientRect();
    const mid = line.top + line.height / 2;
    await expect(document.elementFromPoint(line.right - 4, mid)).toBe(code);
    await expect(document.elementFromPoint(line.right + 4, mid)).toBe(code);
    // Much wider: the others keep their widths and the table outgrows its box.
    code.focus();
    for (let i = 0; i < 13; i++) await userEvent.keyboard("{Shift>}{ArrowRight}{/Shift}");
    await waitFor(() => expect(Math.round(widthOf(canvas, "Code"))).toBe(536));
    await expect(Math.round(widthOf(canvas, "Percent"))).toBe(100);
    await expect(widthOf(canvas, "Name")).toBeGreaterThanOrEqual(110);
    await expect(table.getBoundingClientRect().width).toBeGreaterThan(600);
    // Never narrower than 28px.
    for (let i = 0; i < 40; i++) await userEvent.keyboard("{Shift>}{ArrowLeft}{/Shift}");
    await expect(Math.round(widthOf(canvas, "Code"))).toBe(28);
    // Enter puts back the usual widths.
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(Math.round(widthOf(canvas, "Code"))).toBe(80));
    await expect(JSON.parse(localStorage.getItem(KEY) ?? "null")).toEqual([80, 220, 100, 120]);
  },
};

const NARROW = "storybook.table-tools.widths-narrow";

export const KeptOutsideTheLimits: Story = {
  name: "Kept outside the limits",
  tags: ["!autodocs"],
  render: () => {
    localStorage.setItem(NARROW, JSON.stringify([20, 220, 100, 120]));
    return <Widths storageKey={NARROW} />;
  },
  play: async ({ canvas }) => {
    // A column kept narrower than 28px isn't moved by pressing its edge.
    await expect(Math.round(widthOf(canvas, "Code"))).toBe(20);
    const code = canvas.getByRole("separator", { name: "Width of Code" });
    const x = code.getBoundingClientRect().left + 6;
    fireEvent.pointerDown(code, { button: 0, pointerId: 1, clientX: x, clientY: 10 });
    fireEvent.pointerMove(code, { pointerId: 1, clientX: x, clientY: 10 });
    fireEvent.pointerUp(code, { pointerId: 1, clientX: x, clientY: 10 });
    await expect(Math.round(widthOf(canvas, "Code"))).toBe(20);
  },
};

const moves: [number, number][] = [];

export const RowsThatMove: Story = {
  name: "Rows that move",
  render: () => <Rows onMove={(from, to) => moves.push([from, to])} />,
  play: async ({ canvas }) => {
    moves.length = 0;
    const codes = () => canvas.getAllByRole("row").slice(1).map((r) => r.children[1].textContent);
    await expect(codes()).toEqual(["N", "PHM", "PP", "DGA"]);
    // From the keyboard: ArrowDown moves PHM below PP, and focus follows it.
    const phm = canvas.getByRole("button", { name: "Move fringe PHM" });
    phm.focus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(moves).toEqual([[1, 2]]);
    await expect(codes()).toEqual(["N", "PP", "PHM", "DGA"]);
    await waitFor(() => expect(canvas.getByRole("button", { name: "Move fringe PHM" })).toHaveFocus());
    // Not past the top.
    canvas.getByRole("button", { name: "Move fringe N" }).focus();
    await userEvent.keyboard("{ArrowUp}");
    await expect(moves).toHaveLength(1);
    // A drag: N, let go over DGA, lands after it; while dragging N fades and DGA shows where.
    const grip = canvas.getByRole("button", { name: "Move fringe N" });
    const rows = canvas.getAllByRole("row");
    const target = rows[4].getBoundingClientRect();
    const at = { clientX: target.left + 60, clientY: target.top + target.height / 2 };
    fireEvent.pointerDown(grip, { button: 0, pointerId: 1, clientX: 10, clientY: 10 });
    fireEvent.pointerMove(grip, { pointerId: 1, ...at });
    await waitFor(() => expect(getComputedStyle(rows[1].children[1]).opacity).toBe("0.45"));
    await expect(getComputedStyle(rows[4].children[1]).boxShadow).toContain("inset");
    await expect(document.documentElement).toHaveAttribute("data-wm-dragging");
    fireEvent.pointerUp(grip, { pointerId: 1, ...at });
    await expect(moves).toEqual([
      [1, 2],
      [0, 3],
    ]);
    await expect(codes()).toEqual(["PP", "PHM", "DGA", "N"]);
    await expect(document.documentElement).not.toHaveAttribute("data-wm-dragging");
  },
};

export const SumOfChosenFigures: Story = {
  name: "Sum of chosen figures",
  render: () => <Sum />,
  play: async ({ canvas }) => {
    const cell = (text: string) => canvas.getByText(text, { selector: "td" });
    // ⌘ or Shift held as the button goes down.
    const click = async (el: HTMLElement, mod: "meta" | "shift") => {
      fireEvent.mouseDown(el, { button: 0, metaKey: mod === "meta", shiftKey: mod === "shift" });
      fireEvent.mouseUp(el, { button: 0 });
    };
    // One figure isn't a sum; a percentage isn't a figure.
    await click(cell("10,692.00"), "meta");
    await click(canvas.getAllByText("22%")[0], "meta");
    await expect(canvas.queryByRole("status")).toBeNull();
    // Two figures, one negative.
    await click(cell("(300.00)"), "meta");
    const box = await canvas.findByRole("status");
    await waitFor(() => expect(box).toHaveTextContent("SUM10,392.002 figures"));
    await expect(cell("(300.00)")).toHaveAttribute("data-sum");
    const probe = document.createElement("div");
    probe.style.color = "var(--wm-accent)";
    document.body.append(probe);
    const accent = getComputedStyle(probe).color;
    probe.remove();
    await expect(getComputedStyle(cell("(300.00)")).backgroundColor).toBe(accent);
    // Shift-click: the run down the column from the last one chosen.
    await click(cell("6,413.00"), "shift");
    await waitFor(() => expect(box).toHaveTextContent("SUM21,161.004 figures"));
    // Escape lets them all go.
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(canvas.queryByRole("status")).toBeNull());
    await expect(cell("(300.00)")).not.toHaveAttribute("data-sum");
  },
};
