import type { Meta, StoryObj } from "@storybook/react-vite";
import { Fragment, useState } from "react";
import { expect, userEvent, waitFor } from "storybook/test";
import {
  Badge,
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  ToggleGroup,
  ToggleGroupItem,
  badgeCategories,
  segmentedListVariants,
  type BadgeCategory,
} from "@ways-means/ui";

const meta = {
  title: "Components/NativeSelect",
  component: NativeSelect,
  parameters: { layout: "padded" },
  args: { "aria-label": "Variance against", defaultValue: "actual" },
  render: (args) => (
    <NativeSelect {...args}>
      <NativeSelectOption value="none">None</NativeSelectOption>
      <NativeSelectOption value="2-day">2 Day Shoot</NativeSelectOption>
      <NativeSelectOption value="post">Post</NativeSelectOption>
      <NativeSelectOption value="actual">Actual</NativeSelectOption>
    </NativeSelect>
  ),
} satisfies Meta<typeof NativeSelect>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const select = canvas.getByRole("combobox", { name: "Variance against" });
    await userEvent.selectOptions(select, "post");
    await expect(select).toHaveValue("post");
  },
};

export const Grouped: Story = {
  render: (args) => (
    <NativeSelect {...args} aria-label="Category" defaultValue="timecard">
      <NativeSelectOptGroup label="Paid">
        <NativeSelectOption value="invoice">Invoice</NativeSelectOption>
        <NativeSelectOption value="timecard">Timecard</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Planned">
        <NativeSelectOption value="projection">Projection</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  ),
};

export const Invalid: Story = { args: { "aria-invalid": true } };

export const Disabled: Story = { args: { disabled: true } };

// A picker beside a field's label: "Insert a field…".
export const Small: Story = {
  args: { size: "sm", "aria-label": "Put a field in Heading", defaultValue: "" },
  render: (args) => (
    <NativeSelect {...args}>
      <NativeSelectOption value="">Insert a field…</NativeSelectOption>
      <NativeSelectOption value="CLIENT">Client</NativeSelectOption>
      <NativeSelectOption value="DATE">Date</NativeSelectOption>
    </NativeSelect>
  ),
  play: async ({ canvas }) => {
    const select = canvas.getByRole("combobox", { name: "Put a field in Heading" });
    // control.sm: 22px.
    await expect(Math.round(select.getBoundingClientRect().height)).toBe(22);
    await userEvent.selectOptions(select, "DATE");
    await expect(select).toHaveValue("DATE");
  },
};

// The Bid letter's tools: alignment, then the type size, on one track.
export const OnATrack: Story = {
  name: "On a track",
  render: () => (
    <span className={segmentedListVariants()}>
      <ToggleGroup type="single" aria-label="Alignment" defaultValue="left" className="bg-transparent p-0">
        <ToggleGroupItem value="left">Left</ToggleGroupItem>
        <ToggleGroupItem value="center">Centre</ToggleGroupItem>
      </ToggleGroup>
      <NativeSelect size="sm" variant="track" aria-label="Type size in points" defaultValue="11">
        <NativeSelectOption value="10">10</NativeSelectOption>
        <NativeSelectOption value="11">11 (usual)</NativeSelectOption>
        <NativeSelectOption value="12">12</NativeSelectOption>
      </NativeSelect>
    </span>
  ),
  play: async ({ canvas }) => {
    const select = canvas.getByRole("combobox", { name: "Type size in points" });
    const item = canvas.getByRole("radio", { name: "Left" });
    // As tall as the track's items, with no border, on card.
    await expect(Math.round(select.getBoundingClientRect().height)).toBe(Math.round(item.getBoundingClientRect().height));
    await expect(getComputedStyle(select).borderTopWidth).toBe("0px");
    await expect(getComputedStyle(select).backgroundColor).toBe(getComputedStyle(item).backgroundColor);
    await userEvent.selectOptions(select, "12");
    await expect(select).toHaveValue("12");
  },
};

const types: { value: BadgeCategory; label: string }[] = [
  { value: "invoice", label: "Invoice" },
  { value: "timecard", label: "Timecard" },
  { value: "check", label: "Check" },
];

// A purchase order's costs: each one's type, and a fringe, chosen in its cell.
function Costs() {
  const [type, setType] = useState<BadgeCategory>("invoice");
  return (
    <Table aria-label="Costs on this order" className="w-[480px]">
      <TableHeader>
        <TableRow>
          <TableHead>Description</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Fringe</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Line Producer</TableCell>
          <TableCell className="p-0">
            <NativeSelect
              variant="cell"
              category={type}
              aria-label="Type of this cost"
              value={type}
              onChange={(e) => setType(e.target.value as BadgeCategory)}
            >
              {types.map((t) => (
                <NativeSelectOption key={t.value} value={t.value}>
                  {t.label}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </TableCell>
          <TableCell className="p-0">
            <NativeSelect variant="cell" aria-label="Fringe for Line Producer" defaultValue="union">
              <NativeSelectOption value="">None</NativeSelectOption>
              <NativeSelectOption value="union">Union P&amp;H</NativeSelectOption>
              <NativeSelectOption value="payroll">Payroll taxes</NativeSelectOption>
            </NativeSelect>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

export const InACell: Story = {
  name: "In a table cell",
  render: () => <Costs />,
  play: async ({ canvas }) => {
    const fringe = canvas.getByRole("combobox", { name: "Fringe for Line Producer" });
    const cell = fringe.closest("td")!;
    // As wide and as tall as its cell, above the cell's rule, with no border or fill.
    await expect(Math.round(fringe.getBoundingClientRect().height)).toBe(cell.clientHeight);
    await expect(Math.round(fringe.getBoundingClientRect().width)).toBe(cell.clientWidth);
    await expect(getComputedStyle(fringe).borderTopWidth).toBe("0px");
    await expect(getComputedStyle(fringe).backgroundColor).toBe("rgba(0, 0, 0, 0)");
    // Keyboard focus shows a ring inside its edges.
    const type = canvas.getByRole("combobox", { name: "Type of this cost" });
    type.focus();
    await userEvent.tab();
    await expect(fringe).toHaveFocus();
    await waitFor(() => expect(getComputedStyle(fringe).boxShadow).toMatch(/inset/));
    // A category pill keeps 1px clear of its cell's edges.
    const pill = canvas.getByRole("combobox", { name: "Type of this cost" });
    await expect(Math.round(pill.getBoundingClientRect().height)).toBe(pill.closest("td")!.clientHeight - 2);
    // A category's colours follow its value.
    await userEvent.selectOptions(type, "check");
    await expect(type.parentElement).toHaveAttribute("data-category", "check");
  },
};

// Every cost category as a pill, beside its Badge.
export const ACategory: Story = {
  name: "A category",
  render: () => (
    <div className="grid w-[360px] grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1">
      {badgeCategories.map((c) => (
        <Fragment key={c}>
          <div className="h-control-md">
            <NativeSelect variant="cell" category={c} aria-label={`Type: ${c}`} defaultValue={c}>
              <NativeSelectOption value={c}>{c}</NativeSelectOption>
            </NativeSelect>
          </div>
          <Badge category={c}>{c}</Badge>
        </Fragment>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    // The pill has its Badge's colours.
    for (const c of badgeCategories) {
      const select = canvas.getByRole("combobox", { name: `Type: ${c}` });
      const badge = canvas.getAllByText(c).find((el) => el.getAttribute("data-slot") === "badge")!;
      await expect(getComputedStyle(select).backgroundColor).toBe(getComputedStyle(badge).backgroundColor);
      await expect(getComputedStyle(select).color).toBe(getComputedStyle(badge).color);
    }
  },
};
