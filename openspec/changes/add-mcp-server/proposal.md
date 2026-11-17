# Proposal

## Why

Agents working in The Means, statusboard or the ways-means.co site need the tokens: which role to use, what it is called in CSS, Tailwind, shadcn or Swift, and what it looks like in each theme. Today they must read `tokens.json` or the source by hand, and they guess names that do not exist. The Figma MCP can read the Figma variables, but only in a session connected to that Figma account, and Figma is a copy, not the source.

## What Changes

- New package `packages/mcp` (`@ways-means/mcp`): a read-only stdio MCP server that answers from the installed `@ways-means/tokens` build (`dist/tokens.json`).
- Tools: `get_system`, `find_tokens`, `get_token`, `get_theme`, `compare_themes`. Resource: `wm://tokens/tokens.json`.
- `npm run mcp` at the repo root starts it; `npm test` also runs a protocol test against it.
- No token values change. No consumer changes; The Means, Storybook and Figma are untouched.

## Capabilities

### New Capabilities
- `mcp`: a read-only MCP server giving agents the system's themes, rules and every role by any of its names, with values per theme.

### Modified Capabilities
- `tokens/validation`: `npm test` at the repo root also runs the MCP protocol test.

## Impact

- New workspace package and dependencies: `@modelcontextprotocol/sdk` 1.32.2 and `zod` 4.
- Registering it in an MCP client (e.g. `claude mcp add`) is left to each user; it is local and has no remote or package registry yet.
