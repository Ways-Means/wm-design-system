// Builds every output from src/: the DTCG JSON is the only source.
//
//   dist/tokens.css          CSS variables (--wm-*) for every theme and appearance
//   dist/theme.css           Tailwind v4 @theme that points at those variables
//   dist/tailwind-preset.cjs Tailwind v3 preset, the same
//   dist/WMTokens.swift      SwiftUI values per theme and appearance
//   dist/tokens.json         every token resolved, with its name in each place;
//                            Storybook, Figma and DialKit read this
//   dist/fonts.css           @font-face for the typefaces the package ships,
//                            from dist/fonts/ (copied from src/fonts/)
//
// npm run build then compiles fonts/*.ts (an app's own font config and the
// wm-fonts command) into dist/fonts.js, dist/fonts.d.ts and dist/cli.js.
import StyleDictionary from "style-dictionary";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";

const here = (path) => new URL(path, import.meta.url).pathname;
const read = async (path) => JSON.parse(await readFile(here(path), "utf8"));

const { roles } = await read("src/roles.json");
const { $description, ...themes } = await read("src/themes.json");
const primitiveFiles = [here("src/primitives/color.json"), here("src/primitives/size.json")];
const defaultTheme = Object.keys(themes)[0];

// Style Dictionary resolves aliases and writes values the way CSS wants them.
async function resolve(files) {
  const sd = new StyleDictionary({
    source: [...primitiveFiles, ...files.map((file) => here(`src/themes/${file}`))],
    log: { warnings: "disabled", verbosity: "silent" },
    platforms: {
      css: { transforms: ["color/css", "shadow/css/shorthand", "fontFamily/css", "cubicBezier/css"] },
    },
  });
  const { allTokens } = await sd.getPlatformTokens("css");
  const tokens = new Map();
  for (const token of allTokens) {
    const original = token.original.$value;
    tokens.set(token.path.join("."), {
      type: token.$type,
      value: token.$value,
      alias: typeof original === "string" && original.startsWith("{") ? original.slice(1, -1) : null,
    });
  }
  return tokens;
}

// --wm-background, --wm-stage-production, --wm-radius, --wm-palette-gray-50 …
function cssName(path) {
  let parts = path.split(".");
  if (parts[0] === "color" && parts.length > 1) parts = parts.slice(1);
  if (parts.at(-1) === "default") parts = parts.slice(0, -1);
  return `--wm-${parts.join("-")}`;
}

// The Tailwind v4 theme variable a role becomes, or null for roles Tailwind
// has no namespace for (layers, durations), which apps use as --wm-* directly.
function tailwindName(path) {
  const [group, ...rest] = path.split(".");
  const name = rest.join("-");
  switch (group) {
    case "color": return `--color-${name}`;
    case "shadow": return `--shadow-${name}`;
    case "radius": return name === "default" ? "--radius-control" : `--radius-${name}`;
    case "font": return `--font-${name}`;
    // "body", not "base": Tailwind's text-base is 16px and other apps rely on it.
    case "text": return `--text-${name === "base" ? "body" : name}`;
    case "leading": return `--text-${name === "base" ? "body" : name}--line-height`;
    // tracking-heading, tracking-label, tracking-caps. Not Tailwind's own steps.
    case "tracking": return `--tracking-${name}`;
    // h-control-md, min-h-control-sm …
    case "control": return `--spacing-control-${name}`;
    case "z": return null;
    case "motion": return name === "ease" ? "--ease-standard" : null;
  }
  throw new Error(`no Tailwind name for ${path}`);
}

function swiftName(path) {
  let parts = path.split(".");
  if (parts[0] === "color") parts = parts.slice(1);
  if (parts.at(-1) === "default") parts = parts.slice(0, -1);
  const words = parts.flatMap((part) => part.split("-"));
  return words.map((word, i) => (i ? word[0].toUpperCase() + word.slice(1) : word)).join("");
}

// Resolve every theme and appearance, and make sure each gives every role a value.
const primitives = await resolve([]);
const resolved = {};
const missing = [];
for (const [theme, { appearances }] of Object.entries(themes)) {
  for (const [appearance, files] of Object.entries(appearances)) {
    const tokens = await resolve(files);
    resolved[`${theme}.${appearance}`] = tokens;
    for (const role of roles) {
      if (!tokens.has(role.path)) missing.push(`${theme}.${appearance}: ${role.path}`);
    }
    for (const path of tokens.keys()) {
      if (!primitives.has(path) && !roles.some((role) => role.path === path)) {
        missing.push(`${theme}.${appearance}: ${path} has a value but is not in roles.json`);
      }
    }
  }
}
if (missing.length) {
  console.error(`Roles without a value:\n  ${missing.join("\n  ")}`);
  process.exit(1);
}

// tokens.css. A role with a custom variable (the font roles) takes the app's
// value when it is set on the element or an ancestor, and its own otherwise.
const declarations = (tokens, indent) =>
  roles
    .map((role) => {
      const { value } = tokens.get(role.path);
      return `${indent}${cssName(role.path)}: ${role.custom ? `var(${role.custom}, ${value})` : value};`;
    })
    .join("\n");

function block(selectors, body, scheme, indent = "") {
  return `${indent}${selectors.join(`,\n${indent}`)} {\n${body}\n${indent}  color-scheme: ${scheme};\n${indent}}`;
}

const css = [
  "/* Generated by @ways-means/tokens from src/. Edit the JSON, not this file. */",
  "",
  ":root {",
  [...primitives].map(([path, token]) => `  ${cssName(path)}: ${token.value};`).join("\n"),
  "}",
];
for (const [theme, { appearances }] of Object.entries(themes)) {
  const scope =
    theme === defaultTheme
      ? [":root", `[data-wm-theme="${theme}"]`]
      : [`:root[data-wm-theme="${theme}"]`, `[data-wm-theme="${theme}"]`];
  const with_ = (suffix) => scope.map((selector) => selector + suffix);
  const names = Object.keys(appearances);
  css.push("", `/* ${theme} */`);
  if (names.length === 1) {
    const [only] = names;
    css.push(block(scope, declarations(resolved[`${theme}.${only}`], "  "), only));
    continue;
  }
  const light = resolved[`${theme}.light`];
  const dark = resolved[`${theme}.dark`];
  css.push(block(scope, declarations(light, "  "), "light"));
  css.push(
    "@media (prefers-color-scheme: dark) {",
    block(with_(':not([data-theme="light"])'), declarations(dark, "    "), "dark", "  "),
    "}",
  );
  css.push(block(with_('[data-theme="dark"]'), declarations(dark, "  "), "dark"));
}

// theme.css: Tailwind v4. `inline` so utilities follow the variables when a theme changes.
// Tailwind's own radius and shadow steps, pointed at the roles, so stock
// shadcn/ui classes (rounded-md, shadow-xs …) take the tokens.
const scale = {
  "--radius-md": "radius.default",
  "--radius-xl": "radius.panel",
  "--shadow-xs": "shadow.raised",
  "--shadow-sm": "shadow.panel",
  "--shadow-md": "shadow.popover",
  "--shadow-lg": "shadow.dialog",
};
// Inputs: custom properties an element sets at runtime, such as a colour that
// comes with the data. They are not roles, so no theme sets them and tokens.css
// doesn't define them; utilities read them where they're used, with a fallback
// for when nothing is set.
const inputs = [
  {
    css: "--wm-tint",
    fallback: "color.muted-foreground",
    tailwind: "--color-tint",
    description:
      "A colour known only at runtime (a label's chosen colour, an external source's colour), set inline on the element that shows it or on a container. The tint colour utilities read it: bg-tint, bg-tint/20 for a soft fill, border-tint, border-l-tint, text-tint, ring-tint, outline-tint, fill-tint and stroke-tint. Unset, it is muted-foreground.",
  },
];
const inputValue = (input) => `var(${input.css}, var(${cssName(input.fallback)}))`;
const named = roles.filter((role) => tailwindName(role.path));
const tailwind = [
  "/* Generated by @ways-means/tokens. Use after @import \"tailwindcss\" and @ways-means/tokens/tokens.css. */",
  "@theme inline {",
  ...named.map((role) => `  ${tailwindName(role.path)}: var(${cssName(role.path)});`),
  ...Object.entries(scale).map(([name, path]) => `  ${name}: var(${cssName(path)});`),
  ...inputs.map((input) => `  ${input.tailwind}: ${inputValue(input)};`),
  "}",
];

// tailwind-preset.cjs: Tailwind v3.
const preset = { colors: {}, borderRadius: {}, boxShadow: {}, fontFamily: {}, fontSize: {}, letterSpacing: {}, spacing: {}, transitionTimingFunction: {} };
for (const role of named) {
  const key = tailwindName(role.path).replace(/^--[a-z]+-/, "").replace(/--line-height$/, "");
  const value = `var(${cssName(role.path)})`;
  const group = role.path.split(".")[0];
  if (group === "color") preset.colors[key] = value;
  if (group === "radius") preset.borderRadius[key] = value;
  if (group === "shadow") preset.boxShadow[key] = value;
  if (group === "font") preset.fontFamily[key] = value;
  // The body size brings its line height; the other sizes keep the one they inherit.
  if (group === "text") preset.fontSize[key] = key === "body" ? [value, { lineHeight: "var(--wm-leading-base)" }] : value;
  if (group === "tracking") preset.letterSpacing[key] = value;
  if (group === "control") preset.spacing[key] = value;
  if (group === "motion") preset.transitionTimingFunction[key] = value;
}
for (const [name, path] of Object.entries(scale)) {
  const [, group, key] = name.match(/^--([a-z]+)-(.+)$/);
  preset[group === "radius" ? "borderRadius" : "boxShadow"][key] = `var(${cssName(path)})`;
}
for (const input of inputs) preset.colors[input.tailwind.replace(/^--color-/, "")] = inputValue(input);
const presetSource = `// Generated by @ways-means/tokens. Needs @ways-means/tokens/tokens.css on the page.\nmodule.exports = { theme: { extend: ${JSON.stringify(preset, null, 2)} } };\n`;

// WMTokens.swift
function rgba(value) {
  const hex = value.match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/i);
  if (hex) {
    const n = (i) => parseInt(hex[1].slice(i, i + 2), 16);
    return [n(0), n(2), n(4), hex[2] ? parseInt(hex[2], 16) / 255 : 1];
  }
  const fn = value.match(/^rgba?\(([^)]+)\)$/);
  if (fn) {
    const [r, g, b, a = 1] = fn[1].split(",").map(Number);
    return [r, g, b, a];
  }
  throw new Error(`cannot read colour ${value}`);
}
const fixed = (n) => Number(n.toFixed(4));
const swift = [
  "// Generated by @ways-means/tokens from src/. Edit the JSON, not this file.",
  "import SwiftUI",
  "",
  "public enum WMTokens {",
];
for (const [theme, { appearances }] of Object.entries(themes)) {
  swift.push(`  public enum ${theme[0].toUpperCase() + theme.slice(1)} {`);
  for (const appearance of Object.keys(appearances)) {
    const tokens = resolved[`${theme}.${appearance}`];
    swift.push(`    public enum ${appearance[0].toUpperCase() + appearance.slice(1)} {`);
    for (const role of roles) {
      const { type, value } = tokens.get(role.path);
      if (type === "color") {
        const [r, g, b, a] = rgba(value);
        swift.push(
          `      public static let ${swiftName(role.path)} = Color(.sRGB, red: ${fixed(r / 255)}, green: ${fixed(g / 255)}, blue: ${fixed(b / 255)}, opacity: ${fixed(a)})`,
        );
      } else if (type === "dimension") {
        swift.push(`      public static let ${swiftName(role.path)}: CGFloat = ${parseFloat(value)}`);
      } else if (type === "number") {
        swift.push(`      public static let ${swiftName(role.path)}: CGFloat = ${value}`);
      }
    }
    swift.push("    }");
  }
  swift.push("  }");
}
swift.push("}", "");

// tokens.json
const json = {
  $description: "Every token resolved. Generated by @ways-means/tokens; do not edit.",
  defaultTheme,
  themes: Object.fromEntries(
    Object.entries(themes).map(([name, theme]) => [
      name,
      { description: theme.description, appearances: Object.keys(theme.appearances) },
    ]),
  ),
  primitives: [...primitives].map(([path, token]) => ({ path, type: token.type, value: token.value, css: cssName(path) })),
  roles: roles.map((role) => ({
    path: role.path,
    type: resolved[`${defaultTheme}.light`].get(role.path).type,
    description: role.description,
    css: cssName(role.path),
    tailwind: tailwindName(role.path),
    shadcn: role.shadcn ?? null,
    // WMTokens.swift has colours, sizes and numbers; shadows and font stacks stay CSS-only.
    swift: ["color", "dimension", "number"].includes(resolved[`${defaultTheme}.light`].get(role.path).type)
      ? swiftName(role.path)
      : null,
    means: role.means ?? null,
    custom: role.custom ?? null,
    values: Object.fromEntries(
      Object.entries(resolved).map(([key, tokens]) => {
        const { value, alias } = tokens.get(role.path);
        return [key, { value, alias }];
      }),
    ),
  })),
  inputs: inputs.map((input) => ({
    css: input.css,
    description: input.description,
    fallback: cssName(input.fallback),
    tailwind: input.tailwind,
    value: inputValue(input),
  })),
};

// The typefaces devices don't have, so the package ships them; apps opt in by
// importing fonts.css, and a face is only downloaded once text uses it. One
// variable file per style covers every weight. Only faces the package may
// pass on (both SIL OFL) are shipped, since it is public.
const faces = [
  { family: "Inter", style: "normal", weight: "100 900", file: "InterVariable.woff2" },
  { family: "Inter", style: "italic", weight: "100 900", file: "InterVariable-Italic.woff2" },
  { family: "JetBrains Mono", style: "normal", weight: "100 800", file: "JetBrainsMono-Variable.woff2" },
  { family: "JetBrains Mono", style: "italic", weight: "100 800", file: "JetBrainsMono-Variable-Italic.woff2" },
];
const fontFace = ({ family, style, weight, file }) =>
  [
    "@font-face {",
    `  font-family: "${family}";`,
    `  font-style: ${style};`,
    `  font-weight: ${weight};`,
    "  font-display: swap;",
    `  src: url("./fonts/${file}") format("woff2");`,
    "}",
  ].join("\n");
const fonts = [
  [
    "/* Generated by @ways-means/tokens.",
    "   Inter (rsms/inter v4.1, SIL OFL 1.1: fonts/Inter-OFL.txt).",
    "   JetBrains Mono (JetBrains/JetBrainsMono 02bb50b, SIL OFL 1.1: fonts/JetBrainsMono-OFL.txt). */",
  ].join("\n"),
  ...faces.map(fontFace),
];

await mkdir(here("dist"), { recursive: true });
// The font files and their licences; the README stays in the source.
await rm(here("dist/fonts"), { recursive: true, force: true });
await cp(here("src/fonts"), here("dist/fonts"), {
  recursive: true,
  filter: (from) => !from.endsWith("README.md"),
});
await Promise.all([
  writeFile(here("dist/fonts.css"), `${fonts.join("\n\n")}\n`),
  writeFile(here("dist/tokens.css"), `${css.join("\n")}\n`),
  writeFile(here("dist/theme.css"), `${tailwind.join("\n")}\n`),
  writeFile(here("dist/tailwind-preset.cjs"), presetSource),
  writeFile(here("dist/WMTokens.swift"), swift.join("\n")),
  writeFile(here("dist/tokens.json"), `${JSON.stringify(json, null, 2)}\n`),
]);
console.log(
  `built ${roles.length} roles × ${Object.keys(resolved).length} theme appearances, ${primitives.size} primitives`,
);
