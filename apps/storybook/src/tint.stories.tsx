import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Badge } from "@ways-means/ui";

// Colours a person picks or a source brings, known only at runtime. They are
// sample data, so they're literal here; an app gets them from its data.
const samples = [
  { name: "Design", colour: "#2a9d8f" },
  { name: "Travel", colour: "#d1453b" },
  { name: "Studio", colour: "#8e5bd6" },
  { name: "Shared calendar", colour: "#c2880a" },
  { name: "Unset", colour: undefined },
];

// Set as close as possible to where it's read: on the item.
const tint = (colour: string | undefined) => (colour ? ({ "--wm-tint": colour } as CSSProperties) : undefined);

function Examples({ appearance }: { appearance: "light" | "dark" }) {
  return (
    <section
      data-wm-theme="means"
      data-theme={appearance}
      data-testid={appearance}
      className="flex flex-col gap-4 rounded-lg bg-card p-4 text-foreground"
    >
      <h2 className="m-0 text-small font-semibold text-muted-foreground">{appearance === "light" ? "Light" : "Dark"}</h2>
      <div className="flex flex-wrap gap-2">
        {samples
          .filter((s) => s.colour)
          .map((s) => (
            <Badge key={s.name} tint={s.colour!}>
              {s.name}
            </Badge>
          ))}
      </div>
      <div className="flex flex-col gap-1">
        {samples.map((s) => (
          <div key={s.name} style={tint(s.colour)} className="flex items-center gap-2">
            {/* A solid fill is for marks with no text. */}
            <span className="size-3 shrink-0 rounded-xs bg-tint" data-testid="swatch" />
            {/* A soft fill with an edge; text on it stays in foreground. */}
            <span className="flex-1 rounded-xs border-l-3 border-tint bg-tint/20 px-2 py-1 hover:bg-tint/35">{s.name}</span>
            {/* An outline: tells one kind of mark from another without a pattern. */}
            <span className="rounded-xs border border-dashed border-tint px-2 py-1 text-muted-foreground">Tentative</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Tint() {
  return (
    <main className="page">
      <h1>Tint</h1>
      <p className="intro">
        Some colours aren't the design's: a label's colour a person picked, or the colour a shared calendar brings. Set it on
        the element as <code>--wm-tint</code> and draw with the <code>tint</code> colour utilities: <code>bg-tint</code>,{" "}
        <code>bg-tint/20</code>, <code>border-tint</code>, <code>text-tint</code> and the rest. Unset, they are{" "}
        <code>muted-foreground</code>. Badge takes it as <code>tint</code>.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Examples appearance="light" />
        <Examples appearance="dark" />
      </div>
      <h2>Where a tint may carry text</h2>
      <ul>
        <li>A tint marks and groups; it doesn't carry meaning alone. Pair it with a label.</li>
        <li>
          Put text on a soft tint (<code>/16</code> to <code>/35</code>) in <code>foreground</code>. Don't set text in{" "}
          <code>text-tint</code>: a runtime colour may be too light on a card, or too dark in Dark. Large marks and icons are
          the exception.
        </li>
        <li>
          Solid fills (<code>bg-tint</code>) are for marks with no text: swatches and edges.
        </li>
        <li>
          Set <code>--wm-tint</code> on the item, not high up the page, so nothing inside picks up a stale colour.
        </li>
      </ul>
    </main>
  );
}

const meta: Meta = { title: "Tint", render: () => <Tint /> };
export default meta;

const bg = (element: Element) => getComputedStyle(element).backgroundColor;

export const RuntimeColour: StoryObj = {
  name: "Tint",
  play: async ({ canvasElement }) => {
    for (const appearance of ["light", "dark"]) {
      const section = canvasElement.querySelector(`[data-testid="${appearance}"]`)!;
      const badges = section.querySelectorAll('[data-slot="badge"]');
      await expect(badges.length).toBe(4);
      // Each badge is its colour at 16%, with text in foreground.
      await expect(bg(badges[0])).toMatch(/^oklab\(.+ \/ 0\.16\)$|^color\(srgb .+ \/ 0\.16\)$|^rgba\(42, 157, 143, 0\.16\)$/);
      await expect(getComputedStyle(badges[0]).color).toBe(getComputedStyle(section).color);
      const swatches = section.querySelectorAll('[data-testid="swatch"]');
      await expect(bg(swatches[0])).toBe("rgb(42, 157, 143)");
      // Unset falls back to muted-foreground.
      const muted = section.ownerDocument.createElement("span");
      muted.className = "text-muted-foreground";
      section.append(muted);
      await expect(bg(swatches[swatches.length - 1])).toBe(getComputedStyle(muted).color);
      muted.remove();
    }
  },
};
