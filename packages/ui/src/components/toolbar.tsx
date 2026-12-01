import * as React from "react";
import { Toolbar as ToolbarPrimitive } from "radix-ui";
import { cn } from "../lib/cn";
import { segmentedItemVariants, segmentedListVariants, type SegmentedSize } from "../lib/segmented";
import { Button, type ButtonProps } from "./button";
import { toggleVariants } from "./toggle";
import { useRequiredValue, type ToggleGroupVariant } from "./toggle-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

export type ToolbarProps = Omit<React.ComponentProps<typeof ToolbarPrimitive.Root>, "aria-label"> & {
  /** What the tools act on: "Title page tools". */
  "aria-label": string;
};

/**
 * A named row of tools: buttons and groups of toggles. One Tab stop; the left
 * and right arrow keys move through every tool, across groups, and Home and
 * End go to the first and last. Not for a row of filters: a select or a text
 * field needs the arrow keys itself.
 */
function Toolbar({ className, ...props }: ToolbarProps) {
  return (
    <ToolbarPrimitive.Root
      data-slot="toolbar"
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-2 rounded-panel border border-border bg-card px-3 py-2",
        className,
      )}
      {...props}
    />
  );
}

// A tool named only by aria-label shows that name on hover and focus.
function Named(props: { label: string | undefined; children: React.ReactElement }) {
  if (!props.label) return props.children;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{props.children}</TooltipTrigger>
      <TooltipContent>{props.label}</TooltipContent>
    </Tooltip>
  );
}

export type ToolbarButtonProps = ButtonProps;

/** A Button in the toolbar's arrow-key order. `ghost` suits most tools. An icon-only one must be named, and shows its name in a Tooltip. */
function ToolbarButton(props: ToolbarButtonProps) {
  return (
    <Named label={props["aria-label"]}>
      <ToolbarPrimitive.Button asChild>
        <Button {...props} />
      </ToolbarPrimitive.Button>
    </Named>
  );
}

const ToolbarGroupContext = React.createContext<{ variant: ToggleGroupVariant; size: SegmentedSize }>({
  variant: "segmented",
  size: "md",
});

type GroupRootProps = React.ComponentProps<typeof ToolbarPrimitive.ToggleGroup>;
type SingleGroupProps = Extract<GroupRootProps, { type: "single" }>;
type MultipleGroupProps = Extract<GroupRootProps, { type: "multiple" }>;

export type ToolbarToggleGroupProps = (SingleGroupProps | MultipleGroupProps) & {
  /** `segmented` (default): the pill track, as Tabs. `ghost`: Toggle's look. */
  variant?: ToggleGroupVariant;
  /** `md` (default) or `sm`. */
  size?: SegmentedSize;
};

/**
 * Toggles that belong together: B/I/U (`multiple`), or alignment (`single`,
 * which can't be emptied). Name it with `aria-label`. Its items are in the
 * toolbar's arrow-key order; the group is read as a group.
 */
function ToolbarToggleGroup({
  className,
  variant = "segmented",
  size = "md",
  children,
  ...props
}: ToolbarToggleGroupProps) {
  // Radix reads a group in a toolbar as a toolbar or radio group of its own;
  // nested in the toolbar it is a group.
  const look = {
    role: "group",
    "data-slot": "toolbar-toggle-group",
    "data-variant": variant,
    "data-size": size,
    className: cn(
      variant === "segmented" ? segmentedListVariants({ size }) : "inline-flex w-fit items-center gap-0.5",
      className,
    ),
  };
  const items = <ToolbarGroupContext.Provider value={{ variant, size }}>{children}</ToolbarGroupContext.Provider>;
  if (props.type === "single") {
    return (
      <SingleGroup {...props} {...look}>
        {items}
      </SingleGroup>
    );
  }
  return (
    <ToolbarPrimitive.ToggleGroup {...props} {...look}>
      {items}
    </ToolbarPrimitive.ToggleGroup>
  );
}

function SingleGroup({ value, defaultValue, onValueChange, ...props }: SingleGroupProps) {
  return <ToolbarPrimitive.ToggleGroup {...props} {...useRequiredValue(value, defaultValue, onValueChange)} />;
}

export type ToolbarToggleItemProps = React.ComponentProps<typeof ToolbarPrimitive.ToggleItem>;

// A Tooltip's trigger sets its own data-state over the item's, so the on look
// is keyed to aria-pressed (multiple) and aria-checked (single) here.
const onLook = {
  segmented: "aria-pressed:bg-card aria-pressed:shadow-raised aria-checked:bg-card aria-checked:shadow-raised",
  ghost:
    "aria-pressed:bg-accent aria-pressed:text-accent-foreground aria-checked:bg-accent aria-checked:text-accent-foreground",
};

/** One toggle in a ToolbarToggleGroup; its look comes from the group. Named by `aria-label` (a symbol such as "B"), it shows that name in a Tooltip. */
function ToolbarToggleItem({ className, ...props }: ToolbarToggleItemProps) {
  const { variant, size } = React.useContext(ToolbarGroupContext);
  return (
    <Named label={props["aria-label"]}>
      <ToolbarPrimitive.ToggleItem
        data-slot="toolbar-toggle-item"
        className={cn(
          variant === "segmented" ? segmentedItemVariants({ size }) : toggleVariants({ size }),
          onLook[variant],
          className,
        )}
        {...props}
      />
    </Named>
  );
}

export type ToolbarSeparatorProps = React.ComponentProps<typeof ToolbarPrimitive.Separator>;

/** A rule between sets of tools that the gap alone doesn't separate. */
function ToolbarSeparator({ className, ...props }: ToolbarSeparatorProps) {
  return (
    <ToolbarPrimitive.Separator
      data-slot="toolbar-separator"
      className={cn("w-px self-stretch bg-border", className)}
      {...props}
    />
  );
}

export { Toolbar, ToolbarButton, ToolbarSeparator, ToolbarToggleGroup, ToolbarToggleItem };
