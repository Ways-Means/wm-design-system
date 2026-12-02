import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../lib/cn";
import { useResizeDrag } from "../lib/resize";

// A line (dock edges, dividers, column edges) or a bar with a pill (the edge
// under a window). The element is the hit area; the line or pill is its
// ::after, shown in `ring` on hover, focus and drag.
const resizeHandleVariants = cva(
  "relative shrink-0 touch-none border-0 p-0 outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-ring after:absolute after:rounded-full hover:after:bg-ring focus-visible:after:bg-ring data-dragging:after:bg-ring",
  {
    variants: {
      orientation: {
        vertical: "w-3 cursor-col-resize self-stretch",
        horizontal: "h-3 cursor-row-resize",
      },
      variant: {
        line: "after:bg-transparent",
        bar: "bg-card after:bg-border-strong",
      },
    },
    compoundVariants: [
      { variant: "line", orientation: "vertical", className: "after:inset-y-0 after:left-1/2 after:w-0.5 after:-translate-x-1/2" },
      { variant: "line", orientation: "horizontal", className: "after:inset-x-0 after:top-1/2 after:h-0.5 after:-translate-y-1/2" },
      {
        variant: "bar",
        orientation: "vertical",
        className: "border-l border-border after:top-1/2 after:left-1 after:h-11 after:w-1 after:-translate-y-1/2",
      },
      {
        variant: "bar",
        orientation: "horizontal",
        className: "w-full border-t border-border after:top-1 after:left-1/2 after:h-1 after:w-11 after:-translate-x-1/2",
      },
    ],
    defaultVariants: { orientation: "vertical", variant: "line" },
  },
);

export type ResizeHandleProps = Omit<
  React.ComponentProps<"div">,
  "aria-label" | "defaultValue" | "onChange" | "children"
> & {
  /** What it sizes: "Width of the panels on the right". */
  "aria-label": string;
  /** `vertical` sits between things side by side and sets a width; `horizontal` sets a height. */
  orientation?: "vertical" | "horizontal";
  variant?: "line" | "bar";
  /** The size now, in the app's units. */
  value: number;
  min: number;
  max: number;
  /** How far an arrow key moves it, in the app's units. Shift moves four times as far. */
  step?: number;
  /** The app's units per pixel of pointer movement. */
  scale?: number;
  /** The value grows as the pointer moves left or up: a dock on the right, a panel below. */
  reverse?: boolean;
  /** The usual size, put back by a double click or Enter. */
  defaultValue?: number;
  /** Each move of the pointer, and each key. */
  onValueChange?: (value: number) => void;
  /** When the pointer comes up, and after each key: keep the size here. */
  onValueCommit?: (value: number) => void;
};

/**
 * A handle that sets one size. It reports values; the app lays out with them
 * and keeps them. Focusable unless the app gives it `tabIndex={-1}`.
 */
function ResizeHandle({
  className,
  orientation = "vertical",
  variant = "line",
  value,
  min,
  max,
  step = 8,
  scale = 1,
  reverse = false,
  defaultValue,
  onValueChange,
  onValueCommit,
  onKeyDown,
  onDoubleClick,
  tabIndex = 0,
  ...props
}: ResizeHandleProps) {
  const clamp = (v: number) => Math.min(max, Math.max(min, v));
  const sign = reverse ? -1 : 1;
  const start = React.useRef(value);
  const last = React.useRef(value);
  const set = (v: number) => {
    last.current = v;
    onValueChange?.(v);
  };
  const settle = (v: number) => {
    set(v);
    onValueCommit?.(v);
  };
  const onPointerDown = useResizeDrag({
    axis: orientation === "vertical" ? "x" : "y",
    onStart: () => {
      start.current = value;
      last.current = value;
    },
    onDelta: (px) => set(clamp(start.current + sign * px * scale)),
    onEnd: () => {
      if (last.current !== start.current) onValueCommit?.(last.current);
    },
  });
  const [less, more] = orientation === "vertical" ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"];
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      data-slot="resize-handle"
      data-orientation={orientation}
      data-variant={variant}
      tabIndex={tabIndex}
      className={cn(resizeHandleVariants({ orientation, variant }), className)}
      onPointerDown={onPointerDown}
      onDoubleClick={(e) => {
        onDoubleClick?.(e);
        if (!e.defaultPrevented && defaultValue !== undefined) settle(clamp(defaultValue));
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented) return;
        const by = step * (e.shiftKey ? 4 : 1) * sign;
        let next: number | undefined;
        if (e.key === more) next = value + by;
        else if (e.key === less) next = value - by;
        else if (e.key === "Home") next = min;
        else if (e.key === "End") next = max;
        else if (e.key === "Enter" && defaultValue !== undefined) next = defaultValue;
        if (next === undefined) return;
        e.preventDefault();
        e.stopPropagation();
        settle(clamp(next));
      }}
      {...props}
    />
  );
}

export { ResizeHandle, resizeHandleVariants };
