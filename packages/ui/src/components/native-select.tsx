import * as React from "react";
import { cva } from "class-variance-authority";
import { ChevronDownIcon } from "lucide-react";
import { categoryClass, categoryColours, type Category } from "../lib/category";
import { cn } from "../lib/cn";
import { useFieldControl } from "./field";
import { controlClasses } from "./input";

// Input's look, in two sizes; on a segmented track, no border on card,
// beside the track's items; or in a table cell, filling it with no border or
// fill. The chevron is drawn over the select's right padding, so the
// browser's own arrow never shows.
const nativeSelectVariants = cva("appearance-none", {
  variants: {
    size: {
      md: "pr-7",
      sm: "h-control-sm pr-6 pl-2 text-[length:var(--wm-size-text-sm)]",
    },
    variant: {
      default: "",
      track: "rounded-md border-0 bg-card",
      // The cell's size, font size and colour; the ring inside its edges, so
      // it doesn't spill onto the cells beside it.
      cell: "h-full min-h-control-sm rounded-none border-0 bg-transparent pr-5 pl-1 text-[length:inherit] text-inherit focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
    },
  },
  defaultVariants: { size: "md", variant: "default" },
});

const chevronVariants = cva(
  "pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted-foreground",
  {
    variants: {
      size: {
        md: "right-2 size-3.5",
        sm: "right-1.5 size-3",
        cell: "right-1 size-3",
      },
    },
    defaultVariants: { size: "md" },
  },
);

export type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  /** `md` is a control's usual height; `sm` is `control.sm`, the height of a track's items. */
  size?: "md" | "sm";
  /** `track` sits on a segmented track beside its items: no border, on card. `cell` fills a table cell. */
  variant?: "default" | "track" | "cell";
  /** A cost category: drawn as a pill in its colours, as Badge's `category` is. */
  category?: Category;
};

/** The browser's own select, styled like Input. Right for dense views and long lists of plain options. */
function NativeSelect({
  className,
  size = "md",
  variant = "default",
  category,
  id,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  ...props
}: NativeSelectProps) {
  const control = useFieldControl({ id, "aria-describedby": describedBy, "aria-invalid": invalid });
  return (
    <div
      data-slot="native-select-wrapper"
      data-size={size}
      data-variant={variant}
      data-category={category}
      className={cn("relative w-fit has-[select:disabled]:opacity-50", variant === "cell" && "h-full w-full", className)}
    >
      <select
        data-slot="native-select"
        className={cn(
          controlClasses,
          nativeSelectVariants({ size, variant }),
          // A pill: its text set in from the rounded end; in a cell, 1px clear
          // of the rules above and below, so pills in rows next to each
          // other don't touch.
          category && cn(categoryClass(category), "rounded-full pl-2.5 font-medium"),
          category && variant === "cell" && "mt-px h-[calc(100%-2px)]",
        )}
        {...control}
        {...props}
      />
      <ChevronDownIcon
        aria-hidden="true"
        data-slot="native-select-icon"
        className={cn(
          chevronVariants({ size: variant === "cell" ? "cell" : size }),
          category && categoryColours[category].fg,
        )}
      />
    </div>
  );
}

export type NativeSelectOptionProps = React.ComponentProps<"option">;

function NativeSelectOption(props: NativeSelectOptionProps) {
  return <option data-slot="native-select-option" {...props} />;
}

export type NativeSelectOptGroupProps = React.ComponentProps<"optgroup">;

function NativeSelectOptGroup(props: NativeSelectOptGroupProps) {
  return <optgroup data-slot="native-select-optgroup" {...props} />;
}

export { NativeSelect, NativeSelectOption, NativeSelectOptGroup, nativeSelectVariants };
