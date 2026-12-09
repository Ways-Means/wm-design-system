// What a page with no build (a Claude artifact) loads: dist/browser.js is one
// module with React inside, and dist/ui.css is plain CSS.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (file: string) => readFileSync(new URL(`../dist/${file}`, import.meta.url), "utf8");

// Static imports (`import … from "x"`, `import "x"`) and dynamic `import("x")`.
const bareImports = (source: string) =>
  new Set(
    [
      ...source.matchAll(/\bimport\s*(?:[\w$*{}\s,]+?\s*from\s*)?"([^"]+)"/g),
      ...source.matchAll(/\bimport\(\s*"([^"]+)"\s*\)/g),
    ]
      .map((m) => m[1])
      .filter((spec) => !spec.startsWith(".")),
  );

describe("dist/browser.js", () => {
  it("imports nothing: React, ReactDOM and htm are inside", () => {
    expect([...bareImports(read("browser.js"))]).toEqual([]);
  });
  it("hands the page what it needs to render", async () => {
    const browser = (await import(new URL("../dist/browser.js", import.meta.url).href)) as Record<string, unknown>;
    for (const name of ["html", "render", "createRoot", "React", "Button", "Table", "useColumnWidths"])
      expect(browser[name], name).toBeDefined();
    const html = browser.html as (s: TemplateStringsArray, ...v: unknown[]) => { type: unknown };
    expect(html`<${browser.Button}>Save<//>`.type).toBe(browser.Button);
  });
  it("doesn't reach for Node", () => {
    const source = read("browser.js");
    expect(source).not.toMatch(/process\.env/);
    expect(source).not.toMatch(/\brequire\(/);
  });
});

describe("dist/ui.css", () => {
  const css = read("ui.css");
  it("is compiled: no Tailwind directives left", () => {
    expect(css).not.toMatch(/@import|@source|@theme|@utility|@apply/);
  });
  it("styles the components from the tokens", () => {
    expect(css).toContain(".bg-primary");
    expect(css).toMatch(/var\(--wm-primary\)/);
  });
});
