import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
  ToggleGroup,
  ToggleGroupItem,
  segmentedListVariants,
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
