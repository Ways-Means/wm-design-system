# Spec Delta

## MODIFIED Requirements

### Requirement: Read-only server over stdio
`@ways-means/mcp` SHALL run as a stdio MCP server named `wm-design-system` whose version is the installed `@ways-means/tokens` version. It SHALL read `@ways-means/tokens/tokens.json` through package resolution, change no files, and mark every tool read-only and idempotent. stdout SHALL carry only protocol messages. It SHALL be published on npm with a `bin`, depending on `@ways-means/tokens`, so that `npx -y @ways-means/mcp` starts it with no checkout of this repo, and the README SHALL give that as the way to add it to an MCP client.

#### Scenario: Startup
- **WHEN** a client connects after `npm run build` in `packages/tokens`
- **THEN** it lists the tools `get_system`, `find_tokens`, `get_token`, `get_theme`, `compare_themes` and the resource `wm://tokens/tokens.json`

#### Scenario: From npm
- **WHEN** an MCP client on a machine with no checkout of this repo is configured with the command `npx -y @ways-means/mcp`
- **THEN** it connects and lists the same tools, answering from the `@ways-means/tokens` version npm installed alongside it
