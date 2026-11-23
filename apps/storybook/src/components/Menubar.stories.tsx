import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor } from "storybook/test";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@ways-means/ui";

const meta = {
  title: "Components/Menubar",
  component: Menubar,
  parameters: { layout: "padded" },
  render: (args, { parameters }) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent bordered={parameters.bordered}>
          <MenubarItem>
            New budget<MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Open…<MenubarShortcut>⌘O</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            Save version<MenubarShortcut>⌘S</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>Export PDF…</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent bordered={parameters.bordered}>
          <MenubarItem>
            Undo<MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Redo<MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent bordered={parameters.bordered}>
          <MenubarCheckboxItem checked>Hide empty lines</MenubarCheckboxItem>
          <MenubarCheckboxItem>Side by side</MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
} satisfies Meta<typeof Menubar>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The content's edge: a 1px border in the border role, or none. */
const edgeOf = (el: Element) => {
  const style = getComputedStyle(el);
  return { width: style.borderTopWidth, color: style.borderTopColor };
};
const borderRole = () => {
  const probe = document.createElement("div");
  probe.style.color = "var(--wm-border)";
  document.body.append(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return color;
};

export const Default: Story = {
  play: async ({ canvas }) => {
    const file = canvas.getByRole("menuitem", { name: "File" });
    file.focus();
    // The arrow keys move along the bar, and down opens a menu.
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("menuitem", { name: "Edit" })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await screen.findByRole("menu");
    await waitFor(() => expect(screen.getByRole("menuitem", { name: /Undo/ })).toHaveFocus());
    // With a menu open, right moves to the next menu.
    console.log("BEFORE", document.activeElement?.outerHTML.slice(0, 120));
    await userEvent.keyboard("{ArrowRight}");
    await new Promise((r) => setTimeout(r, 300));
    console.log("AFTER", document.activeElement?.outerHTML.slice(0, 200), document.querySelectorAll("[role=menu]").length);
    const view = await screen.findByRole("menu", { name: "View" });
    await waitFor(() => expect(view).toContainElement(document.activeElement as HTMLElement));
    await expect(await screen.findByRole("menuitemcheckbox", { name: "Hide empty lines" })).toBeChecked();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  },
};

export const Bordered: Story = {
  name: "Bordered",
  parameters: { bordered: true },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "File" }));
    const content = await screen.findByRole("menu");
    await expect(edgeOf(content)).toEqual({ width: "1px", color: borderRole() });
    await userEvent.keyboard("{Escape}");
  },
};
