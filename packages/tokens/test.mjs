// Run after build.mjs (npm test does both).
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const tokens = JSON.parse(await readFile(new URL("dist/tokens.json", import.meta.url), "utf8"));
const css = await readFile(new URL("dist/tokens.css", import.meta.url), "utf8");
const appearances = Object.entries(tokens.themes).flatMap(([theme, { appearances }]) =>
  appearances.map((appearance) => `${theme}.${appearance}`),
);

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
