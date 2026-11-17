# tokens/validation Specification

## Purpose

The checks that keep the tokens complete and consistent before anyone uses them.

## Requirements

### Requirement: Test command
`npm test` in `packages/tokens` (and at the repo root) SHALL build the tokens and then run `test.mjs` with `node --test`, and SHALL fail if the build or any check fails.

#### Scenario: Passing run
- **WHEN** `npm test` runs on the current source
- **THEN** the build reports the role, theme appearance and primitive counts and all checks pass

### Requirement: Checks
The tests SHALL check that:
- every role has a value in every theme appearance
- every alias points at an existing primitive
- each of The Means' 25 old variables maps to exactly one role
- role names are unique as paths, CSS variables, Tailwind names and Swift names (ignoring null Swift names)
- `tokens.css` declares every role

#### Scenario: Duplicate CSS name
- **WHEN** two roles would produce the same `--wm-*` variable
- **THEN** the "names are unique in each place" test fails
