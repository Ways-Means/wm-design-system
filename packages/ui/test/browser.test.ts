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
  it("holds only the exported icons, not the whole vendored set", () => {
    const source = read("browser.js");
    // Counts lucide's icon definitions; an icon drawn here has none, so the
    // first one needs its own check.
    const icons = new Set([...source.matchAll(/name:"([a-z0-9-]+)",size:24/g)].map((m) => m[1]));
    expect(icons.size).toBe(19);
    expect(source).toContain("m21 21-4.34-4.34"); // search
    expect(source).not.toContain("M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"); // trash, not exported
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
