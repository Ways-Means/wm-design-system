import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Badge, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@ways-means/ui";

// Colours a person picks or a source brings, known only at runtime. They are
// sample data, so they're literal here; an app gets them from its data.
const samples = [
  { name: "Design", colour: "#2a9d8f" },
  { name: "Travel", colour: "#d1453b" },
  { name: "Studio", colour: "#8e5bd6" },
  { name: "Shared calendar", colour: "#c2880a" },
  { name: "Unset", colour: undefined },
];

// A table whose columns each stand for something with its own colour.
const columns = [
  { name: "Design", colour: "#2a9d8f", focus: false },
  { name: "Travel", colour: "#d1453b", focus: true },
  { name: "Studio", colour: "#8e5bd6", focus: false },
];
const rows = [
  { name: "First item", figures: ["1,200.00", "950.00", "2,400.00"] },
  { name: "Second item", figures: ["310.00", "1,075.50", "88.00"] },
  { name: "Third item", figures: ["4,500.00", "4,200.00", "4,812.25"] },
];

// Set as close as possible to where it's read: on the item.
const tint = (colour: string | undefined) => (colour ? ({ "--wm-tint": colour } as CSSProperties) : undefined);

function Examples({ appearance }: { appearance: "light" | "dark" }) {
  return (
    <section
      data-wm-theme="means"
      data-theme={appearance}
      data-testid={appearance}
      className="flex flex-col gap-4 rounded-lg bg-card p-4 text-foreground"
    >
      <h2 className="m-0 text-small font-semibold text-muted-foreground">{appearance === "light" ? "Light" : "Dark"}</h2>
      <div className="flex flex-wrap gap-2">
        {samples
          .filter((s) => s.colour)
          .map((s) => (
            <Badge key={s.name} tint={s.colour!}>
              {s.name}
            </Badge>
          ))}
      </div>
      <div className="flex flex-col gap-1">
        {samples.map((s) => (
          <div key={s.name} style={tint(s.colour)} className="flex items-center gap-2">
            {/* A solid fill is for marks with no text. */}
            <span className="size-3 shrink-0 rounded-xs bg-tint" data-testid="swatch" />
            {/* A soft fill with an edge; text on it stays in foreground. */}
            <span className="flex-1 rounded-xs border-l-3 border-tint bg-tint/20 px-2 py-1 hover:bg-tint/35">{s.name}</span>
            {/* An outline: tells one kind of mark from another without a pattern. */}
            <span className="rounded-xs border border-dashed border-tint px-2 py-1 text-muted-foreground">Tentative</span>
          </div>
        ))}
      </div>
      {/* A column in a runtime colour: its head and each of its cells take the
          same tint. The column being edited keeps accent, with its colour's edge. */}
      <Table aria-label={`Tinted columns, ${appearance}`} data-testid="tinted-table">
        <TableHeader>
          <TableRow>
            <TableHead>Item</TableHead>
            {columns.map((c) => (
              <TableHead key={c.name} numeric tint={c.colour} focus={c.focus}>
                {c.name}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.name}>
              <TableCell>{r.name}</TableCell>
              {r.figures.map((f, i) => (
                <TableCell key={columns[i].name} numeric tint={columns[i].colour} focus={columns[i].focus}>
                  {f}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}

function Tint() {
  return (
    <main className="page">
      <h1>Tint</h1>
      <p className="intro">
        Some colours aren't the design's: a label's colour a person picked, or the colour a shared calendar brings. Set it on
        the element as <code>--wm-tint</code> and draw with the <code>tint</code> colour utilities: <code>bg-tint</code>,{" "}
        <code>bg-tint/20</code>, <code>border-tint</code>, <code>text-tint</code> and the rest. Unset, they are{" "}
        <code>muted-foreground</code>. Badge takes it as <code>tint</code>.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Examples appearance="light" />
        <Examples appearance="dark" />
      </div>
      <h2>Where a tint may carry text</h2>
      <ul>
        <li>A tint marks and groups; it doesn't carry meaning alone. Pair it with a label.</li>
        <li>
          Put text on a soft tint (<code>/16</code> to <code>/35</code>) in <code>foreground</code>. Don't set text in{" "}
          <code>text-tint</code>: a runtime colour may be too light on a card, or too dark in Dark. Large marks and icons are
          the exception.
        </li>
        <li>
          Solid fills (<code>bg-tint</code>) are for marks with no text: swatches and edges.
        </li>
        <li>
          Set <code>--wm-tint</code> on the item, not high up the page, so nothing inside picks up a stale colour.
        </li>
        <li>
          To colour a table's column, give the same <code>tint</code> to its TableHead and each of its TableCells: cells
          take <code>/8</code>, the head <code>/16</code> and a top edge. The column being edited (<code>focus</code>)
          keeps its colour, twice as strong, with an accent edge under its head. Sticky cells and a row's own fill keep
          theirs.
        </li>
      </ul>
    </main>
  );
}

const meta: Meta = { title: "Tint", render: () => <Tint /> };
export default meta;

const bg = (element: Element) => getComputedStyle(element).backgroundColor;

export const RuntimeColour: StoryObj = {
  name: "Tint",
  play: async ({ canvasElement }) => {
    for (const appearance of ["light", "dark"]) {
      const section = canvasElement.querySelector(`[data-testid="${appearance}"]`)!;
      const badges = section.querySelectorAll('[data-slot="badge"]');
      await expect(badges.length).toBe(4);
      // Each badge is its colour at 16%, with text in foreground.
      await expect(bg(badges[0])).toMatch(/^oklab\(.+ \/ 0\.16\)$|^color\(srgb .+ \/ 0\.16\)$|^rgba\(42, 157, 143, 0\.16\)$/);
      await expect(getComputedStyle(badges[0]).color).toBe(getComputedStyle(section).color);
      const swatches = section.querySelectorAll('[data-testid="swatch"]');
      await expect(bg(swatches[0])).toBe("rgb(42, 157, 143)");
      // Unset falls back to muted-foreground.
      const muted = section.ownerDocument.createElement("span");
      muted.className = "text-muted-foreground";
      section.append(muted);
      await expect(bg(swatches[swatches.length - 1])).toBe(getComputedStyle(muted).color);
      muted.remove();
      // A tinted column: cells at 8%, the head at 16% with the colour's edge;
      // the focus column keeps its colour, stronger, with an accent edge.
      const table = section.querySelector('[data-testid="tinted-table"]')!;
      const heads = table.querySelectorAll('[data-slot="table-head"][data-tint]');
      await expect(heads.length).toBe(3);
      await expect(getComputedStyle(heads[0]).borderTopColor).toBe("rgb(42, 157, 143)");
      await expect(getComputedStyle(heads[0]).backgroundImage).toContain("gradient");
      await expect(getComputedStyle(heads[1]).borderTopColor).toBe("rgb(209, 69, 59)");
      await expect(getComputedStyle(heads[1]).backgroundImage).toContain("gradient");
      await expect(getComputedStyle(heads[1]).borderBottomWidth).toBe("2px");
      const cells = table.querySelectorAll('[data-slot="table-cell"][data-tint]');
      await expect(cells.length).toBe(9);
      await expect(bg(cells[0])).toMatch(/ \/ 0\.08\)$|0\.08\)$/);
      // Cells go Design, Travel, Studio along each row: Travel is the focus column.
      await expect(bg(cells[1])).toMatch(/ \/ 0\.16\)$|0\.16\)$/);
    }
  },
};
