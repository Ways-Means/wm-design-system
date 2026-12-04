import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fireEvent, userEvent, waitFor } from "storybook/test";
import {
  Button,
  ResizeHandle,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableScroll,
} from "@ways-means/ui";

const vendors = [
  ["Northlight Agency", "Production company", "+1 323 555 0142"],
  ["Paper Moon Creative", "Editorial", "+1 213 555 0187"],
  ["Hollow Oak", "Equipment rental", "+1 818 555 0110"],
  ["Granite Grip & Electric", "Grip and electric", "+1 323 555 0163"],
  ["Stillwater Sound", "Audio", "+1 310 555 0129"],
  ["Copperleaf Catering", "Catering", "+1 323 555 0171"],
  ["Ridgeline Locations", "Locations", "+1 818 555 0196"],
  ["Sunday Market Props", "Props", "+1 213 555 0105"],
  ["Tandem Transport", "Transport", "+1 323 555 0154"],
  ["Clearwater Insurance", "Insurance", "+1 310 555 0138"],
];

// The vendor list: a row opens to its details, from a click on the row or its name.
function Vendors() {
  const [open, setOpen] = useState(1);
  return (
    <div className="h-64 overflow-y-auto rounded-panel border border-border" data-testid="window">
      <Table>
        <TableCaption className="sr-only">Vendors</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>What they do</TableHead>
            <TableHead numeric>Phone</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {vendors.map(([name, kind, phone], i) => (
            <TableRow key={name} interactive selected={i === open} onClick={() => setOpen(i)}>
              <TableCell>
                <Button variant="link" onClick={() => setOpen(i)} aria-expanded={i === open}>
                  {name}
                </Button>
              </TableCell>
              <TableCell>{kind}</TableCell>
              <TableCell numeric>{phone}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

const meta = {
  title: "Components/Table",
  component: Table,
  parameters: { layout: "padded" },
  render: () => <Vendors />,
} satisfies Meta<typeof Table>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "A list",
  play: async ({ canvas }) => {
    const table = canvas.getByRole("table", { name: "Vendors" });
    await expect(table).toBeVisible();
    await expect(canvas.getByRole("columnheader", { name: "Name" })).toHaveAttribute("scope", "col");
    // The header stays at the top as its window scrolls.
    const window = canvas.getByTestId("window");
    const head = canvas.getByRole("columnheader", { name: "Name" });
    const top = head.getBoundingClientRect().top;
    window.scrollTop = 120;
    await waitFor(() => expect(window.scrollTop).toBeGreaterThan(0));
    await expect(Math.round(head.getBoundingClientRect().top)).toBe(Math.round(top));
    // A row is control.md tall, and the head's rule is the ordinary border.
    const cell = canvas.getByText("Editorial");
    await expect(Math.round(cell.getBoundingClientRect().height)).toBe(28);
    const probe = document.createElement("div");
    probe.style.color = "var(--wm-border)";
    document.body.append(probe);
    const border = getComputedStyle(probe).color;
    probe.remove();
    await expect(getComputedStyle(head).borderBottomColor).toBe(border);
    // A figure is right-aligned in the mono face.
    const phone = canvas.getByText("+1 323 555 0142");
    await expect(getComputedStyle(phone).textAlign).toBe("right");
    await expect(getComputedStyle(phone).fontFamily).toMatch(/mono/i);
    // The open row is washed; the others aren't.
    const opened = canvas.getByRole("button", { name: "Paper Moon Creative" }).closest("td")!;
    const closed = canvas.getByRole("button", { name: "Hollow Oak" }).closest("td")!;
    await expect(getComputedStyle(opened).backgroundColor).not.toBe(getComputedStyle(closed).backgroundColor);
  },
};

// The top sheet: sections under a heading, a charge, the totals, and a section opened.
export const TopSheet: Story = {
  name: "A top sheet",
  render: () => (
    <Table aria-label="Top sheet">
      <TableHeader>
        <TableRow>
          <TableHead>Section</TableHead>
          <TableHead numeric>2 Day Shoot</TableHead>
          <TableHead numeric focus>
            Post
          </TableHead>
          <TableHead numeric>Actual</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow variant="heading">
          <TableCell colSpan={4}>PRODUCTION</TableCell>
        </TableRow>
        <TableRow interactive selected>
          <TableCell>A Pre-Pro &amp; Wrap Crew</TableCell>
          <TableCell numeric>18,400.00</TableCell>
          <TableCell numeric focus>
            12,250.00
          </TableCell>
          <TableCell numeric>11,980.00</TableCell>
        </TableRow>
        <TableRow variant="detail">
          <TableCell colSpan={4}>
            <div className="border-l-2 border-ring py-2 pl-4 text-muted-foreground">The section's lines open here.</div>
          </TableCell>
        </TableRow>
        <TableRow interactive>
          <TableCell>B Shooting Crew</TableCell>
          <TableCell numeric>42,600.00</TableCell>
          <TableCell numeric focus>
            0.00
          </TableCell>
          <TableCell numeric>40,115.00</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="pl-6 text-muted-foreground">Production Fee</TableCell>
          <TableCell numeric>6,100.00</TableCell>
          <TableCell numeric focus>
            1,225.00
          </TableCell>
          <TableCell numeric>5,209.50</TableCell>
        </TableRow>
        <TableRow variant="total">
          <TableCell>PRODUCTION TOTAL</TableCell>
          <TableCell numeric>67,100.00</TableCell>
          <TableCell numeric focus>
            13,475.00
          </TableCell>
          <TableCell numeric>57,304.50</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
  play: async ({ canvas }) => {
    const total = canvas.getByText("PRODUCTION TOTAL");
    await expect(getComputedStyle(total).fontWeight).toBe("600");
    await expect(getComputedStyle(total).borderTopWidth).toBe("1px");
    // The column being edited is washed, its head too.
    const focusHead = canvas.getByRole("columnheader", { name: "Post" });
    const otherHead = canvas.getByRole("columnheader", { name: "Actual" });
    await expect(getComputedStyle(focusHead).backgroundColor).not.toBe(getComputedStyle(otherHead).backgroundColor);
    // A heading row has no fill, even across the column being edited.
    await expect(getComputedStyle(canvas.getByText("PRODUCTION")).backgroundColor).toBe("rgba(0, 0, 0, 0)");
  },
};

const log = [
  ["Dec 2", "Changed 2 Day Shoot's rate for the Gaffer", "Ada", "1,450.00"],
  ["Dec 2", "Added the line Production Assistant", "Ada", "350.00"],
  ["Dec 1", "Approved the overage for a second camera", "Grace", "4,800.00"],
  ["Nov 30", "Moved Post to the Actual", "Grace", "12,250.00"],
  ["Nov 29", "Changed the fringe on Shooting Crew", "Ada", "2,118.40"],
  ["Nov 28", "Opened the budget", "Ada", "0.00"],
  ["Nov 27", "Made the budget from a template", "Grace", "0.00"],
  ["Nov 27", "Shared the budget with Grace", "Ada", "0.00"],
];

// A log: quiet headings, on the surface the table sits on, rather than a ledger's band.
export const Quiet: Story = {
  name: "Quiet headings",
  render: () => (
    <div className="h-56 overflow-y-auto rounded-panel border border-border bg-card" data-testid="window">
      <Table aria-label="History">
        <TableHeader variant="quiet">
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>What changed</TableHead>
            <TableHead>Who</TableHead>
            <TableHead numeric>Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {log.map(([date, what, who, amount], i) => (
            <TableRow key={i}>
              <TableCell>{date}</TableCell>
              <TableCell>{what}</TableCell>
              <TableCell>{who}</TableCell>
              <TableCell numeric>{amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
  play: async ({ canvas }) => {
    const head = canvas.getByRole("columnheader", { name: "Date" });
    const probe = document.createElement("div");
    probe.style.color = "var(--wm-card)";
    probe.style.borderColor = "var(--wm-border)";
    document.body.append(probe);
    const card = getComputedStyle(probe).color;
    const border = getComputedStyle(probe).borderColor;
    probe.remove();
    // On card, 12px, semibold, with the border rule under it.
    await expect(getComputedStyle(head).backgroundColor).toBe(card);
    await expect(getComputedStyle(head).fontSize).toBe("12px");
    await expect(getComputedStyle(head).fontWeight).toBe("600");
    await expect(getComputedStyle(head).borderBottomColor).toBe(border);
    // It still sticks.
    const window = canvas.getByTestId("window");
    const top = head.getBoundingClientRect().top;
    window.scrollTop = 80;
    await waitFor(() => expect(window.scrollTop).toBeGreaterThan(0));
    await expect(Math.round(head.getBoundingClientRect().top)).toBe(Math.round(top));
  },
};

const ordered = [
  ["Northlight Agency", 18420.5],
  ["Paper Moon Creative", 6200],
  ["Hollow Oak", 11875.25],
  ["Granite Grip & Electric", 9310],
  ["Stillwater Sound", 2450],
] as const;
type By = "name" | "total";

// Vendors by name or by what was ordered from them: the app sorts the rows,
// and each heading says which way. The first two columns can be made wider,
// by a handle beside each heading's label.
function SortedVendors() {
  const [order, setOrder] = useState<{ by: By; down: boolean }>({ by: "name", down: false });
  const [widths, setWidths] = useState([220, 180, 140]);
  const grip = (i: number, name: string) => (
    <ResizeHandle
      className="absolute inset-y-0 right-0 z-[4] after:right-0 after:left-auto after:translate-x-0"
      aria-label={`Width of ${name}`}
      value={widths[i]}
      min={80}
      max={400}
      step={8}
      onValueChange={(w) => setWidths((ws) => ws.map((x, j) => (j === i ? w : x)))}
    />
  );
  const sortBy = (by: By) =>
    setOrder((o) => (o.by === by ? { by, down: !o.down } : { by, down: by === "total" }));
  const rows = [...ordered].sort((a, b) => {
    const n = order.by === "name" ? a[0].localeCompare(b[0]) : a[1] - b[1];
    return order.down ? -n : n;
  });
  const sort = (by: By) => (order.by === by ? (order.down ? "descending" : "ascending") : "none");
  return (
    <Table
      aria-label="Vendors by what was ordered"
      className="table-fixed"
      style={{ width: widths.reduce((a, b) => a + b) }}
    >
      <colgroup>
        {widths.map((w, i) => (
          <col key={i} style={{ width: w }} />
        ))}
      </colgroup>
      <TableHeader>
        <TableRow>
          <TableHead sort={sort("name")} onSort={() => sortBy("name")} aside={grip(0, "Name")}>
            Name
          </TableHead>
          <TableHead aside={grip(1, "What they do")}>What they do</TableHead>
          <TableHead numeric sort={sort("total")} onSort={() => sortBy("total")}>
            Ordered
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map(([name, total]) => (
          <TableRow key={name}>
            <TableCell>{name}</TableCell>
            <TableCell>{vendors.find((v) => v[0] === name)?.[1]}</TableCell>
            <TableCell numeric>{total.toLocaleString("en-US", { minimumFractionDigits: 2 })}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export const Sortable: Story = {
  name: "Sortable columns",
  render: () => <SortedVendors />,
  play: async ({ canvas }) => {
    const name = canvas.getByRole("columnheader", { name: "Name" });
    const ordered = canvas.getByRole("columnheader", { name: "Ordered" });
    const first = () => canvas.getAllByRole("row")[1].querySelector("td")?.textContent;
    const probe = document.createElement("div");
    probe.style.color = "var(--wm-foreground)";
    probe.style.borderColor = "var(--wm-muted-foreground)";
    document.body.append(probe);
    const foreground = getComputedStyle(probe).color;
    const muted = getComputedStyle(probe).borderColor;
    probe.remove();
    const button = (head: HTMLElement) => head.querySelector("button") as HTMLButtonElement;
    // Sorted by name, A to Z; Ordered could sort but doesn't.
    await expect(name).toHaveAttribute("aria-sort", "ascending");
    await expect(ordered).toHaveAttribute("aria-sort", "none");
    await expect(first()).toBe("Granite Grip & Electric");
    await expect(getComputedStyle(button(name)).color).toBe(foreground);
    await expect(getComputedStyle(button(ordered)).color).toBe(muted);
    // The button fills the head, all but its rule, and an unsorted head keeps its arrow's room.
    await expect(name.getBoundingClientRect().height - button(name).getBoundingClientRect().height).toBeLessThanOrEqual(1);
    await expect(button(name).getBoundingClientRect().width).toBe(name.getBoundingClientRect().width);
    const width = ordered.getBoundingClientRect().width;
    // A click sorts by Ordered, largest first; the arrow comes before a figure column's label.
    await userEvent.click(button(ordered));
    await expect(ordered).toHaveAttribute("aria-sort", "descending");
    await expect(name).toHaveAttribute("aria-sort", "none");
    await expect(first()).toBe("Northlight Agency");
    await expect(ordered.getBoundingClientRect().width).toBe(width);
    const icon = ordered.querySelector("svg") as SVGElement;
    const label = [...button(ordered).childNodes].find((n) => n.nodeType === Node.TEXT_NODE) as Text;
    const range = document.createRange();
    range.selectNodeContents(label);
    await expect(icon.getBoundingClientRect().right).toBeLessThanOrEqual(range.getBoundingClientRect().left);
    await expect(icon).toHaveAttribute("aria-hidden", "true");
    // From the keyboard: Enter on the focused button turns the order round.
    button(ordered).focus();
    await userEvent.keyboard("{Enter}");
    await expect(ordered).toHaveAttribute("aria-sort", "ascending");
    await expect(first()).toBe("Stillwater Sound");
    // A heading without sort is plain.
    const plain = canvas.getByRole("columnheader", { name: "What they do" });
    await expect(plain.querySelector("button")).toBeNull();
    await expect(plain).not.toHaveAttribute("aria-sort");
    // A handle in `aside` is in the head, beside the button, not in it.
    const handle = canvas.getByRole("separator", { name: "Width of Name" });
    await expect(name).toContainElement(handle);
    await expect(button(name)).not.toContainElement(handle);
    await expect(button(name)).toHaveAccessibleName("Name");
    await expect(plain).toContainElement(canvas.getByRole("separator", { name: "Width of What they do" }));
    // Dragging it, clicking it or a key on it widens the column and doesn't sort.
    const wide = name.getBoundingClientRect().width;
    fireEvent.pointerDown(handle, { button: 0, pointerId: 1, clientX: 100, clientY: 10 });
    for (let step = 1; step <= 4; step++) fireEvent.pointerMove(handle, { pointerId: 1, clientX: 100 + step * 10, clientY: 10 });
    fireEvent.pointerUp(handle, { pointerId: 1, clientX: 140, clientY: 10 });
    await userEvent.click(handle);
    handle.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(name).toHaveAttribute("aria-sort", "none");
    await expect(ordered).toHaveAttribute("aria-sort", "ascending");
    await expect(name.getBoundingClientRect().width).toBeGreaterThan(wide);
    // The button still fills the head.
    await expect(button(name).getBoundingClientRect().width).toBe(name.getBoundingClientRect().width);
  },
};

const scenarios = ["1 Day Shoot", "2 Day Shoot", "Post", "1 Day + Post", "Actual", "Variance"];
const lines = [
  ["1", "Line Producer", "Prep and wrap"],
  ["2", "Production Manager", ""],
  ["3", "Production Coordinator", "Two days"],
  ["4", "Production Assistant", ""],
];

// A section's lines: No. and Description stay in view as the figures scroll sideways.
export const Lines: Story = {
  name: "A section's lines",
  render: () => (
    <div className="w-[560px]">
      <TableScroll data-testid="scroll" aria-label="A Pre-Pro & Wrap Crew, its lines">
        <Table aria-label="A Pre-Pro & Wrap Crew" className="w-max min-w-full">
          <TableHeader>
            <TableRow>
              <TableHead sticky className="w-[72px]">
                No.
              </TableHead>
              <TableHead sticky={72} className="min-w-[200px]">
                Description
              </TableHead>
              <TableHead>Note</TableHead>
              {scenarios.map((s) => (
                <TableHead key={s} numeric focus={s === "Post"} className="min-w-[120px]">
                  {s}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {lines.map(([no, desc, note]) => (
              <TableRow key={no}>
                <TableCell sticky className="w-[72px] font-mono text-muted-foreground">
                  {no}
                </TableCell>
                <TableCell sticky={72}>{desc}</TableCell>
                <TableCell className="text-muted-foreground">{note}</TableCell>
                {scenarios.map((s) => (
                  <TableCell key={s} numeric focus={s === "Post"}>
                    1,250.00
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableScroll>
    </div>
  ),
  play: async ({ canvas }) => {
    const scroll = canvas.getByTestId("scroll");
    const desc = canvas.getByText("Line Producer");
    const no = canvas.getAllByText("1")[0];
    const before = [no.getBoundingClientRect().left, desc.getBoundingClientRect().left];
    scroll.scrollLeft = 300;
    await waitFor(() => expect(scroll.scrollLeft).toBeGreaterThan(0));
    // No. and Description are where they were.
    await expect(Math.round(no.getBoundingClientRect().left)).toBe(Math.round(before[0]));
    await expect(Math.round(desc.getBoundingClientRect().left)).toBe(Math.round(before[1]));
  },
};
