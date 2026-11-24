import { describe, expect, it } from "vitest";
import { cn } from "../src/lib/cn";
import { edgeVariants, menubarTriggerClasses } from "../src/lib/menu";

describe("the menus' optional edge", () => {
  it("is a 1px border in the border role when asked for", () => {
    expect(edgeVariants({ bordered: true }).split(" ")).toEqual(["border", "border-border"]);
  });
  it("is not there by default", () => {
    expect(edgeVariants({}).trim()).toBe("");
    expect(edgeVariants({ bordered: false }).trim()).toBe("");
  });
});

describe("the Menubar's trigger", () => {
  it("sets its own background and no vertical padding, so an app's button rule can't reach it", () => {
    const classes = cn(menubarTriggerClasses).split(" ");
    expect(classes).toContain("bg-transparent");
    expect(classes).toContain("py-0");
  });
  it("keeps the accent when open or focused", () => {
    const classes = cn(menubarTriggerClasses).split(" ");
    expect(classes).toEqual(expect.arrayContaining(["focus:bg-accent", "data-[state=open]:bg-accent"]));
  });
});
