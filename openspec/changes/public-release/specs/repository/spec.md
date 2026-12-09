# Spec Delta

## Purpose

The repository as a public project: under what licence it can be used, who may contribute, and what it must never contain, in its current files or its history.

## ADDED Requirements

### Requirement: MIT licence
The repository and every published package SHALL be under the MIT licence, held by Ways & Means. `LICENSE` SHALL be at the repository root and in each of `packages/tokens`, `packages/ui` and `packages/mcp`, and each of those `package.json` files SHALL set `"license": "MIT"`. Third-party files the packages ship (fonts) SHALL keep their own licence, with its text beside them.

#### Scenario: A published package
- **WHEN** any published version of `@ways-means/tokens`, `@ways-means/ui` or `@ways-means/mcp` is unpacked
- **THEN** it contains `LICENSE` with the MIT text, and `npm view <name> license` is `MIT`

#### Scenario: Shipped fonts
- **WHEN** `@ways-means/tokens` is unpacked
- **THEN** each font family in `dist/fonts/` has its licence text beside it

### Requirement: Public, with contributions from the org only
`Ways-Means/wm-design-system` SHALL be public. Changes SHALL come only from members of the Ways-Means GitHub organisation. `CONTRIBUTING.md` SHALL say so, and that reports are welcome as issues. A pull request opened by someone outside the organisation SHALL be closed, either by the repository's settings preventing it or automatically, with a comment pointing at `CONTRIBUTING.md`. `main` SHALL accept changes only through pull requests that pass the checks.

#### Scenario: Outside pull request
- **WHEN** a GitHub user who is not a Ways-Means member opens a pull request
- **THEN** it is closed with a comment pointing at `CONTRIBUTING.md`, and nothing is merged

#### Scenario: Member pull request
- **WHEN** a Ways-Means member opens a pull request
- **THEN** it stays open and the checks run as before

#### Scenario: Outside issue
- **WHEN** someone outside the organisation opens an issue
- **THEN** the issue stays open

### Requirement: Nothing licensed or secret, now or in history
No file the repository holds, in any commit reachable from any branch or tag, SHALL be a third-party file whose licence forbids redistribution, a credential, or a token. ABC Areal (its font files and Dinamo's licensing terms) SHALL be absent from every commit. Secret scanning and push protection SHALL be on.

#### Scenario: History check before going public
- **WHEN** the full history is scanned for secrets and for the paths `packages/tokens/src/fonts/ABCAreal*`
- **THEN** the scan finds nothing, and only then is the repository made public

#### Scenario: A secret pushed later
- **WHEN** a member pushes a commit containing a recognised token
- **THEN** push protection blocks it
