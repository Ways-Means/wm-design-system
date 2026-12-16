// Compile-time checks, run by `tsc --noEmit`: each @ts-expect-error must be an
// error, or the build fails.
import * as React from "react";
import {
  Alert,
  AlertDialogAction,
  Badge,
  Button,
  Combobox,
  DialogContent,
  DropdownMenuItem,
  EditableCell,
  NativeSelect,
  Num,
  RadioGroup,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableScroll,
  ResizeHandle,
  SelectionSum,
  SuggestionList,
  TabsList,
  Toggle,
  ToggleGroup,
  Toolbar,
  ToolbarButton,
  ToolbarToggleGroup,
  useColumnWidths,
  useRowDrag,
  useSelectionSum,
  useSuggestions,
} from "../src";

export function typeChecks() {
  return (
    <>
      <Button variant="primary">Save</Button>
      <Button size="icon" aria-label="Close">×</Button>
      {/* @ts-expect-error an unknown variant */}
      <Button variant="blue">Save</Button>
      {/* @ts-expect-error an icon-only button with no name */}
      <Button size="icon">×</Button>
      <Badge category="petty-cash">Petty cash</Badge>
      {/* @ts-expect-error not a cost category */}
      <Badge category="travel">Travel</Badge>
      {/* @ts-expect-error a tone and a category at once */}
      <Badge tone="warn" category="eft">EFT</Badge>
      <Badge tint="#2a9d8f">Design</Badge>
      {/* @ts-expect-error a tint and a tone at once */}
      <Badge tint="#2a9d8f" tone="warn">Design</Badge>
      {/* @ts-expect-error a tint and a category at once */}
      <Badge tint="#2a9d8f" category="eft">Design</Badge>
      <Num tone="over">12,500.00</Num>
      {/* @ts-expect-error not a tone */}
      <Num tone="red">12,500.00</Num>
      <DialogContent size="lg" />
      <Toggle size="icon" aria-label="Bold">B</Toggle>
      {/* @ts-expect-error an icon-only toggle with no name */}
      <Toggle size="icon">B</Toggle>
      <ToggleGroup type="single" variant="ghost" size="sm" aria-label="Align" onValueChange={(v) => v.trim()} />
      <ToggleGroup type="multiple" aria-label="Style" onValueChange={(v) => v.join()} />
      {/* @ts-expect-error not a toggle group look */}
      <ToggleGroup type="single" variant="outline" aria-label="Align" />
      <ResizeHandle aria-label="Width of the panels on the right" value={460} min={220} max={900} reverse />
      {/* @ts-expect-error a resize handle with no name */}
      <ResizeHandle value={460} min={220} max={900} />
      {/* @ts-expect-error a resize handle with no range */}
      <ResizeHandle aria-label="Width" value={460} />
      {/* @ts-expect-error not a resize handle look */}
      <ResizeHandle aria-label="Width" value={460} min={220} max={900} variant="dots" />
      <NativeSelect size="sm" variant="track" aria-label="Size" />
      {/* @ts-expect-error the select's own list-box size is not a prop */}
      <NativeSelect size={4} aria-label="Size" />
      <NativeSelect variant="cell" category="petty-cash" aria-label="Type" />
      {/* @ts-expect-error not a cost category */}
      <NativeSelect variant="cell" category="travel" aria-label="Type" />
      {/* @ts-expect-error not a select look */}
      <NativeSelect variant="ghost" aria-label="Size" />
      <TableRow variant="total" selected interactive />
      <TableCell numeric focus sticky={72} />
      <TableScroll aria-label="The lines" />
      {/* @ts-expect-error a scrolling region with no name */}
      <TableScroll />
      {/* @ts-expect-error not a row kind */}
      <TableRow variant="charge" />
      <TableHeader variant="quiet" />
      <TableHead sort="ascending" onSort={() => {}} />
      <TableHead numeric sort="none" onSort={() => {}} />
      <TableHead sort="none" onSort={() => {}} aside={<span />} />
      {/* @ts-expect-error not a header look */}
      <TableHeader variant="muted" />
      {/* @ts-expect-error a column sorts up, down or not at all */}
      <TableHead sort="up" />
      {/* @ts-expect-error sticky is true or pixels */}
      <TableCell sticky="left" />
      <TabsList size="sm" />
      {/* @ts-expect-error not a tabs size */}
      <TabsList size="lg" />
      <RadioGroup orientation="horizontal" aria-label="Open as" />
      {/* @ts-expect-error not an orientation */}
      <RadioGroup orientation="diagonal" aria-label="Open as" />
      {/* @ts-expect-error not a dialog size */}
      <DialogContent size="xl" />
      <AlertDialogAction variant="primary">Send</AlertDialogAction>
      {/* @ts-expect-error an alert's action is destructive or primary */}
      <AlertDialogAction variant="ghost">Delete</AlertDialogAction>
      <DropdownMenuItem variant="destructive">Delete line</DropdownMenuItem>
      <Alert tone="warn" variant="inset" role="status" />
      {/* @ts-expect-error not an alert tone */}
      <Alert tone="error" />
      {/* @ts-expect-error not an alert variant */}
      <Alert variant="toast" />
      <Toolbar aria-label="Title page tools">
        <ToolbarButton variant="ghost" size="icon-sm" aria-label="Smaller type">A−</ToolbarButton>
        {/* @ts-expect-error an icon-only tool with no name */}
        <ToolbarButton size="icon-sm">A−</ToolbarButton>
        <ToolbarToggleGroup type="single" size="sm" aria-label="Align" onValueChange={(v) => v.trim()} />
        {/* @ts-expect-error not a toggle group look */}
        <ToolbarToggleGroup type="multiple" variant="outline" aria-label="Style" />
      </Toolbar>
      {/* @ts-expect-error a toolbar must be named */}
      <Toolbar />
      <Combobox
        options={[{ value: 7, label: "Seven" }]}
        value={null}
        onValueChange={(n) => n.toFixed(0)}
      />
      <Combobox<number>
        options={[{ value: 7, label: "Seven" }]}
        value={null}
        // @ts-expect-error the value is the options' type, a number
        onValueChange={(s: string) => s}
      />
    </>
  );
}

// The table tools: hooks used as a table would use them.
export function TableToolChecks() {
  const columns = useColumnWidths({ storageKey: "k", usual: [100, 200], names: ["Code", "Name"], fill: 1 });
  // @ts-expect-error the usual widths are numbers
  useColumnWidths({ storageKey: "k", usual: ["100"], names: ["Code"] });
  // @ts-expect-error each column needs a name for its edge
  useColumnWidths({ storageKey: "k", usual: [100] });
  const drag = useRowDrag((from: number, to: number) => void [from, to]);
  const box = React.useRef<HTMLDivElement>(null);
  const sum = useSelectionSum(box, { figures: "td.num", also: "input[data-range]" });
  const cents: number | undefined = sum?.cents;
  return (
    <div ref={box}>
      <table {...columns.tableProps}>
        {columns.colgroup}
        <thead>
          <tr>
            <TableHead>Code</TableHead>
            <TableHead aside={columns.edge(1)}>Name</TableHead>
          </tr>
        </thead>
        <tbody>
          <TableRow {...drag.rowProps(0)}>
            <TableCell>{drag.handle(0, "row 1")}</TableCell>
          </TableRow>
        </tbody>
      </table>
      <SelectionSum sum={sum} format={(c) => `$${c / 100}`} title={String(cents)} />
      {/* @ts-expect-error the sum comes from useSelectionSum */}
      <SelectionSum sum={3} />
    </div>
  );
}

// Suggestions under a field the app owns.
export function SuggestionChecks() {
  const field = React.useRef<HTMLInputElement>(null);
  const lines = [{ value: "53", label: "Director of Photography", detail: "B Shooting crew", id: 7 }];
  const s = useSuggestions({ items: lines, open: true, onPick: (line, i) => void [line.id, i] });
  // @ts-expect-error an item needs a label
  useSuggestions({ items: [{ value: "1" }], open: true, onPick: () => {} });
  return (
    <>
      <input ref={field} {...s.inputProps} onKeyDown={(e) => void s.onKeyDown(e)} />
      <SuggestionList {...s.listProps} anchor={field} />
    </>
  );
}

// EditableCell: a field typed in like a spreadsheet's.
export function EditableCellChecks() {
  const ref = React.useRef<HTMLInputElement>(null);
  return (
    <>
      <EditableCell ref={ref} label="Rate" value="1,200.00" numeric formula="=800*1.5" onCommit={(t: string) => void t} />
      <EditableCell
        label="Line"
        value="53"
        onCommit={() => {}}
        onArrow={(from: HTMLElement, key: string) => from.tabIndex > 0 && key === "ArrowUp"}
        suggest={() => [{ value: "53", label: "Director of Photography", onPick: () => {} }]}
      />
      {/* @ts-expect-error a cell is a text or a date field */}
      <EditableCell label="Qty" value="1" onCommit={() => {}} type="number" />
      {/* @ts-expect-error a cell says what it is */}
      <EditableCell value="1" onCommit={() => {}} />
    </>
  );
}
