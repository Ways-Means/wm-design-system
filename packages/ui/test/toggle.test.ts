import { describe, expect, it } from "vitest";
import { buttonVariants } from "../src/components/button";
import { toggleVariants } from "../src/components/toggle";
import { segmentedItemVariants } from "../src/lib/segmented";
import { cn } from "../src/lib/cn";

// The height and padding classes a size gives.
const sizing = (classes: string) =>
  cn(classes)
    .split(" ")
    .filter((c) => /^(h|size|px)-/.test(c))
    .sort();

describe("Toggle", () => {
  it("has Button's sizes", () => {
    for (const size of ["md", "sm", "xs", "icon", "icon-sm"] as const) {
      expect(sizing(toggleVariants({ size })), size).toEqual(sizing(buttonVariants({ variant: "ghost", size })));
    }
  });
  it("sets no border or vertical padding, so an app's button rule can't reach it", () => {
    for (const classes of [toggleVariants({ size: "md" }), segmentedItemVariants({ size: "md" })]) {
      expect(cn(classes).split(" ")).toEqual(expect.arrayContaining(["border-0", "py-0", "bg-transparent"]));
    }
  });
});
