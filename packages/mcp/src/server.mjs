#!/usr/bin/env node
// Read-only MCP server for the Ways & Means design tokens. It answers from
// the installed @ways-means/tokens build (dist/tokens.json) and never edits
// anything: the DTCG JSON in packages/tokens/src stays the only source.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const require = createRequire(import.meta.url);
const load = (name) => JSON.parse(readFileSync(require.resolve(name), "utf8"));
const tokens = load("@ways-means/tokens/tokens.json");
const { version } = load("@ways-means/tokens/package.json");

const appearances = Object.entries(tokens.themes).flatMap(([theme, { appearances }]) =>
  appearances.map((appearance) => `${theme}.${appearance}`),
);

// The variables an app sets to replace a role (the font roles), from tokens.json.
const customFonts = tokens.roles.filter((role) => role.custom).map((role) => role.custom);

const rules = [
  "Use roles (--wm-primary, --wm-background …), never primitives (--wm-palette-*) or raw values. A role is what a value is for; themes change its value.",
  "Pick a theme with data-wm-theme on <html> or on any element (means is the default when none is set). Pick light or dark with data-theme=\"light\"|\"dark\"; without it, the device decides. A theme with one appearance ignores data-theme.",
  "Load @ways-means/tokens/tokens.css once. With Tailwind v4 also import @ways-means/tokens/theme.css (bg-primary, text-muted-foreground, rounded-control …); with v3 use the @ways-means/tokens/tailwind-preset preset.",
  "Text on a fill uses that fill's pair: primary with primary-foreground, brand.orange with brand.orange-ink, category.<name>.bg with category.<name>.fg.",
  `To use an app's own typefaces, write a config with defineFonts from @ways-means/tokens/fonts and run wm-fonts to make its CSS (or set ${customFonts.join(" and ")} by hand); every theme, Tailwind font utility and component follows. Never override --wm-font-* or Tailwind's --font-*.`,
  "Never edit the built files (dist/). To change a token, change packages/tokens/src (DTCG JSON) and run npm test in packages/tokens. Figma and any app's dials are pushed from it, not read into it.",
  "If no role fits, say so and propose one; do not invent token names. Every name this server returns exists.",
];

const server = new McpServer({ name: "wm-design-system", version });
const annotations = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const respond = (data) => ({ content: [{ type: "text", text: JSON.stringify({ version, ...data }, null, 2) }] });
const failure = (data) => ({ ...respond(data), isError: true });

// Every name a role goes by, lower-cased, for lookups.
const namesOf = (role) =>
  [role.path, role.css, `var(${role.css})`, role.tailwind, role.shadcn, role.swift, role.means]
    .filter(Boolean)
    .map((name) => name.toLowerCase());

const themeSchema = z.enum(Object.keys(tokens.themes)).describe("Theme: " + Object.keys(tokens.themes).join(", "));
const appearanceSchema = z.enum(["light", "dark"]).optional().describe("Light or dark; omitted means every appearance the theme has.");

function valuesFor(role, theme, appearance) {
  return Object.fromEntries(
    Object.entries(role.values).filter(([key]) => {
      const [t, a] = key.split(".");
      return (!theme || t === theme) && (!appearance || a === appearance);
    }),
  );
}

server.registerTool(
  "get_system",
  {
    description:
      "Start here. The themes and their appearances, how to apply them on a page, which files to import, and the rules for using the tokens.",
    inputSchema: {},
    annotations,
  },
  async () =>
    respond({
      defaultTheme: tokens.defaultTheme,
      themes: tokens.themes,
      rules,
      imports: {
        css: "@ways-means/tokens/tokens.css",
        fonts: "@ways-means/tokens/fonts.css",
        fontsConfig: "@ways-means/tokens/fonts",
        tailwindV4: "@ways-means/tokens/theme.css",
        tailwindV3: "@ways-means/tokens/tailwind-preset",
        swift: "@ways-means/tokens/WMTokens.swift",
        json: "@ways-means/tokens/tokens.json",
      },
      counts: { roles: tokens.roles.length, primitives: tokens.primitives.length },
      groups: [...new Set(tokens.roles.map((role) => role.path.split(".").slice(0, -1).join(".") || role.path))],
    }),
);

server.registerTool(
  "find_tokens",
  {
    description:
      "Search roles by name in any form (token path, CSS variable, Tailwind, shadcn, Swift, The Means' old name), by purpose (\"error text\", \"panel\"), or by value (\"#ff5f1f\").",
    inputSchema: {
      query: z.string().min(1).max(200),
      theme: themeSchema.optional(),
      appearance: appearanceSchema,
      includePrimitives: z.boolean().default(false).describe("Also search the raw palette, sizes and typefaces."),
      limit: z.number().int().min(1).max(100).default(20),
    },
    annotations,
  },
  async ({ query, theme, appearance, includePrimitives, limit }) => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = tokens.roles.filter((role) => {
      const haystack = [
        ...namesOf(role),
        role.description.toLowerCase(),
        ...Object.values(role.values).flatMap(({ value, alias }) => [String(value).toLowerCase(), alias ?? ""]),
      ].join(" ");
      return words.every((word) => haystack.includes(word));
    });
    const primitives = includePrimitives
      ? tokens.primitives.filter((p) =>
          words.every((word) => `${p.path} ${p.css} ${String(p.value)}`.toLowerCase().includes(word)),
        )
      : [];
    return respond({
      total: matches.length,
      roles: matches.slice(0, limit).map((role) => ({ ...role, values: valuesFor(role, theme, appearance) })),
      ...(includePrimitives ? { primitives: primitives.slice(0, limit) } : {}),
    });
  },
);

server.registerTool(
  "get_token",
  {
    description:
      "One role by any of its names: token path (color.primary), CSS variable (--wm-primary), Tailwind (--color-primary), shadcn (primary), Swift (primary) or The Means' old variable (--accent-fill). Returns every name and its value in every theme. Unknown names are not guessed.",
    inputSchema: { name: z.string().min(1).max(200) },
    annotations,
  },
  async ({ name }) => {
    const wanted = name.trim().toLowerCase();
    const role = tokens.roles.find((r) => namesOf(r).includes(wanted));
    if (role) return respond({ role });
    const primitive = tokens.primitives.find((p) => [p.path, p.css].map((n) => n.toLowerCase()).includes(wanted));
    if (primitive) {
      const usedBy = tokens.roles
        .filter((r) => Object.values(r.values).some(({ alias }) => alias === primitive.path))
        .map((r) => r.path);
      return respond({ primitive, usedBy, note: "A primitive: use one of the roles in usedBy instead." });
    }
    // Near matches: roles sharing the most words with the name asked for.
    const words = wanted.replace(/^var\(|\)$/g, "").split(/[^a-z0-9]+/).filter((w) => w && !["wm", "color"].includes(w));
    const near = tokens.roles
      .map((r) => ({ path: r.path, score: words.filter((w) => namesOf(r).some((n) => n.includes(w))).length }))
      .filter((r) => r.score > 0)
      .sort((x, y) => y.score - x.score)
      .map((r) => r.path)
      .slice(0, 10);
    return failure({ error: "unknown_token", name, didYouMean: near, hint: "find_tokens searches by purpose or value." });
  },
);

server.registerTool(
  "get_theme",
  {
    description: "Every role's value in one theme and appearance, as CSS variable → value, with how to switch a page to it.",
    inputSchema: { theme: themeSchema, appearance: appearanceSchema },
    annotations,
  },
  async ({ theme, appearance }) => {
    const available = tokens.themes[theme].appearances;
    const chosen = appearance ?? available[0];
    if (!available.includes(chosen)) {
      return failure({ error: "no_such_appearance", theme, appearance: chosen, available });
    }
    const key = `${theme}.${chosen}`;
    return respond({
      theme,
      appearance: chosen,
      description: tokens.themes[theme].description,
      apply:
        available.length > 1
          ? `<html data-wm-theme="${theme}" data-theme="${chosen}">`
          : `<html data-wm-theme="${theme}">`,
      variables: Object.fromEntries(tokens.roles.map((role) => [role.css, role.values[key].value])),
    });
  },
);

server.registerTool(
  "compare_themes",
  {
    description: "Where themes and appearances differ: for each role, its value in each, listing only roles that are not the same everywhere.",
    inputSchema: {
      group: z.string().max(100).optional().describe("Only roles whose path starts with this, e.g. color.stage or font."),
    },
    annotations,
  },
  async ({ group }) => {
    const roles = tokens.roles.filter((role) => !group || role.path.startsWith(group));
    const differing = roles
      .filter((role) => new Set(appearances.map((key) => String(role.values[key].value))).size > 1)
      .map((role) => ({
        path: role.path,
        css: role.css,
        values: Object.fromEntries(appearances.map((key) => [key, role.values[key].value])),
      }));
    return respond({ appearances, differing: differing.length, same: roles.length - differing.length, roles: differing });
  },
);

server.registerResource(
  "tokens",
  "wm://tokens/tokens.json",
  { mimeType: "application/json", description: `Every token resolved, @ways-means/tokens ${version}` },
  async (uri) => ({ contents: [{ uri: uri.href, mimeType: "application/json", text: JSON.stringify(tokens) }] }),
);

await server.connect(new StdioServerTransport());
