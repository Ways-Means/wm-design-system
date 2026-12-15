// The icons (openspec/specs/icons): exactly the listed ones are exported, all
// from the vendored lucide set, and nothing here installs or imports an icon
// package.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import uiPackage from "../package.json";
import * as root from "../src/index";
import * as lucide from "../vendor/lucide-react/dist/esm/lucide-react.mjs";

// The list in specs/icons → Exported icons. Adding an icon changes it here too.
const listed = [
  "AArrowDownIcon",
  "AArrowUpIcon",
  "ArrowDownIcon",
  "ArrowUpIcon",
  "CheckIcon",
  "ChevronDownIcon",
  "ChevronRightIcon",
  "ChevronsUpDownIcon",
  "DotIcon",
  "EllipsisIcon",
  "GripVerticalIcon",
  "ListIndentDecreaseIcon",
  "ListIndentIncreaseIcon",
  "LockIcon",
  "PlusIcon",
  "SearchIcon",
  "XIcon",
  "ZoomInIcon",
  "ZoomOutIcon",
];

const iconPackage = /^(?:lucide-react|lucide-static|@lucide\/.+|react-icons(?:\/.*)?|@heroicons\/.+|@radix-ui\/react-icons|@tabler\/icons.*|@phosphor-icons\/.+)$/;

const repo = new URL("../../..", import.meta.url).pathname;
const scanned = ["packages/ui/src", "packages/ui/test", "packages/ui/scripts", "apps/storybook/src", "apps/storybook/.storybook"];
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path);
    return /\.(?:ts|tsx|mts|mjs|js|mdx)$/.test(name) ? [path] : [];
  });
// Static `import … from "x"`, side-effect `import "x"`, `import("x")` and `require("x")`.
const specifiers = (source: string) =>
  [...source.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*|\brequire\(\s*)["']([^"']+)["']/g)].map((m) => m[1]);
const sources = scanned.flatMap((dir) => files(join(repo, dir))).map((path) => ({
  name: relative(repo, path),
  specs: specifiers(readFileSync(path, "utf8")),
}));

describe("icon imports", () => {
  it("no file imports an icon package", () => {
    const stray = sources.flatMap(({ name, specs }) => specs.filter((s) => iconPackage.test(s)).map((s) => `${name} imports ${s}`));
    expect(stray).toEqual([]);
  });
  it("only src/icons.ts reaches into the vendored set", () => {
    const allowed = ["packages/ui/src/icons.ts", "packages/ui/test/icons.test.ts"];
    const direct = sources.filter(({ name, specs }) => !allowed.includes(name) && specs.some((s) => s.includes("vendor/lucide-react")));
    expect(direct.map(({ name }) => name)).toEqual([]);
  });
  it("the package depends on no icon package", () => {
    const deps = { ...uiPackage.dependencies, ...(uiPackage as { peerDependencies?: Record<string, string> }).peerDependencies };
    expect(Object.keys(deps).filter((name) => iconPackage.test(name))).toEqual([]);
  });
});

describe("exported icons", () => {
  // An export is an icon when it is one of the vendored set's components,
  // wherever in the package it was exported from.
  const vendored = new Set<unknown>(Object.values(lucide));
  const exported = Object.entries(root)
    .filter(([, value]) => vendored.has(value))
    .map(([name]) => name)
    .sort();

  it("are exactly the listed icons", () => {
    expect({ unlisted: exported.filter((n) => !listed.includes(n)), missing: listed.filter((n) => !exported.includes(n)) }).toEqual({
      unlisted: [],
      missing: [],
    });
  });

  for (const name of listed) {
    const Icon = (root as Record<string, unknown>)[name] as ComponentType<Record<string, unknown>>;
    it(`${name} draws a 24px currentColor svg, hidden unless named`, () => {
      const decorative = renderToStaticMarkup(createElement(Icon));
      expect(decorative).toMatch(/^<svg /);
      expect(decorative).toContain('viewBox="0 0 24 24"');
      expect(decorative).toContain('width="24"');
      expect(decorative).toContain('fill="none"');
      expect(decorative).toContain('stroke="currentColor"');
      expect(decorative).toContain('aria-hidden="true"');
      const named = renderToStaticMarkup(createElement(Icon, { "aria-label": "Named" }));
      expect(named).not.toContain("aria-hidden");
    });
  }
});
