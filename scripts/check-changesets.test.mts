// The release check's rules (scripts/check-changesets.mts), without git.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { check, parseChangeset, releaseBranch, type Changeset, type Package } from "./check-changesets.mts";

const pkg = (name: string, over: Partial<Package> = {}): Package => ({
  dir: name,
  name: `@ways-means/${name}`,
  baseVersion: "0.8.0",
  headVersion: "0.8.0",
  changed: false,
  ...over,
});
const changeset = (releases: Changeset["releases"], file = ".changeset/a.md"): Changeset => ({ file, releases });

describe("parseChangeset", () => {
  it("reads quoted and bare package names", () => {
    const text = '---\n"@ways-means/ui": minor\n\'@ways-means/tokens\': patch\n---\n\nA summary.\n';
    assert.deepEqual(parseChangeset("a.md", text).releases, { "@ways-means/ui": "minor", "@ways-means/tokens": "patch" });
  });
  it("reads an empty changeset", () => {
    assert.deepEqual(parseChangeset("a.md", "---\n---\n").releases, {});
    assert.deepEqual(parseChangeset("a.md", "---\n{}\n---\n").releases, {});
  });
  it("rejects a file without front matter or with an unknown bump", () => {
    assert.throws(() => parseChangeset("a.md", "Just text\n"), /no front matter/);
    assert.throws(() => parseChangeset("a.md", '---\n"@ways-means/ui": huge\n---\n'), /can't read/);
  });
});

describe("check", () => {
  it("passes a changed package with its changeset", () => {
    const problems = check({ packages: [pkg("ui", { changed: true })], changesets: [changeset({ "@ways-means/ui": "minor" })], branch: "feature" });
    assert.deepEqual(problems, []);
  });
  it("names a changed package without a changeset", () => {
    const problems = check({ packages: [pkg("tokens", { changed: true }), pkg("ui")], changesets: [], branch: "feature" });
    assert.equal(problems.length, 1);
    assert.match(problems[0], /@ways-means\/tokens: changed but no changeset/);
  });
  it("lets an empty changeset cover a change that needs no release", () => {
    const problems = check({ packages: [pkg("ui", { changed: true })], changesets: [changeset({})], branch: "feature" });
    assert.deepEqual(problems, []);
  });
  it("fails a version edited by hand, except on the release branch", () => {
    const bumped = [pkg("ui", { headVersion: "0.9.0", changed: true })];
    const sets = [changeset({ "@ways-means/ui": "minor" })];
    assert.match(check({ packages: bumped, changesets: sets, branch: "feature" })[0], /version changed by hand \(0\.8\.0 → 0\.9\.0\)/);
    assert.deepEqual(check({ packages: bumped, changesets: [], branch: releaseBranch }), []);
  });
  it("fails a major bump below 1.0", () => {
    const problems = check({ packages: [pkg("tokens", { changed: true })], changesets: [changeset({ "@ways-means/tokens": "major" })], branch: "feature" });
    assert.match(problems[0], /major bump for @ways-means\/tokens.*\*\*Breaking:\*\*/);
  });
  it("allows a major bump from 1.0", () => {
    const problems = check({
      packages: [pkg("tokens", { baseVersion: "1.2.0", headVersion: "1.2.0", changed: true })],
      changesets: [changeset({ "@ways-means/tokens": "major" })],
      branch: "feature",
    });
    assert.deepEqual(problems, []);
  });
});
