// How the selection sum reads a figure from a cell's text.
import { describe, expect, it } from "vitest";
import { figureOf } from "../src/components/table-tools";

describe("figureOf", () => {
  it("reads grouped figures in cents", () => {
    expect(figureOf("1,234.50")).toBe(123450);
    expect(figureOf(" $12 ")).toBe(1200);
    expect(figureOf(".5")).toBe(50);
  });
  it("reads a minus or parentheses as a negative", () => {
    expect(figureOf("(300.00)")).toBe(-30000);
    expect(figureOf("-5")).toBe(-500);
  });
  it("leaves out text, blanks and percentages", () => {
    expect(figureOf("")).toBeNull();
    expect(figureOf("22%")).toBeNull();
    expect(figureOf("not used")).toBeNull();
    expect(figureOf("1.2.3")).toBeNull();
  });
});
