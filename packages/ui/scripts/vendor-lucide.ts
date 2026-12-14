// Copies the whole lucide icon set into vendor/lucide-react/, so the package
// owns its icons and depends on no icon package (see openspec/specs/icons).
//
//   node scripts/vendor-lucide.ts 1.75.0
//
// Takes lucide-react's published ESM build as it is: every dist/esm module,
// its typings beside the barrel, the licence and a trimmed package.json that
// keeps "sideEffects": false, so the bundler drops the icons src/icons.ts
// doesn't export. Source maps aren't copied, and each module's
// sourceMappingURL comment goes with them. The directory is replaced
// wholesale; this script is the only thing that changes it.
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const version = process.argv[2];
if (!version || !/^\d+\.\d+\.\d+$/.test(version)) {
  console.error("usage: node scripts/vendor-lucide.ts <version>, e.g. 1.75.0");
  process.exit(1);
}

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "vendor", "lucide-react");
const tmp = mkdtempSync(join(tmpdir(), "vendor-lucide-"));

try {
  execFileSync("npm", ["pack", `lucide-react@${version}`, "--pack-destination", tmp, "--silent"], { stdio: ["ignore", "ignore", "inherit"] });
  execFileSync("tar", ["xzf", join(tmp, `lucide-react-${version}.tgz`), "-C", tmp]);
  const pkg = join(tmp, "package");
  const meta = JSON.parse(readFileSync(join(pkg, "package.json"), "utf8"));
  if (meta.version !== version) throw new Error(`packed ${meta.version}, expected ${version}`);

  rmSync(out, { recursive: true, force: true });

  const esm = join(pkg, "dist", "esm");
  const modules = walk(esm).filter((file) => file.endsWith(".mjs"));
  for (const file of modules) {
    const to = join(out, "dist", "esm", relative(esm, file));
    mkdirSync(dirname(to), { recursive: true });
    writeFileSync(to, readFileSync(file, "utf8").replace(/\n\/\/# sourceMappingURL=\S+\n?$/, "\n"));
  }
  copyFileSync(join(pkg, "dist", "lucide-react.d.ts"), join(out, "dist", "esm", "lucide-react.d.mts"));
  copyFileSync(join(pkg, "LICENSE"), join(out, "LICENSE"));

  const trimmed = { name: meta.name, version: meta.version, license: meta.license, homepage: meta.homepage, sideEffects: false };
  writeFileSync(join(out, "package.json"), `${JSON.stringify(trimmed, null, 2)}\n`);

  const icons = readdirSync(join(out, "dist", "esm", "icons")).filter((name) => name !== "index.mjs").length;
  writeFileSync(
    join(out, "README.md"),
    `# lucide-react ${version}, vendored

The whole lucide icon set (${icons} icons) as \`lucide-react@${version}\` publishes
its ESM build, copied in by \`packages/ui/scripts/vendor-lucide.ts\`. Don't edit
these files: run the script with a newer version instead, through a change.

Only the icons \`packages/ui/src/icons.ts\` exports reach \`@ways-means/ui\`.
To add one, export it there (see \`openspec/specs/icons\`).

Changed from the published files: source maps and their \`sourceMappingURL\`
comments are left out; the typings (\`dist/lucide-react.d.ts\`) sit beside the
barrel as \`dist/esm/lucide-react.d.mts\`; \`package.json\` keeps only name,
version, licence, homepage and \`"sideEffects": false\`.

Licence: ISC, with the MIT notice for icons derived from Feather (see LICENSE).
`,
  );
  console.log(`vendored lucide-react ${version}: ${modules.length} modules, ${icons} icons`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => (entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)]));
}
