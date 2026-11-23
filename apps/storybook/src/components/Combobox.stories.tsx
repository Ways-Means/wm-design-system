import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, screen, userEvent, waitFor } from "storybook/test";
import { Combobox, Field, type ComboboxOption } from "@ways-means/ui";

type Vendor = { id: number; name: string };
const vendors: ComboboxOption<Vendor>[] = [
  { id: 1, name: "Acme Lighting" },
  { id: 2, name: "Bright Grip & Electric" },
  { id: 3, name: "Coastline Catering" },
  { id: 4, name: "Dolly Brothers Rentals" },
  { id: 5, name: "Eastside Locations" },
  { id: 6, name: "Fieldhouse Studios" },
].map((v) => ({ value: v, label: v.name, keywords: [`V-${v.id}`] }));

function VendorPicker(props: { error?: string; bordered?: boolean }) {
  const [vendor, setVendor] = useState<Vendor | null>(null);
  return (
    <div className="max-w-80">
      <Field label="Vendor" hint="Type a name or a vendor number." error={props.error}>
        <Combobox
          options={vendors}
          value={vendor}
          onValueChange={setVendor}
          isEqual={(a, b) => a.id === b.id}
          placeholder="Choose a vendor"
          searchPlaceholder="Find a vendor"
          emptyText="No vendor called that."
          bordered={props.bordered}
        />
      </Field>
    </div>
  );
}

const meta = {
  title: "Components/Combobox",
  component: Combobox,
  parameters: { layout: "padded" },
  render: () => <VendorPicker />,
} satisfies Meta<typeof Combobox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { options: vendors, value: null, onValueChange: () => {} },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("combobox", { name: "Vendor" });
    await expect(trigger).toHaveTextContent("Choose a vendor");
    await expect(trigger).toHaveAccessibleDescription("Type a name or a vendor number.");
    await userEvent.click(trigger);
    const search = await screen.findByPlaceholderText("Find a vendor");
    await waitFor(() => expect(search).toHaveFocus());
    // By name, and by keyword.
    await userEvent.type(search, "dolly");
    await expect(screen.getAllByRole("option")).toHaveLength(1);
    await userEvent.clear(search);
    await userEvent.type(search, "V-3");
    await expect(screen.getAllByRole("option")).toHaveLength(1);
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(trigger).toHaveTextContent("Coastline Catering"));
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const WithError: Story = {
  name: "With an error",
  args: { options: vendors, value: null, onValueChange: () => {} },
  render: () => <VendorPicker error="Choose the vendor so the purchase order can be sent." />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox", { name: "Vendor" })).toBeInvalid();
  },
};

export const Bordered: Story = {
  args: { options: vendors, value: null, onValueChange: () => {} },
  render: () => <VendorPicker bordered />,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Vendor" }));
    const list = (await screen.findByPlaceholderText("Find a vendor")).closest("[data-slot=popover-content]");
    await expect(list && getComputedStyle(list).borderTopWidth).toBe("1px");
    await userEvent.keyboard("{Escape}");
  },
};
