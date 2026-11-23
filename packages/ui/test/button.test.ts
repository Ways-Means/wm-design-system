import { describe, expect, it } from "vitest";
import { buttonVariants } from "../src/components/button";
import { cn } from "../src/lib/cn";

// The classes Button renders: cn() over its variants, as in button.tsx.
const classes = (variant: "default" | "link", size: "md" | "sm" | "xs") =>
  cn(buttonVariants({ variant, size })).split(" ");

describe("Button", () => {
  it("gives a link no control height or padding, at every size", () => {
    for (const size of ["md", "sm", "xs"] as const) {
      const link = classes("link", size);
      expect(link).toContain("h-auto");
      expect(link).toContain("px-0");
      expect(link.some((c) => c.startsWith("h-control-") || /^px-[1-9]/.test(c))).toBe(false);
    }
  });
  it("sets no vertical padding, so an app's button padding can't reach it", () => {
    for (const variant of ["default", "link"] as const) {
      expect(classes(variant, "md")).toContain("py-0");
    }
  });
  it("keeps the size's height and padding on other variants", () => {
    expect(classes("default", "md")).toEqual(expect.arrayContaining(["h-control-md", "px-3"]));
  });
});
