import * as React from "react";
import { Tabs as TabsPrimitive } from "radix-ui";
import { cn } from "../lib/cn";
import {
  segmentedItemVariants,
  segmentedLabel,
  segmentedListVariants,
  type SegmentedSize,
} from "../lib/segmented";

export type TabsProps = React.ComponentProps<typeof TabsPrimitive.Root>;

/**
 * Panels, one shown at a time, each chosen by its trigger. `activationMode`
 * `automatic` (default) opens a panel as the arrow keys reach its trigger;
 * `manual` waits for Enter or Space, for panels that are slow to open.
 */
function Tabs({ className, ...props }: TabsProps) {
  return <TabsPrimitive.Root data-slot="tabs" className={cn("flex flex-col gap-2", className)} {...props} />;
}

const TabsSizeContext = React.createContext<SegmentedSize>("md");

export type TabsListProps = React.ComponentProps<typeof TabsPrimitive.List> & {
  /** `md` (default), or `sm` for a small bar. Its triggers follow. */
  size?: SegmentedSize;
};

/** The triggers, on a track. One Tab stop; the arrow keys move within it. Give it `w-full` to spread the triggers evenly. */
function TabsList({ className, size = "md", ...props }: TabsListProps) {
  return (
    <TabsSizeContext.Provider value={size}>
      <TabsPrimitive.List
        data-slot="tabs-list"
        data-size={size}
        className={cn(segmentedListVariants({ size }), className)}
        {...props}
      />
    </TabsSizeContext.Provider>
  );
}

export type TabsTriggerProps = React.ComponentProps<typeof TabsPrimitive.Trigger>;

/** Shows its panel. Its label names the panel. A count goes after the label as a `Num`. */
function TabsTrigger({ className, asChild, children, ...props }: TabsTriggerProps) {
  const size = React.useContext(TabsSizeContext);
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(segmentedItemVariants({ size }), className)}
      asChild={asChild}
      {...props}
    >
      {asChild ? children : <span className={segmentedLabel}>{children}</span>}
    </TabsPrimitive.Trigger>
  );
}

export type TabsContentProps = React.ComponentProps<typeof TabsPrimitive.Content>;

/**
 * A panel, labelled by its trigger. Closed panels are unmounted, or hidden
 * with `forceMount`, even when given a display class such as `flex`.
 */
function TabsContent({ className, ...props }: TabsContentProps) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 rounded-control outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=inactive]:hidden", className)}
      {...props}
    />
  );
}

export { Tabs, TabsContent, TabsList, TabsTrigger };
