# @ways-means/mcp

A read-only MCP server for the [Ways & Means design tokens](https://www.npmjs.com/package/@ways-means/tokens). It lets an agent find a token by any of its names, see every theme's values and compare themes, so it uses the tokens without guessing. It answers from the `@ways-means/tokens` version installed beside it and never changes a file.

## Add it to a client

Any MCP client that runs a command over stdio:

```json
{
  "mcpServers": {
    "wm-design-system": {
      "command": "npx",
      "args": ["-y", "@ways-means/mcp"]
    }
  }
}
```

In Claude Code:

```sh
claude mcp add wm-design-system -- npx -y @ways-means/mcp
```

## Tools

- `get_system`: the themes, how to import the tokens (CSS, fonts, Tailwind v4 and v3, Swift, JSON) and the rules for using them.
- `find_tokens`: roles matching words in a name, description, value or alias, optionally in one theme and appearance.
- `get_token`: one role (or primitive) by its path, CSS variable, Tailwind, shadcn or Swift name, with its value in every theme.
- `get_theme`: every role's CSS variable and value in one theme and appearance.
- `compare_themes`: the roles whose value differs between themes.

The resource `wm://tokens/tokens.json` is the whole build.

## Licence

MIT. See [the design system's repository](https://github.com/Ways-Means/wm-design-system).
