# Spec Delta

## MODIFIED Requirements

### Requirement: Test command
`npm test` in `packages/tokens` SHALL build the tokens and then run `test.mjs` with `node --test`, and SHALL fail if the build or any check fails. `npm test` at the repo root SHALL run that, then the MCP server's protocol test, and SHALL fail if either fails.

#### Scenario: Passing run
- **WHEN** `npm test` runs on the current source
- **THEN** the build reports the role, theme appearance and primitive counts and all checks pass

#### Scenario: Root run includes the MCP server
- **WHEN** `npm test` runs at the repo root
- **THEN** a client connects to the MCP server over stdio and every tool answers
