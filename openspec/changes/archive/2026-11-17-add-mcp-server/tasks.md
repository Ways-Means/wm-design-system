# Tasks

## 1. Package

- [x] 1.1 Add `packages/mcp` (`@ways-means/mcp`, private, ESM, bin `wm-design-system`) depending on `@ways-means/tokens`, `@modelcontextprotocol/sdk` 1.32.2 and `zod` 4
- [x] 1.2 Export `./package.json` from `@ways-means/tokens`
- [x] 1.3 Add root scripts: `mcp` (start the server) and make `test` run the tokens tests then the MCP test

## 2. Server

- [x] 2.1 `src/server.mjs`: load `tokens.json` and version through package resolution; register the resource
- [x] 2.2 `get_system` with themes, imports, counts and rules
- [x] 2.3 `get_token` (any name, primitives with `usedBy`, unknown → error with near matches)
- [x] 2.4 `find_tokens` (all words, theme/appearance filter, primitives on request, limit)
- [x] 2.5 `get_theme` and `compare_themes`

## 3. Checks

- [x] 3.1 `test.mjs`: spawn the server with the SDK client over stdio; assert the tool list and each scenario in specs/mcp
- [x] 3.2 `npm test` at the root passes; the server's stdout carries only protocol
- [x] 3.3 README: what the server is, `npm run mcp`, and the `claude mcp add` line to register it
