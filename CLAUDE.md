# CLAUDE.md

Ways & Means design tokens. Read `README.md` for layout and commands.

## Spec first

This repo uses OpenSpec (`openspec/`, schema `spec-driven`). The specs in
`openspec/specs/` describe the system as it is; `openspec/config.yaml` has the
project context and rules.

- Any new feature or change of behaviour starts as a change proposal
  (`/opsx:propose`, or `openspec new change <name>`), is reviewed, then built
  (`/opsx:apply`) and archived (`/opsx:archive`), which updates the specs.
- Don't implement ahead of an approved proposal. Fixes that keep the specs
  true don't need one.
- `openspec validate --specs` and `openspec validate <change>` must pass.

## Rules

- `packages/tokens/src` (DTCG JSON) is the only source. Never edit `dist/`.
- `npm test` (repo root) must pass. Rebuild Storybook when tokens or outputs change.
- Figma (https://www.figma.com/design/b7iGYLKt8osuuMeRIVizvM) is pushed from
  `dist/tokens.json` through the Figma MCP. Pull its edits into `src/` before
  pushing (see `openspec/specs/figma` and `change-intake`).
- Use npm; this is an npm workspace.
