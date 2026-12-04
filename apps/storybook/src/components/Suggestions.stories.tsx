import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef, useState } from "react";
import { expect, fireEvent, screen, userEvent, waitFor } from "storybook/test";
import {
  Button,
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  SuggestionList,
  useSuggestions,
} from "@ways-means/ui";

const lines = [
  { value: "1", label: "Line Producer", detail: "A Crew – prepro and wrap" },
  { value: "11", label: "Production Coordinator", detail: "A Crew – prepro and wrap" },
  { value: "13", label: "Production Assistant", detail: "A Crew – prepro and wrap" },
  { value: "51", label: "1st Assistant Director", detail: "B Shooting crew labor" },
  { value: "53", label: "Director of Photography", detail: "B Shooting crew labor" },
  { value: "133", label: "Airfare", detail: "L Location and travel expenses" },
  { value: "Tandem Transport", label: "Vendor", detail: "+1 323 555 0154", named: true },
];

// A cost's budget line: type a number or a name, then choose.
function LineField({
  onPicked,
  onEnter,
  start = "",
}: {
  onPicked?: (label: string) => void;
  onEnter?: (text: string) => void;
  /** What the field held before typing; its own Escape puts it back, as a cell does. */
  start?: string;
}) {
  const field = useRef<HTMLInputElement>(null);
  const [text, setText] = useState(start);
  const [open, setOpen] = useState(false);
  const t = text.trim().toLowerCase();
  const items = t ? lines.filter((l) => `${l.value} ${l.label}`.toLowerCase().includes(t)) : [];
  const s = useSuggestions({
    items,
    open,
    onOpenChange: setOpen,
    onPick: (line) => {
      setText(line.named ? line.value : `${line.value} ${line.label}`);
      setOpen(false);
      onPicked?.(line.label);
    },
  });
  return (
    <>
      <Input
        ref={field}
        aria-label="Budget line"
        placeholder="Type a line number or name"
        className="w-72"
        value={text}
        {...s.inputProps}
        onChange={(e) => {
          setText(e.target.value);
          setOpen(true);
        }}
        onKeyDown={(e) => {
          if (s.onKeyDown(e)) return;
          // The field's own Enter: keep what was typed.
          if (e.key === "Enter") onEnter?.(text);
          // Its own Escape: put back what it held.
          if (e.key === "Escape") setText(start);
        }}
        onBlur={() => setOpen(false)}
      />
      <SuggestionList {...s.listProps} anchor={field} />
    </>
  );
}

// The hook and the list are used together, so the stories render fields.
const meta = {
  title: "Components/Suggestions",
  parameters: { layout: "padded" },
} satisfies Meta;
export default meta;
type Story = StoryObj;

const picked: string[] = [];
const entered: string[] = [];

export const Default: Story = {
  name: "A budget line",
  render: () => <LineField start="9020" onPicked={(l) => picked.push(l)} onEnter={(t) => entered.push(t)} />,
  play: async ({ canvas }) => {
    picked.length = 0;
    entered.length = 0;
    const field = canvas.getByRole("combobox", { name: "Budget line" });
    let blurred = 0;
    field.addEventListener("blur", () => (blurred += 1));
    await userEvent.clear(field);
    await userEvent.keyboard("1");
    const list = await screen.findByRole("listbox");
    await expect(field).toHaveAttribute("aria-expanded", "true");
    await expect(field).toHaveAttribute("aria-controls", list.id);
    await expect(field).not.toHaveAttribute("aria-activedescendant");
    // Enter with nothing highlighted is the field's own.
    await userEvent.keyboard("{Enter}");
    await expect(entered).toEqual(["1"]);
    await expect(picked).toEqual([]);
    // The arrows highlight; the field points at the highlighted choice.
    await userEvent.keyboard("{ArrowDown}");
    const options = screen.getAllByRole("option");
    await expect(field).toHaveAttribute("aria-activedescendant", options[0].id);
    await expect(options[0]).toHaveAttribute("aria-selected", "true");
    const probe = document.createElement("div");
    probe.style.backgroundColor = "var(--wm-accent)";
    document.body.append(probe);
    const accent = getComputedStyle(probe).backgroundColor;
    probe.remove();
    await expect(getComputedStyle(options[0]).backgroundColor).toBe(accent);
    await userEvent.keyboard("{ArrowUp}");
    await expect(field).toHaveAttribute("aria-activedescendant", options[options.length - 1].id);
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    await expect(picked).toEqual(["Production Coordinator"]);
    await expect(field).toHaveValue("11 Production Coordinator");
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    // A click picks without the field losing focus.
    await userEvent.clear(field);
    await userEvent.keyboard("air");
    const airfare = await screen.findByRole("option", { name: /Airfare/ });
    await expect(getComputedStyle(airfare).cursor).toBe("pointer");
    fireEvent.pointerDown(airfare);
    fireEvent.mouseDown(airfare);
    fireEvent.click(airfare);
    await expect(picked).toEqual(["Production Coordinator", "Airfare"]);
    await expect(field).toHaveFocus();
    await expect(blurred).toBe(0);
    // Escape closes the list and keeps what was typed; the field's own
    // Escape, which puts back what it held, comes on the next press.
    await userEvent.clear(field);
    await userEvent.keyboard("dir");
    await screen.findByRole("listbox");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    await expect(field).toHaveValue("dir");
    await expect(field).toHaveFocus();
    await expect(field).toHaveAttribute("aria-expanded", "false");
    await userEvent.keyboard("{Escape}");
    await expect(field).toHaveValue("9020");
  },
};

export const InADialog: Story = {
  name: "In a dialog",
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Record a cost</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Record a cost</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <LineField />
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Record a cost" }));
    const dialog = await screen.findByRole("dialog");
    const field = screen.getByRole("combobox", { name: "Budget line" });
    await userEvent.click(field);
    await userEvent.keyboard("prod");
    await screen.findByRole("listbox");
    // Each choice is on top, over the dialog and its backdrop.
    for (const option of screen.getAllByRole("option")) {
      const r = option.getBoundingClientRect();
      await expect(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('[role="option"]')).toBe(
        option,
      );
    }
    // Escape closes the list only.
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    await expect(dialog).toBeInTheDocument();
    await expect(field).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  },
};

export const NearTheBottom: Story = {
  name: "Near the bottom of the window",
  render: () => (
    <div className="flex h-[calc(100vh-2rem)] items-end">
      <LineField />
    </div>
  ),
  play: async ({ canvas }) => {
    const field = canvas.getByRole("combobox", { name: "Budget line" });
    await userEvent.click(field);
    await userEvent.keyboard("a");
    const list = await screen.findByRole("listbox");
    await waitFor(() => expect(list.getBoundingClientRect().bottom).toBeLessThanOrEqual(field.getBoundingClientRect().top));
    await expect(list.getBoundingClientRect().top).toBeGreaterThanOrEqual(0);
  },
};
