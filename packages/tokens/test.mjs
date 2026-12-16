// Run after build.mjs (npm test does both).
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";

const tokens = JSON.parse(await readFile(new URL("dist/tokens.json", import.meta.url), "utf8"));
const css = await readFile(new URL("dist/tokens.css", import.meta.url), "utf8");
const appearances = Object.entries(tokens.themes).flatMap(([theme, { appearances }]) =>
  appearances.map((appearance) => `${theme}.${appearance}`),
);
const role = (path) => tokens.roles.find((r) => r.path === path);

// Every variable The Means had before the tokens (web/src/styles.css, :root).
const means = [
  "--paper", "--surface", "--ink", "--muted", "--rule", "--rule-strong", "--accent",
  "--accent-fill", "--on-accent", "--accent-wash", "--head", "--control", "--control-hover",
  "--bar", "--warn", "--warn-wash", "--bad", "--bad-wash", "--good", "--shadow", "--raised",
  "--radius", "--radius-panel", "--sans", "--mono",
];

test("every role has a value in every theme and appearance", () => {
  for (const role of tokens.roles) {
    for (const key of appearances) {
      assert.ok(role.values[key]?.value, `${role.path} in ${key}`);
    }
  }
});

test("every alias points at a primitive", () => {
  const primitives = new Set(tokens.primitives.map((p) => p.path));
  for (const role of tokens.roles) {
    for (const [key, { alias }] of Object.entries(role.values)) {
      if (alias) assert.ok(primitives.has(alias), `${role.path} in ${key} → ${alias}`);
    }
  }
});

test("every old The Means variable has exactly one role", () => {
  const mapped = tokens.roles.map((role) => role.means).filter(Boolean);
  assert.deepEqual([...mapped].sort(), [...means].sort());
});

test("names are unique in each place", () => {
  for (const field of ["path", "css", "tailwind", "swift"]) {
    const names = tokens.roles.map((role) => role[field]).filter(Boolean);
    assert.equal(new Set(names).size, names.length, field);
  }
});

test("tokens.css declares every role", () => {
  for (const role of tokens.roles) assert.ok(css.includes(`${role.css}:`), role.css);
});

test("every theme reads in Inter, except paper's print stack, with JetBrains Mono for figures and code", () => {
  for (const key of appearances) {
    assert.equal(role("font.mono").values[key].alias, "typeface.jetbrains-mono", key);
    assert.match(String(role("font.mono").values[key].value), /^'JetBrains Mono',.* monospace$/, key);
    if (key === "paper.light") continue;
    assert.equal(role("font.sans").values[key].alias, "typeface.inter", key);
    assert.match(String(role("font.sans").values[key].value), /^Inter,/, key);
  }
  // Helvetica as PDFs set it, so lines break where the PDF's do: not Helvetica Neue.
  assert.equal(role("font.sans").values["paper.light"].alias, "typeface.helvetica-pdf");
  assert.match(String(role("font.sans").values["paper.light"].value), /^Helvetica, Arial, 'Liberation Sans', sans-serif$/);
});

test("paper is a white page with black ink and rules, and means light underneath", () => {
  const value = (path, key) => role(path).values[key].value;
  for (const path of ["color.background", "color.card"]) assert.equal(value(path, "paper.light"), "#ffffff", path);
  for (const path of ["color.foreground", "color.card-foreground", "color.border"]) {
    assert.equal(value(path, "paper.light"), "#000000", path);
  }
  for (const path of ["color.primary", "color.ring", "color.accent", "color.popover", "color.muted-foreground", "shadow.popover"]) {
    assert.equal(value(path, "paper.light"), value(path, "means.light"), path);
  }
  assert.equal(value("text.base", "paper.light"), "12px");
  assert.equal(value("leading.base", "paper.light"), 1.25);
  assert.deepEqual(tokens.themes.paper.appearances, ["light"]);
  const blocks = [...css.matchAll(/\[data-wm-theme="paper"\][^{]*\{([^}]*)\}/g)].map((m) => m[1]);
  assert.equal(blocks.length, 1, "one paper block, no dark one");
  assert.match(blocks[0], /color-scheme: light;/);
});

test("the highlight is warn's colours, and a page's shadow the same everywhere", () => {
  for (const key of ["means.light", "means.dark"]) {
    assert.equal(role("color.highlight").values[key].alias, role("color.warn-wash").values[key].alias, key);
    assert.equal(role("color.highlight-foreground").values[key].alias, role("color.warn").values[key].alias, key);
  }
  const shadows = new Set(appearances.map((key) => role("shadow.page").values[key].value));
  assert.deepEqual([...shadows], ["0 1px 4px 0 rgba(0, 0, 0, 0.18), 0 10px 30px 0 rgba(0, 0, 0, 0.12)"]);
});

test("fonts.css loads every face from the package only, and tokens.css doesn't load it", async () => {
  const fonts = await readFile(new URL("dist/fonts.css", import.meta.url), "utf8");
  const urls = [...fonts.matchAll(/url\("([^"]+)"\)/g)].map((m) => m[1]);
  assert.deepEqual(urls, [
    "./fonts/InterVariable.woff2",
    "./fonts/InterVariable-Italic.woff2",
    "./fonts/JetBrainsMono-Variable.woff2",
    "./fonts/JetBrainsMono-Variable-Italic.woff2",
  ]);
  for (const url of urls) await readFile(new URL(`dist/${url.slice(2)}`, import.meta.url));
  assert.match(fonts, /font-family: "Inter";[^}]*font-weight: 100 900;/);
  assert.match(fonts, /font-family: "JetBrains Mono";[^}]*font-style: italic;[^}]*font-weight: 100 800;/);
  assert.doesNotMatch(css, /fonts\.css|@font-face/);
});

test("the package ships only fonts it may pass on, each with its licence", async () => {
  const shipped = (await readdir(new URL("dist/fonts/", import.meta.url))).sort();
  assert.deepEqual(shipped, [
    "Inter-OFL.txt",
    "InterVariable-Italic.woff2",
    "InterVariable.woff2",
    "JetBrainsMono-OFL.txt",
    "JetBrainsMono-Variable-Italic.woff2",
    "JetBrainsMono-Variable.woff2",
  ]);
  const fonts = await readFile(new URL("dist/fonts.css", import.meta.url), "utf8");
  assert.doesNotMatch(JSON.stringify(tokens) + fonts, /areal/i);
  // A typeface a theme uses is either shipped or on the device.
  const system = new Set(["typeface.system", "typeface.system-mono", "typeface.helvetica", "typeface.helvetica-pdf"]);
  for (const path of ["font.sans", "font.mono"]) {
    for (const key of appearances) {
      const alias = role(path).values[key].alias;
      if (system.has(alias)) continue;
      const family = String(tokens.primitives.find((p) => p.path === alias).value).split(",")[0].replace(/'/g, "");
      assert.match(fonts, new RegExp(`font-family: "${family}";`), `${key} ${path}`);
    }
  }
});

test("theme.css only points at --wm-* variables", async () => {
  const theme = await readFile(new URL("dist/theme.css", import.meta.url), "utf8");
  const declarations = theme.split("\n").filter((line) => line.trim().startsWith("--"));
  // A role, or an input with a role as its fallback.
  for (const line of declarations) {
    assert.match(line, /^ {2}--[a-z0-9-]+: var\(--wm-[a-z0-9-]+(, var\(--wm-[a-z0-9-]+\))?\);$/, line);
  }
  for (const name of ["--radius-md", "--radius-xl", "--shadow-xs", "--shadow-sm", "--shadow-md", "--shadow-lg", "--shadow-page"]) {
    assert.ok(declarations.some((line) => line.trim().startsWith(`${name}:`)), name);
  }
});

test("the modal backdrop is a translucent black in every appearance", () => {
  const role = tokens.roles.find((r) => r.path === "color.overlay");
  for (const key of appearances) assert.match(String(role.values[key].value), /^rgba\(0, 0, 0, 0\.\d+\)$/, key);
  assert.equal(role.values["means.light"].value, "rgba(0, 0, 0, 0.3)");
  assert.equal(role.values["means.dark"].value, "rgba(0, 0, 0, 0.5)");
});

test("event colours are the same in every theme and appearance", () => {
  for (const role of tokens.roles.filter((r) => r.path.startsWith("color.event."))) {
    const values = new Set(appearances.map((key) => role.values[key].value));
    assert.equal(values.size, 1, role.path);
  }
});

test("radius steps and layers increase in every theme", () => {
  const value = (path, key) => parseFloat(tokens.roles.find((r) => r.path === path).values[key].value);
  const increasing = (paths, key, strict) => {
    for (let i = 1; i < paths.length; i++) {
      const [a, b] = [value(paths[i - 1], key), value(paths[i], key)];
      assert.ok(strict ? a < b : a <= b, `${key}: ${paths[i - 1]} ${a} → ${paths[i]} ${b}`);
    }
  };
  for (const key of appearances) {
    increasing(["radius.xs", "radius.sm", "radius.default", "radius.lg", "radius.panel"], key, false);
    // Menus and popovers open from inside modals too, so they sit above them.
    increasing(["z.sticky", "z.dock", "z.modal", "z.popover", "z.toast"], key, true);
  }
});

test("only layers and durations have no Tailwind name, and Swift has no motion", () => {
  const unnamed = tokens.roles.filter((r) => !r.tailwind).map((r) => r.path);
  assert.ok(unnamed.length > 0);
  for (const path of unnamed) assert.match(path, /^(z\.|motion\.duration\.)/, path);
  for (const role of tokens.roles.filter((r) => r.path.startsWith("motion."))) assert.equal(role.swift, null, role.path);
});

test("text reads at 4.5:1 in The Means, the board and on paper", () => {
  const value = (path, key) => tokens.roles.find((r) => r.path === path).values[key].value;
  const luminance = (hex) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
    const linear = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
  };
  const contrast = (a, b) => {
    const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (high + 0.05) / (low + 0.05);
  };
  const pairs = [
    ["primary-foreground", "primary"],
    ["secondary-foreground", "secondary"],
    ["secondary-foreground", "secondary-hover"],
    ["foreground", "background"],
    ["foreground", "card"],
    ["muted-foreground", "background"],
    ["muted-foreground", "card"],
    ["muted-foreground", "muted"],
    ["accent-foreground", "accent"],
    ["accent-foreground", "background"],
    ["destructive", "destructive-wash"],
    ["destructive", "background"],
    ["warn", "warn-wash"],
    ["highlight-foreground", "highlight"],
    ["good", "good-wash"],
    ["good", "background"],
    ["good", "card"],
  ].map(([fg, bg]) => [`color.${fg}`, `color.${bg}`]);
  for (const role of tokens.roles.filter((r) => /^color\.category\..+\.fg$/.test(r.path))) {
    pairs.push([role.path, role.path.replace(/\.fg$/, ".bg")]);
  }
  const low = [];
  for (const key of ["means.light", "means.dark", "board.dark", "paper.light"]) {
    for (const [fg, bg] of pairs) {
      const ratio = contrast(value(fg, key), value(bg, key));
      if (ratio < 4.5) low.push(`${key}: ${fg} on ${bg} is ${ratio.toFixed(2)}`);
    }
  }
  assert.deepEqual(low, []);
});

test("each text role is its size step, and each tracking role its step, in every appearance", () => {
  const steps = {
    "text.caption": "size.text.xs",
    "text.small": "size.text.sm",
    "text.base": "size.text.base",
    "text.subtitle": "size.text.md",
    "text.title": "size.text.lg",
    "text.heading": "size.text.xl",
    "text.page-title": "size.text.2xl",
    "text.display": "size.text.3xl",
    "tracking.heading": "size.tracking.tight",
    "tracking.label": "size.tracking.wide",
    "tracking.caps": "size.tracking.caps",
  };
  // A printed page's body is set smaller: paper's base is the small step.
  const own = { "paper.light": { "text.base": "size.text.sm" } };
  for (const [path, alias] of Object.entries(steps)) {
    for (const key of appearances) assert.equal(role(path).values[key].alias, own[key]?.[path] ?? alias, `${path} in ${key}`);
  }
});

test("theme.css sets no stock Tailwind text or tracking step", async () => {
  const theme = await readFile(new URL("dist/theme.css", import.meta.url), "utf8");
  for (const name of ["xs", "sm", "base", "lg", "xl", "2xl"]) assert.doesNotMatch(theme, new RegExp(`--text-${name}:`));
  for (const name of ["tighter", "tight", "normal", "wide", "wider", "widest"]) {
    assert.doesNotMatch(theme, new RegExp(`--tracking-${name}:`));
  }
  for (const name of ["caption", "small", "subtitle", "title", "heading", "page-title", "display"]) {
    assert.match(theme, new RegExp(`--text-${name}: var\\(--wm-text-${name}\\);`));
    // Only the body size brings a line height; the others keep the one they inherit.
    assert.doesNotMatch(theme, new RegExp(`--text-${name}--line-height`));
  }
  for (const name of ["heading", "label", "caps"]) assert.match(theme, new RegExp(`--tracking-${name}: var\\(--wm-tracking-${name}\\);`));
});

test("only the font roles have a custom variable, and an app's value replaces them everywhere", () => {
  const custom = Object.fromEntries(tokens.roles.filter((r) => r.custom).map((r) => [r.path, r.custom]));
  assert.deepEqual(custom, { "font.sans": "--wm-custom-font-sans", "font.mono": "--wm-custom-font-mono" });
  for (const r of tokens.roles) assert.ok(r.custom === null || r.path in custom, r.path);
  // Each declaration of a font role falls back to that appearance's own stack,
  // which is its typeface's, so nothing changes until an app sets the variable.
  for (const [path, variable] of Object.entries(custom)) {
    const declared = [...css.matchAll(new RegExp(`${role(path).css}: (.+);`, "g"))].map((m) => m[1]);
    assert.equal(declared.length, css.match(/^\s*color-scheme:/gm).length, `${path} in every theme block`);
    const stacks = new Set(appearances.map((key) => role(path).values[key].value));
    for (const value of declared) {
      const m = value.match(new RegExp(`^var\\(${variable}, (.+)\\)$`));
      assert.ok(m, `${path}: ${value}`);
      assert.ok(stacks.has(m[1]), `${path} falls back to a stack it resolves to: ${m[1]}`);
    }
    for (const key of appearances) {
      const primitive = tokens.primitives.find((p) => p.path === role(path).values[key].alias);
      assert.equal(role(path).values[key].value, primitive.value, `${path} in ${key}`);
    }
  }
});

test("tint reads a colour set at runtime, which nothing in the system sets", async () => {
  const theme = await readFile(new URL("dist/theme.css", import.meta.url), "utf8");
  assert.match(theme, /^ {2}--color-tint: var\(--wm-tint, var\(--wm-muted-foreground\)\);$/m);
  const preset = (await import("./dist/tailwind-preset.cjs")).default;
  assert.equal(preset.theme.extend.colors.tint, "var(--wm-tint, var(--wm-muted-foreground))");
  // An input, not a role: no theme sets it and tokens.css doesn't define it.
  assert.doesNotMatch(css, /--wm-tint\s*:/);
  assert.equal(role("color.tint"), undefined);
  const roles = JSON.parse(await readFile(new URL("src/roles.json", import.meta.url), "utf8"));
  assert.ok(!JSON.stringify(roles).includes("tint"));
  assert.deepEqual(
    tokens.inputs.map(({ css, fallback, tailwind }) => ({ css, fallback, tailwind })),
    [{ css: "--wm-tint", fallback: "--wm-muted-foreground", tailwind: "--color-tint" }],
  );
  assert.match(tokens.inputs[0].description, /bg-tint\/20/);
});
