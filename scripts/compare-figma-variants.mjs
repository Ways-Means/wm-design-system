// Compare Figma's component sets with @ways-means/ui's variants.json. node compare-variants.mjs <variants.json> <figma-sets.json>
import { readFileSync } from "node:fs";
const [manifestFile, figmaFile] = process.argv.slice(2);
const manifest = JSON.parse(readFileSync(manifestFile, "utf8"));
const figma = JSON.parse(readFileSync(figmaFile, "utf8"));
// Allowed besides the manifest's props: state, Radix states, and a parent's props for parts styled from context.
const allowed = ["state", "checked", "pressed", "active", "open", "selected"];
const fromParent = { TabsTrigger: ["size"], ToggleGroupItem: ["variant", "size"], TableHead: ["variant"], ToolbarToggleItem: ["variant", "size"] };
const diffs = [];
for (const [name, entry] of Object.entries(manifest)) {
  if (entry.figma === "none") { if (figma[name]) diffs.push(`${name}: in Figma, but renders no look of its own`); continue; }
  const f = figma[name];
  if (!f) { diffs.push(`${name}: missing in Figma`); continue; }
  for (const [prop, { values, default: def }] of Object.entries(entry.props)) {
    const want = values.map(String);
    if (def === null) want.unshift(want.includes("none") ? "unset" : "none");
    const got = f[prop];
    if (!got) { diffs.push(`${name}.${prop}: missing in Figma`); continue; }
    const missing = want.filter((v) => !got.includes(v)), extra = got.filter((v) => !want.includes(v));
    if (missing.length || extra.length) diffs.push(`${name}.${prop}: Figma ${missing.length ? "lacks " + missing.join(", ") : ""}${extra.length ? " has extra " + extra.join(", ") : ""}`);
  }
  for (const prop of Object.keys(f)) if (!(prop in entry.props) && !allowed.includes(prop) && !(fromParent[name] ?? []).includes(prop)) diffs.push(`${name}.${prop}: in Figma only`);
}
for (const name of Object.keys(figma)) if (!manifest[name]) diffs.push(`${name}: in Figma, not in variants.json`);
const sets = Object.keys(manifest).filter((n) => manifest[n].figma !== "none").length;
console.log(`${sets} components expected, ${Object.keys(figma).length} in Figma, ${diffs.length} differences`);
for (const d of diffs) console.log("  " + d);
process.exit(diffs.length ? 1 : 0);
