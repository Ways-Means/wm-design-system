import { cva } from "class-variance-authority";

// The pill look Tabs and ToggleGroup share: a track on secondary, the chosen
// item lifted onto card. One source, so a choice beside tabs can't drift from
// them. The chosen item keeps its weight, so the bar doesn't shift as the
// choice moves.

export type SegmentedSize = "md" | "sm";

export const segmentedListVariants = cva("inline-flex w-fit items-center gap-0.5 bg-secondary p-0.5", {
  variants: {
    size: {
      md: "rounded-lg",
      sm: "rounded-md",
    },
  },
  defaultVariants: { size: "md" },
});

// A count (a Num) takes the label's size, in its colour at 70%: at least
// 5.6:1 on the track and on the chosen item, light and dark.
// Border, padding and background are set here, not left to the app: without
// Tailwind's preflight an app's own button rule would reach them.
export const segmentedItemVariants = cva(
  "inline-flex flex-1 shrink-0 cursor-pointer items-center justify-center gap-1.5 border-0 bg-transparent py-0 font-medium whitespace-nowrap text-foreground transition-[background-color,box-shadow] duration-(--wm-motion-duration-fast) ease-standard outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-card data-[state=active]:shadow-raised data-[state=on]:bg-card data-[state=on]:shadow-raised [&_[data-slot=num]]:text-[length:inherit] [&_[data-slot=num]]:text-foreground/70 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      size: {
        md: "h-control-sm rounded-md px-3 text-body",
        sm: "h-control-xs rounded-sm px-2.5 text-[length:var(--wm-size-text-sm)]",
      },
    },
    defaultVariants: { size: "md" },
  },
);

// An item lays out its label and count on one baseline: the item centres
// boxes, and a count in the mono face would sit higher than the label's text.
// Icons stay centred.
export const segmentedLabel = "inline-flex items-baseline gap-1.5 [&_svg]:self-center";
