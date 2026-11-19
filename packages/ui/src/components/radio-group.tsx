import * as React from "react";
import { cva } from "class-variance-authority";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { cn } from "../lib/cn";
import { useFieldControl } from "./field";

const radioGroupVariants = cva("grid", {
  variants: {
    orientation: {
      vertical: "gap-2",
      horizontal: "grid-flow-col justify-start gap-x-4 gap-y-2",
    },
  },
  defaultVariants: { orientation: "vertical" },
});

export type RadioGroupProps = React.ComponentProps<typeof RadioGroupPrimitive.Root> & {
  /** `vertical` stacks the items; `horizontal` sets them in a row. The arrow keys follow. */
  orientation?: "vertical" | "horizontal";
};

/**
 * One choice of several. Name it with `aria-label`, or with a heading through
 * `aria-labelledby`. Tab enters and leaves it as one stop; the arrow keys move
 * and choose.
 */
function RadioGroup({
  className,
  orientation = "vertical",
  id,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  ...props
}: RadioGroupProps) {
  const control = useFieldControl({ id, "aria-describedby": describedBy, "aria-invalid": invalid });
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      orientation={orientation}
      className={cn(radioGroupVariants({ orientation }), className)}
      {...control}
      {...props}
    />
  );
}

export type RadioGroupItemProps = React.ComponentProps<typeof RadioGroupPrimitive.Item>;

/** One choice. Label it with a Label beside it (`htmlFor` its `id`), or wrap both in one Label. */
function RadioGroupItem({ className, ...props }: RadioGroupItemProps) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "peer relative flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-full border p-0 border-border-strong bg-card transition-colors outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[state=checked]:border-primary",
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator data-slot="radio-group-indicator" className="size-2 rounded-full bg-primary" />
    </RadioGroupPrimitive.Item>
  );
}

export { RadioGroup, RadioGroupItem, radioGroupVariants };
