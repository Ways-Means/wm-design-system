import * as React from "react";
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import { cn } from "../lib/cn";
import {
  segmentedItemVariants,
  segmentedLabel,
  segmentedListVariants,
  type SegmentedSize,
} from "../lib/segmented";
import { toggleVariants } from "./toggle";

export type ToggleGroupVariant = "segmented" | "ghost";

const ToggleGroupContext = React.createContext<{ variant: ToggleGroupVariant; size: SegmentedSize }>({
  variant: "segmented",
  size: "md",
});

type ToggleGroupLook = {
  /** `segmented` (default): Tabs' track and lifted item. `ghost`: Toggle's look, no track, for toolbars. */
  variant?: ToggleGroupVariant;
  /** `md` (default) or `sm`. The items follow. */
  size?: SegmentedSize;
};

type RootProps = React.ComponentProps<typeof ToggleGroupPrimitive.Root>;
type SingleProps = Extract<RootProps, { type: "single" }>;
type MultipleProps = Extract<RootProps, { type: "multiple" }>;

export type ToggleGroupProps = (SingleProps | MultipleProps) & ToggleGroupLook;

/**
 * A row of toggles. `type="single"` picks one, and choosing it again keeps it
 * chosen, so the group always has a value; it is read as a radio group.
 * `type="multiple"` turns each on or off, read as a group of pressed buttons
 * (Radix would make it a `toolbar`). Name it with
 * `aria-label`. One Tab stop; the arrow keys move within it.
 */
function ToggleGroup({ className, variant = "segmented", size = "md", children, ...props }: ToggleGroupProps) {
  const look = {
    "data-slot": "toggle-group",
    "data-variant": variant,
    "data-size": size,
    className: cn(
      variant === "segmented" ? segmentedListVariants({ size }) : "inline-flex w-fit items-center gap-0.5",
      className,
    ),
  };
  const items = <ToggleGroupContext.Provider value={{ variant, size }}>{children}</ToggleGroupContext.Provider>;
  if (props.type === "single") {
    return (
      <SingleToggleGroup {...props} {...look}>
        {items}
      </SingleToggleGroup>
    );
  }
  return (
    <ToggleGroupPrimitive.Root role="group" {...props} {...look}>
      {items}
    </ToggleGroupPrimitive.Root>
  );
}

// Radix empties a single group when its chosen item is clicked again. Every
// such choice is a required mode, so the empty value is dropped, whether the
// group is controlled or not. Toolbar's single groups use it too.
export function useRequiredValue(
  value: string | undefined,
  defaultValue: string | undefined,
  onValueChange: ((value: string) => void) | undefined,
) {
  const [inner, setInner] = React.useState(defaultValue ?? "");
  return {
    value: value ?? inner,
    onValueChange: (next: string) => {
      if (next === "") return;
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    },
  };
}

function SingleToggleGroup({ value, defaultValue, onValueChange, ...props }: SingleProps) {
  return <ToggleGroupPrimitive.Root {...props} {...useRequiredValue(value, defaultValue, onValueChange)} />;
}

export type ToggleGroupItemProps = React.ComponentProps<typeof ToggleGroupPrimitive.Item>;

/** One toggle in the group. Its look and size come from the group. */
function ToggleGroupItem({ className, asChild, children, ...props }: ToggleGroupItemProps) {
  const { variant, size } = React.useContext(ToggleGroupContext);
  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      className={cn(variant === "segmented" ? segmentedItemVariants({ size }) : toggleVariants({ size }), className)}
      asChild={asChild}
      {...props}
    >
      {asChild || variant === "ghost" ? children : <span className={segmentedLabel}>{children}</span>}
    </ToggleGroupPrimitive.Item>
  );
}

export { ToggleGroup, ToggleGroupItem };
