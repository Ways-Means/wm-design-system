// Talks to the server the way an MCP client does, over stdio, and checks
// each scenario in openspec/specs/mcp. Needs the tokens built (npm test at
// the repo root builds them first).
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { after, before, test } from "node:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const server = new URL("./src/server.mjs", import.meta.url).pathname;
const require = createRequire(import.meta.url);
const { version } = JSON.parse(readFileSync(require.resolve("@ways-means/tokens/package.json"), "utf8"));

const client = new Client({ name: "wm-design-system-test", version: "0" });
before(() => client.connect(new StdioClientTransport({ command: process.execPath, args: [server] })));
after(() => client.close());

async function call(name, args = {}) {
  const result = await client.callTool({ name, arguments: args });
  return { ...JSON.parse(result.content[0].text), isError: Boolean(result.isError) };
}

test("names itself after the installed tokens", () => {
  assert.deepEqual(client.getServerVersion(), { name: "wm-design-system", version });
});

test("lists its tools, all read-only, and the resource", async () => {
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map((t) => t.name).sort(), ["compare_themes", "find_tokens", "get_system", "get_theme", "get_token"]);
  for (const tool of tools) assert.equal(tool.annotations?.readOnlyHint, true, tool.name);
  const { resources } = await client.listResources();
  assert.deepEqual(resources.map((r) => r.uri), ["wm://tokens/tokens.json"]);
});

test("get_system lists the themes, with means as default", async () => {
  const system = await call("get_system");
  assert.equal(system.version, version);
  assert.equal(system.defaultTheme, "means");
  assert.deepEqual(
    Object.fromEntries(Object.entries(system.themes).map(([name, t]) => [name, t.appearances])),
    { means: ["light", "dark"], board: ["dark"], site: ["light"], paper: ["light"] },
  );
  assert.equal(system.imports.css, "@ways-means/tokens/tokens.css");
  assert.equal(system.imports.fonts, "@ways-means/tokens/fonts.css");
  assert.ok(system.rules.length > 0);
});

test("get_system says how to use an app's own fonts", async () => {
  const system = await call("get_system");
  assert.equal(system.imports.fontsConfig, "@ways-means/tokens/fonts");
  const rule = system.rules.find((r) => r.includes("defineFonts"));
  assert.match(rule, /wm-fonts/);
  assert.match(rule, /--wm-custom-font-sans and --wm-custom-font-mono/);
});

test("get_token shows a font role's custom variable", async () => {
  assert.equal((await call("get_token", { name: "font.mono" })).role.custom, "--wm-custom-font-mono");
  assert.equal((await call("get_token", { name: "color.primary" })).role.custom, null);
});

test("get_token finds a role by The Means' old name", async () => {
  const { role } = await call("get_token", { name: "--accent-fill" });
  assert.equal(role.path, "color.primary");
  assert.equal(role.values["site.light"].value, "#ff5f1f");
});

test("get_token finds a role by every other name", async () => {
  for (const name of ["color.primary", "--wm-primary", "var(--wm-primary)", "--color-primary", "primary", "COLOR.PRIMARY"]) {
    assert.equal((await call("get_token", { name })).role?.path, "color.primary", name);
  }
});

test("get_token gives a primitive and the roles that use it", async () => {
  const result = await call("get_token", { name: "palette.brand.orange" });
  assert.equal(result.primitive.value, "#ff5f1f");
  assert.ok(result.usedBy.includes("color.primary"));
  assert.ok(result.usedBy.includes("color.brand.orange"));
});

test("get_token does not invent an unknown token", async () => {
  const result = await call("get_token", { name: "--wm-brand-primary" });
  assert.equal(result.isError, true);
  assert.equal(result.error, "unknown_token");
  assert.ok(result.didYouMean.includes("color.primary"));
  assert.ok(result.didYouMean.some((path) => path.startsWith("color.brand.")));
});

test("find_tokens searches by value", async () => {
  const { roles } = await call("find_tokens", { query: "#ff5f1f" });
  const paths = roles.map((r) => r.path);
  assert.ok(paths.includes("color.brand.orange"));
  assert.ok(paths.includes("color.primary"));
});

test("find_tokens limits values to one theme appearance", async () => {
  const { roles } = await call("find_tokens", { query: "background", theme: "site", appearance: "light" });
  const background = roles.find((r) => r.path === "color.background");
  assert.deepEqual(Object.keys(background.values), ["site.light"]);
});

test("find_tokens leaves primitives out unless asked", async () => {
  assert.equal((await call("find_tokens", { query: "neutral" })).primitives, undefined);
  const { primitives } = await call("find_tokens", { query: "neutral", includePrimitives: true });
  assert.ok(primitives.some((p) => p.path === "palette.neutral.100"));
});

test("get_theme gives every role and how to apply it", async () => {
  const site = await call("get_theme", { theme: "site" });
  assert.equal(site.appearance, "light");
  assert.equal(site.apply, '<html data-wm-theme="site">');
  assert.equal(site.variables["--wm-background"], "#e4e4e4");
});

test("get_theme refuses an appearance the theme lacks", async () => {
  const result = await call("get_theme", { theme: "board", appearance: "light" });
  assert.equal(result.isError, true);
  assert.deepEqual(result.available, ["dark"]);
});

test("compare_themes: stage colours are the same everywhere", async () => {
  const result = await call("compare_themes", { group: "color.stage" });
  assert.equal(result.differing, 0);
  assert.equal(result.same, 4);
});

test("stdout carries only protocol messages", async () => {
  const child = spawn(process.execPath, [server], { stdio: ["pipe", "pipe", "ignore"] });
  let out = "";
  child.stdout.on("data", (chunk) => (out += chunk));
  child.stdin.write(
    `${JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "raw", version: "0" } } })}\n`,
  );
  await new Promise((resolve) => child.stdout.once("data", resolve));
  child.kill();
  const lines = out.trim().split("\n");
  assert.ok(lines.length > 0);
  for (const line of lines) assert.equal(JSON.parse(line).jsonrpc, "2.0");
});
