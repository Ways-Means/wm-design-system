import * as React from "react";
import { cva } from "class-variance-authority";
import { ChevronDownIcon } from "lucide-react";
import { cn } from "../lib/cn";
import { useFieldControl } from "./field";
import { controlClasses } from "./input";

// Input's look, in two sizes; or, on a segmented track, no border on card,
// beside the track's items. The chevron is drawn over the select's right
// padding, so the browser's own arrow never shows.
const nativeSelectVariants = cva("appearance-none", {
  variants: {
    size: {
      md: "pr-7",
      sm: "h-control-sm pr-6 pl-2 text-[length:var(--wm-size-text-sm)]",
    },
    variant: {
      default: "",
      track: "rounded-md border-0 bg-card",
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
      },
    },
    defaultVariants: { size: "md" },
  },
);

export type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  /** `md` is a control's usual height; `sm` is `control.sm`, the height of a track's items. */
  size?: "md" | "sm";
  /** `track` sits on a segmented track beside its items: no border, on card. */
  variant?: "default" | "track";
};

/** The browser's own select, styled like Input. Right for dense views and long lists of plain options. */
function NativeSelect({
  className,
  size = "md",
  variant = "default",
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
      className={cn("relative w-fit has-[select:disabled]:opacity-50", className)}
    >
      <select
        data-slot="native-select"
        className={cn(controlClasses, nativeSelectVariants({ size, variant }))}
        {...control}
        {...props}
      />
      <ChevronDownIcon aria-hidden="true" data-slot="native-select-icon" className={chevronVariants({ size })} />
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
