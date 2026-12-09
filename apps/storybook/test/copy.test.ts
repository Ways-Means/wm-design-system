// Storybook describes the design system on its own terms: its prose doesn't
// talk about one app's internals (The Means' classes, issues, Mac app or
// dials). Sample content inside stories (budgets, costs, messages) may keep
// its subject matter, so only the docs pages, page titles and introductions,
// and the token and theme descriptions they show are checked.
import { readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";

const app = /The Means|the-means|the dials/;
const src = new URL("../src/", import.meta.url);
const files = (dir: URL): URL[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(new URL(`${e.name}/`, dir)) : [new URL(e.name, dir)],
  );

describe("Storybook's prose", () => {
  it("docs pages don't name The Means", () => {
    const hits = files(src)
      .filter((f) => f.pathname.endsWith(".mdx"))
      .flatMap((f) =>
        readFileSync(f, "utf8")
          .split("\n")
          .map((line, i) => [`${f.pathname.split("/src/")[1]}:${i + 1}`, line] as const)
          .filter(([, line]) => app.test(line)),
      );
    expect(hits).toEqual([]);
  });
  it("token page titles and introductions don't name The Means", () => {
    const pages = readFileSync(new URL("tokens.stories.tsx", src), "utf8");
    const prose = [...pages.matchAll(/(?:title|intro)="([^"]*)"/g)].map((m) => m[1]);
    expect(prose.length).toBeGreaterThan(5);
    expect(prose.filter((text) => app.test(text))).toEqual([]);
  });
  it("token and theme descriptions don't name The Means", () => {
    const require = createRequire(import.meta.url);
    const tokens = JSON.parse(readFileSync(require.resolve("@ways-means/tokens/tokens.json"), "utf8"));
    const descriptions = [
      ...Object.values(tokens.themes as Record<string, { description: string }>).map((t) => t.description),
      ...(tokens.roles as { description?: string }[]).map((r) => r.description ?? ""),
      ...(tokens.primitives as { description?: string }[]).map((p) => p.description ?? ""),
    ];
    expect(descriptions.filter((text) => app.test(text))).toEqual([]);
  });
});
