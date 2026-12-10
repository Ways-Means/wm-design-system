// dist/variants.json: each component's visual props, which Figma's component
// sets are compared with on each release (see the figma spec).
import { spawnSync } from "node:child_process";
import { cpSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

type Prop = { values: (string | boolean)[]; default: string | boolean | null };
type Entry = { file: string; figma?: "none"; props: Record<string, Prop> };
const manifest = JSON.parse(readFileSync(new URL("../dist/variants.json", import.meta.url), "utf8")) as Record<
  string,
  Entry
>;

describe("dist/variants.json", () => {
  it("has Button's variants and sizes with their defaults", () => {
    expect(manifest.Button.props).toEqual({
      variant: { values: ["default", "primary", "destructive", "ghost", "link"], default: "default" },
      size: { values: ["md", "sm", "xs", "icon", "icon-sm"], default: "md" },
    });
  });
  it("has visual props that aren't cva props", () => {
    expect(manifest.DropdownMenuItem.props.variant).toEqual({ values: ["default", "destructive"], default: "default" });
    expect(manifest.DropdownMenuContent.props.bordered).toEqual({ values: [false, true], default: false });
    expect(manifest.Badge.props.category.values).toContain("petty-cash");
    expect(manifest.TabsList.props.size).toEqual({ values: ["md", "sm"], default: "md" });
  });
  it("lists a component without visual props, with none", () => {
    expect(manifest.Checkbox).toEqual({ file: "components/checkbox.tsx", props: {} });
  });
  it("leaves out props that change behaviour, not looks", () => {
    expect(manifest.Button.props).not.toHaveProperty("asChild");
    expect(manifest.ToggleGroup.props).not.toHaveProperty("type");
    expect(manifest.ResizeHandle.props).not.toHaveProperty("reverse");
  });
  it("marks what renders no look of its own, and only that", () => {
    expect(manifest.DialogTrigger.figma).toBe("none");
    expect(manifest.TooltipProvider.figma).toBe("none");
    expect(manifest.AlertDialogAction.figma).toBeUndefined();
    expect(manifest.ToolbarButton.figma).toBeUndefined();
  });
});

describe("build-variants.mjs", () => {
  it("fails when a cva() value reaches no component's props", () => {
    // A copy of src/ inside the package, so its imports still resolve.
    const copy = fileURLToPath(new URL("./.variants-src", import.meta.url));
    const out = fileURLToPath(new URL("./.variants-out.json", import.meta.url));
    try {
      cpSync(fileURLToPath(new URL("../src", import.meta.url)), copy, { recursive: true });
      const segmented = `${copy}/lib/segmented.ts`;
      writeFileSync(segmented, readFileSync(segmented, "utf8").replace(/(\bsm:\s*")/, 'lg: "h-10",\n      $1'));
      const run = spawnSync(
        process.execPath,
        [fileURLToPath(new URL("../build-variants.mjs", import.meta.url)), copy, out],
        { encoding: "utf8" },
      );
      expect(run.status).toBe(1);
      expect(run.stderr).toMatch(/lib\/segmented\.ts segmentedListVariants\.size: no exported component that calls it/);
    } finally {
      rmSync(copy, { recursive: true, force: true });
      rmSync(out, { force: true });
    }
  });
});
