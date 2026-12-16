// Badge's tint (openspec/specs/components): a runtime colour set as --wm-tint
// and drawn with the tint utilities; without it, Badge is as it was.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Badge, badgeCategories } from "../src";

const render = (props: Record<string, unknown>) => renderToStaticMarkup(createElement(Badge, props as never, "Design"));

describe("Badge's tint", () => {
  it("sets --wm-tint and data-tint, with a soft fill behind foreground text", () => {
    const html = render({ tint: "#2a9d8f" });
    expect(html).toContain('style="--wm-tint:#2a9d8f"');
    expect(html).toContain('data-tint=""');
    expect(html).toMatch(/class="[^"]*\bbg-tint\/16 text-foreground\b/);
    expect(html).not.toContain("data-tone");
    expect(html).not.toMatch(/bg-secondary|text-secondary-foreground/);
  });
  it("keeps a style passed with it", () => {
    expect(render({ tint: "#d1453b", style: { width: 40 } })).toContain('style="--wm-tint:#d1453b;width:40px"');
  });
  it("without it, sets no tint, property or style", () => {
    const cases = [
      ...[undefined, "neutral", "accent", "warn", "good", "destructive"].map((tone) => ({ tone })),
      ...badgeCategories.map((category) => ({ category })),
    ];
    for (const props of cases) {
      const html = render(props);
      expect(html, JSON.stringify(props)).not.toMatch(/data-tint|--wm-tint|style=|tint/);
    }
  });
});
