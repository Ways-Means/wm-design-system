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

test("The Means uses Inter, with the system monospace", () => {
  const role = (path) => tokens.roles.find((r) => r.path === path);
  for (const key of ["means.light", "means.dark"]) {
    assert.match(String(role("font.sans").values[key].value), /^Inter,/, key);
    assert.match(String(role("font.mono").values[key].value), /^ui-monospace,/, key);
  }
});

test("fonts.css loads every face from the package only, and tokens.css doesn't load it", async () => {
  const fonts = await readFile(new URL("dist/fonts.css", import.meta.url), "utf8");
  const urls = [...fonts.matchAll(/url\("([^"]+)"\)/g)].map((m) => m[1]);
  assert.deepEqual(urls, [
    "./fonts/InterVariable.woff2",
    "./fonts/InterVariable-Italic.woff2",
    "./fonts/ABCArealVariable.woff2",
    "./fonts/ABCArealVariable.woff2",
  ]);
  for (const url of urls) await readFile(new URL(`dist/${url.slice(2)}`, import.meta.url));
  assert.match(fonts, /font-family: "Inter";[^}]*font-weight: 100 900;/);
  assert.match(fonts, /font-family: "ABC Areal";[^}]*font-weight: 400 700;/);
  assert.doesNotMatch(css, /fonts\.css|@font-face/);
});

test("Areal is a typeface to try, which no theme uses yet", () => {
  const areal = tokens.primitives.find((p) => p.path === "typeface.areal");
  assert.match(String(areal.value), /^'ABC Areal',.* sans-serif$/);
  for (const path of ["font.sans", "font.mono"]) {
    const role = tokens.roles.find((r) => r.path === path);
    for (const key of appearances) assert.notEqual(role.values[key].alias, "typeface.areal", `${key} ${path}`);
  }
});
