import { describe, expect, it } from "vitest";
import { edgeVariants } from "../src/lib/menu";

describe("the menus' optional edge", () => {
  it("is a 1px border in the border role when asked for", () => {
    expect(edgeVariants({ bordered: true }).split(" ")).toEqual(["border", "border-border"]);
  });
  it("is not there by default", () => {
    expect(edgeVariants({}).trim()).toBe("");
    expect(edgeVariants({ bordered: false }).trim()).toBe("");
  });
});
