// A table column in a runtime colour (openspec/specs/components): TableHead
// and TableCell take `tint`, set as --wm-tint and drawn with the tint
// utilities; focus, sticky and a row's fill win over it; without it they are
// as they were.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Table, TableBody, TableHead, TableHeader, TableRow, TableCell } from "../src";

const head = (props: Record<string, unknown>) =>
  renderToStaticMarkup(
    createElement(Table, null, createElement(TableHeader, null, createElement(TableRow, null, createElement(TableHead, props as never, "Column")))),
  );
const cell = (props: Record<string, unknown>, row: Record<string, unknown> = {}) =>
  renderToStaticMarkup(
    createElement(Table, null, createElement(TableBody, null, createElement(TableRow, row as never, createElement(TableCell, props as never, "12.00")))),
  );
const classOf = (html: string, slot: string) => {
  const tag = new RegExp(`<(th|td)[^>]*data-slot="${slot}"[^>]*>`).exec(html)?.[0] ?? "";
  return /class="([^"]*)"/.exec(tag)?.[1].split(" ") ?? [];
};

describe("A tinted column", () => {
  it("a cell sets --wm-tint and data-tint, with a soft fill", () => {
    const html = cell({ tint: "#2a9d8f", numeric: true });
    expect(html).toContain("--wm-tint:#2a9d8f");
    expect(html).toContain('data-tint=""');
    expect(classOf(html, "table-cell")).toContain("bg-tint/8");
  });
  it("a head takes a stronger fill and a top edge", () => {
    const html = head({ tint: "#2a9d8f" });
    expect(html).toContain("--wm-tint:#2a9d8f");
    const c = classOf(html, "table-head");
    expect(c).toEqual(
      expect.arrayContaining(["border-t-3", "border-t-tint", "bg-muted", "bg-linear-to-b", "from-tint/16", "to-tint/16", "text-foreground"]),
    );
  });
  it("the column being edited keeps its colour, stronger, and its head an accent edge", () => {
    const h = classOf(head({ tint: "#2a9d8f", focus: true }), "table-head");
    expect(h).not.toContain("bg-accent");
    expect(h).not.toContain("from-tint/16");
    expect(h).toEqual(
      expect.arrayContaining(["border-t-3", "border-t-tint", "from-tint/28", "to-tint/28", "border-b-2", "border-b-primary", "text-foreground"]),
    );
    const c = classOf(cell({ tint: "#2a9d8f", focus: true }), "table-cell");
    expect(c).toContain("bg-tint/16");
    expect(c).not.toContain("bg-accent");
    expect(c).not.toContain("bg-tint/8");
  });
  it("untinted, the column being edited is on accent as before", () => {
    expect(classOf(head({ focus: true }), "table-head")).toEqual(expect.arrayContaining(["bg-accent", "text-accent-foreground"]));
    expect(classOf(cell({ focus: true }), "table-cell")).toContain("bg-accent");
  });
  it("a sticky cell keeps card, and its offset", () => {
    const html = cell({ tint: "#2a9d8f", sticky: 72 });
    expect(classOf(html, "table-cell")).toContain("bg-card");
    expect(classOf(html, "table-cell")).not.toContain("bg-tint/8");
    expect(html).toContain("--wm-tint:#2a9d8f;left:72px");
  });
  it("a selected row's fill is a stronger selector than the tint", () => {
    const row = /<tr[^>]*class="([^"]*)"/.exec(cell({ tint: "#2a9d8f" }, { selected: true }))?.[1] ?? "";
    expect(row.replace(/&amp;/g, "&").replace(/&gt;/g, ">")).toContain("[&>td]:bg-accent");
  });
  it("without it, a head and a cell set no tint, property or style", () => {
    for (const props of [{}, { numeric: true }, { focus: true }, { sticky: true }]) {
      expect(cell(props), JSON.stringify(props)).not.toMatch(/data-tint|--wm-tint|tint/);
      expect(head(props), JSON.stringify(props)).not.toMatch(/data-tint|--wm-tint|tint/);
    }
  });
});
