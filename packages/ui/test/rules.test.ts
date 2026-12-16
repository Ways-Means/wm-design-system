// The rules every component follows (openspec/specs/components): only the
// tokens' values, no literal colours, no Tailwind default palette, no dark:,
// no arbitrary text sizes or letter spacing,
// every component exported, Badge's categories equal to the tokens', and a
// runtime colour set only as --wm-tint.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import tokens from "@ways-means/tokens/tokens.json";
import tokensPackage from "../../tokens/package.json";
import uiPackage from "../package.json";
import { badgeCategories } from "../src/components/badge";

const root = new URL("..", import.meta.url).pathname;
const componentDir = join(root, "src/components");
const componentFiles = readdirSync(componentDir).filter((f) => f.endsWith(".tsx"));
const sources = [
  ...componentFiles.map((f) => ({ name: `src/components/${f}`, text: readFileSync(join(componentDir, f), "utf8") })),
  { name: "dist/index.js", text: readFileSync(join(root, "dist/index.js"), "utf8") },
];

const palette =
  "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|black|white";
const forbidden: [string, RegExp][] = [
  ["literal hex colours", /#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{1,5})?\b/],
  ["literal colour functions", /\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb)\(/],
  ["Tailwind default palette classes", new RegExp(`\\b(?:bg|text|border|ring|fill|stroke|outline|from|to|via|shadow|accent|caret|decoration|divide|placeholder)-(?:${palette})(?:-\\d{2,3})?\\b`)],
  ["dark: variants", /\bdark:/],
  ["variables other than --wm-*", /var\(--(?!wm-)/],
  // Tailwind's -(--x) shorthand; Radix's own measurements (--radix-*) only size and place overlays.
  ["shorthand variables other than --wm-* and --radix-*", /-\(--(?!wm-|radix-)/],
  // A size is a role (text-caption, text-small …); only "inherit" may stay arbitrary.
  ["arbitrary text sizes", /text-\[length:(?!inherit\])/],
  ["arbitrary letter spacing", /tracking-\[/],
];

describe("components use only the tokens", () => {
  for (const { name, text } of sources) {
    for (const [what, pattern] of forbidden) {
      it(`${name} has no ${what}`, () => {
        expect(text.match(pattern)?.[0], `${name}: ${what}`).toBeUndefined();
      });
    }
  }
});

// A colour known only at runtime goes in as --wm-tint and is read with the tint
// utilities. `style` may still set layout (widths, offsets), but no colour and
// no other custom property.
const colourProperty =
  /^(?:color|background(?:Color|Image)?|border(?:Top|Right|Bottom|Left|Block|Inline)?(?:Color)?|outline(?:Color)?|fill|stroke|(?:box|text)Shadow|textDecoration(?:Color)?|caretColor|accentColor|columnRuleColor)$/;
const styleKeys = (text: string) =>
  [...text.matchAll(/\bstyle(?:=\{|:\s*)\{([^{}]*)\}/g)].flatMap((m) =>
    [...m[1].matchAll(/(?:^|[,{])\s*(["']?)(--?[\w-]+|\w+)\1\s*:/g)].map((k) => k[2]),
  );

describe("runtime colours", () => {
  for (const { name, text } of sources.filter((s) => s.name.startsWith("src/"))) {
    it(`${name} sets no colour through style, and no custom property but --wm-tint`, () => {
      const set = styleKeys(text).filter((key) => colourProperty.test(key) || (key.startsWith("--") && key !== "--wm-tint"));
      // Custom properties set from script anywhere in the file count too.
      const custom = [...text.matchAll(/["'](--[\w-]+)["']\s*:/g)].map((m) => m[1]).filter((key) => key !== "--wm-tint");
      expect([...set, ...custom], name).toEqual([]);
    });
  }
  it("Badge's tint is read with the tint utilities, which pass the colour rules", () => {
    const badge = readFileSync(join(componentDir, "badge.tsx"), "utf8");
    expect(badge).toContain('"--wm-tint": tint');
    expect(badge).toContain("bg-tint/16 text-foreground");
    for (const [what, pattern] of forbidden) {
      for (const utility of ["bg-tint", "bg-tint/20", "border-tint", "border-l-tint", "text-tint"]) {
        expect(utility.match(pattern)?.[0], `${utility}: ${what}`).toBeUndefined();
      }
    }
  });
});

describe("the package", () => {
  const index = readFileSync(join(root, "src/index.ts"), "utf8");
  it("exports every component file", () => {
    for (const file of componentFiles) expect(index, file).toContain(`"./components/${file.replace(/\.tsx$/, "")}"`);
  });
  it("documents every component in Storybook", () => {
    const stories = join(root, "../../apps/storybook/src/components");
    for (const file of componentFiles) {
      const name = file.replace(/\.tsx$/, "").replace(/(^|-)([a-z])/g, (_, __, c: string) => c.toUpperCase());
      for (const ext of [".stories.tsx", ".mdx"]) {
        expect(readdirSync(stories), `${name}${ext}`).toContain(`${name}${ext}`);
      }
    }
  });
  // A caret on a 0.x version (^0.6.0) leaves out the next minor, so a tokens
  // release broke installs. The range is plain comparators (">=0.6.0 <1.0.0"),
  // all of which this repo's tokens must meet. A pull request can raise the
  // range to a tokens minor its changesets add, so the tokens are taken at
  // the version the next release gives them (their version once released).
  it("accepts this repo's tokens as its peer", () => {
    const parts = (v: string) => v.split(".").map(Number);
    const compare = (a: number[], b: number[]) => {
      const i = a.findIndex((x, n) => x !== b[n]);
      return i < 0 ? 0 : Math.sign(a[i] - b[i]);
    };
    const changesetDir = join(root, "../../.changeset");
    const bumps = readdirSync(changesetDir)
      .filter((f) => f.endsWith(".md") && f !== "README.md")
      .flatMap((f) => [
        ...readFileSync(join(changesetDir, f), "utf8").matchAll(/^["']?@ways-means\/tokens["']?:\s*(patch|minor|major)\s*$/gm),
      ])
      .map((m) => m[1]);
    const [major, minor, patch] = parts(tokensPackage.version);
    const version = bumps.includes("major")
      ? [major + 1, 0, 0]
      : bumps.includes("minor")
        ? [major, minor + 1, 0]
        : bumps.includes("patch")
          ? [major, minor, patch + 1]
          : [major, minor, patch];
    for (const term of uiPackage.peerDependencies["@ways-means/tokens"].split(" ")) {
      const m = term.match(/^(>=|<=|>|<|=)?(\d+\.\d+\.\d+)$/);
      expect(m, `a range of plain comparators, not ${term}`).not.toBeNull();
      const c = compare(version, parts(m![2]));
      const holds = { ">=": c >= 0, "<=": c <= 0, ">": c > 0, "<": c < 0, "=": c === 0 }[m![1] ?? "="];
      expect(holds, `tokens ${version.join(".")} (${tokensPackage.version} with its changesets) against ${term}`).toBe(true);
    }
  });
  it("names the same cost categories as the tokens", () => {
    const fromTokens = new Set(
      tokens.roles.filter((r) => r.path.startsWith("color.category.")).map((r) => r.path.split(".")[2]),
    );
    expect(new Set(badgeCategories)).toEqual(fromTokens);
  });
});
