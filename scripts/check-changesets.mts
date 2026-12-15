// The pull request check for releases (openspec/specs/distribution →
// Changesets): every changed package has a changeset, no version is edited by
// hand except in the Version packages pull request, and no package below 1.0
// gets a major bump.
//
//   node scripts/check-changesets.mts [base]   (base defaults to origin/main)
//
// GITHUB_HEAD_REF names the pull request's branch on GitHub Actions.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export type Bump = "major" | "minor" | "patch" | "none";
export interface Changeset {
  file: string;
  releases: Record<string, Bump>;
}
export interface Package {
  dir: string;
  name: string;
  baseVersion: string | undefined;
  headVersion: string;
  changed: boolean;
}

/** The branch changesets/action/version pushes the Version packages pull request from. */
export const releaseBranch = "changeset-release/main";
export const published = ["tokens", "ui", "mcp"];

/** A changeset's front matter: `"@ways-means/ui": minor` lines between `---` fences, or `{}` (what `changeset --empty` writes). */
export function parseChangeset(file: string, text: string): Changeset {
  const match = /^---\r?\n([\s\S]*?)^---\s*$/m.exec(text);
  if (!match || text.slice(0, match.index).trim() !== "") throw new Error(`${file}: no front matter (--- fences) at the top`);
  const releases: Record<string, Bump> = {};
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim() || line.trim() === "{}") continue;
    const entry = /^\s*["']?([^"':]+)["']?\s*:\s*(major|minor|patch|none)\s*$/.exec(line);
    if (!entry) throw new Error(`${file}: can't read "${line.trim()}"; expected "<package>": patch|minor`);
    releases[entry[1]] = entry[2] as Bump;
  }
  return { file, releases };
}

export function check({ packages, changesets, branch }: { packages: Package[]; changesets: Changeset[]; branch: string }): string[] {
  const problems: string[] = [];
  const isRelease = branch === releaseBranch;

  for (const pkg of packages) {
    if (!isRelease && pkg.baseVersion !== undefined && pkg.baseVersion !== pkg.headVersion)
      problems.push(
        `${pkg.name}: version changed by hand (${pkg.baseVersion} → ${pkg.headVersion}). Put it back and add a changeset (npx changeset); the Version packages pull request bumps versions.`,
      );
  }

  if (!isRelease) {
    const named = new Set(changesets.flatMap((c) => Object.keys(c.releases)));
    const anyEmpty = changesets.some((c) => Object.keys(c.releases).length === 0);
    for (const pkg of packages.filter((p) => p.changed && !named.has(p.name) && !anyEmpty))
      problems.push(
        `${pkg.name}: changed but no changeset names it. Run npx changeset and choose its bump, or npx changeset --empty if this change needs no release.`,
      );
  }

  for (const { file, releases } of changesets) {
    for (const [name, bump] of Object.entries(releases)) {
      const pkg = packages.find((p) => p.name === name);
      if (bump === "major" && pkg && Number(pkg.headVersion.split(".")[0]) < 1)
        problems.push(
          `${file}: major bump for ${name}, which is below 1.0. A breaking change is a minor whose summary starts with "**Breaking:**".`,
        );
    }
  }
  return problems;
}

const git = (...args: string[]) => execFileSync("git", args, { encoding: "utf8" });

function collect(base: string) {
  const changedFiles = git("diff", "--name-only", `${base}...HEAD`).split("\n").filter(Boolean);
  const added = git("diff", "--name-only", "--diff-filter=AM", `${base}...HEAD`, "--", ".changeset")
    .split("\n")
    .filter((f) => f.endsWith(".md") && !f.endsWith("README.md"));
  const changesets = added.map((f) => parseChangeset(f, readFileSync(f, "utf8")));
  const packages = published.map((dir): Package => {
    const path = `packages/${dir}/package.json`;
    const head = JSON.parse(readFileSync(path, "utf8")) as { name: string; version: string };
    let baseVersion: string | undefined;
    try {
      baseVersion = (JSON.parse(git("show", `${base}:${path}`)) as { version: string }).version;
    } catch {
      baseVersion = undefined; // new package
    }
    return { dir, name: head.name, baseVersion, headVersion: head.version, changed: changedFiles.some((f) => f.startsWith(`packages/${dir}/`)) };
  });
  return { packages, changesets };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const base = process.argv[2] ?? "origin/main";
  const branch = process.env.GITHUB_HEAD_REF || git("rev-parse", "--abbrev-ref", "HEAD").trim();
  const problems = check({ ...collect(base), branch });
  if (problems.length) {
    for (const p of problems) console.error(`::error::${p}`);
    process.exit(1);
  }
  console.log("Changesets: ok");
}
