# Design

## Context

`packages/tokens/dist/tokens.json` already holds every primitive and role with its names and resolved values per theme appearance (tokens/outputs). The user's agency-design-system has a read-only stdio MCP built the same way (`McpServer`, `registerTool`, JSON text responses), which this follows.

## Goals / Non-Goals

**Goals:**
- Answer "which token do I use and what is it called here" without guessing.
- Work from an installed package, not a checkout path.

**Non-Goals:**
- Writing or proposing token changes through MCP (change-intake stays manual and reviewed).
- Components or a shadcn registry (later phase).
- Talking to Figma.

## Decisions

- **Read `tokens.json` through package resolution** (`require.resolve("@ways-means/tokens/tokens.json")`), so it works wherever `@ways-means/tokens` is installed. Alternative, reading `../tokens/dist`, breaks once packages are published. Requires `@ways-means/tokens` to export `./package.json` for the version.
- **Version = `@ways-means/tokens` version**, reported in every response, so an agent knows which build it read.
- **Lookup by any name**: path, `--wm-*` (with or without `var()`), Tailwind, shadcn, Swift, or The Means' old variable, case-insensitive. Unknown names return an error with near matches, never a guess.
- **Search** matches every word of the query against names, description and values (so `#ff5f1f`, `error text` and `stage` all work), optionally filtered to one theme/appearance; primitives only on request, since apps should use roles.
- **Rules travel with the server** (`get_system`): use roles not primitives, how `data-wm-theme` / `data-theme` work, which file to import, pairs of fill and text roles, never edit `dist/`.
- **All tools annotated read-only, idempotent, closed-world.**

## Risks / Trade-offs

- [Stale build] The server reads whatever `dist/` was last built → `get_system` reports the version; `npm test` rebuilds before the protocol test.
- [Name collisions] A shadcn name and a Swift name can be the same word (`primary`); both point at the same role, so lookups stay unambiguous.
