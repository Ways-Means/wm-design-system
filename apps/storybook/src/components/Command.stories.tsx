import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent } from "storybook/test";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@ways-means/ui";

const meta = {
  title: "Components/Command",
  component: CommandItem,
  parameters: { layout: "padded" },
  args: { onSelect: fn() },
  render: (args) => (
    <Command className="max-w-96 rounded-panel border border-border" label="Go to">
      <CommandInput placeholder="Go to a page or budget" />
      <CommandList>
        <CommandEmpty>Nothing called that.</CommandEmpty>
        <CommandGroup heading="Pages">
          <CommandItem {...args} value="Costs">
            Costs<CommandShortcut>⌘4</CommandShortcut>
          </CommandItem>
          <CommandItem value="Purchase orders">Purchase orders</CommandItem>
          <CommandItem value="Calendar">Calendar</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Budgets">
          <CommandItem value="Harbor Coffee First Light">Harbor Coffee "First Light"</CommandItem>
          <CommandItem value="Tandem Bikes Full Circle">Tandem Bikes "Full Circle"</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
} satisfies Meta<typeof CommandItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, args }) => {
    const input = canvas.getByRole("combobox");
    await userEvent.click(input);
    await userEvent.type(input, "tand");
    await expect(canvas.getAllByRole("option")).toHaveLength(1);
    await userEvent.clear(input);
    await userEvent.type(input, "zzz");
    await expect(canvas.getByText("Nothing called that.")).toBeVisible();
    await userEvent.clear(input);
    // The first item is chosen with Enter.
    await userEvent.keyboard("{Enter}");
    await expect(args.onSelect).toHaveBeenCalledWith("Costs");
  },
};
