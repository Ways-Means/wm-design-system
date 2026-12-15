# tokens/source Specification

## Purpose

Where the Ways & Means tokens are written and how they are organised: one DTCG source, in three tiers, from which every other form of the tokens is built.

## Requirements

### Requirement: One source of truth
The tokens SHALL be authored only as DTCG JSON under `packages/tokens/src`. Every other form (CSS, Tailwind, Swift, `tokens.json`, Storybook pages, Figma variables) SHALL be generated from it, and generated files SHALL NOT be edited by hand.

#### Scenario: Changing a value
- **WHEN** a token's value needs to change
- **THEN** the change is made in `packages/tokens/src` and `npm test` in `packages/tokens` regenerates `dist/`

#### Scenario: A consumer changes a value
- **WHEN** a value is changed in Figma or with the dials in The Means
- **THEN** nothing in this repo changes until that change is merged into `packages/tokens/src` (see change-intake)

### Requirement: Three tiers
Tokens SHALL be organised as primitives, roles and themes. Primitives (`src/primitives/*.json`: `palette.*`, `space.*`, `size.radius.*`, `size.text.*`, `size.leading.*`, `typeface.*`) SHALL be raw values that apps do not use directly. Roles (`src/roles.json`) SHALL name what a value is for. Themes (`src/themes.json`, `src/themes/**`) SHALL give every role a value.

#### Scenario: A role refers to a primitive
- **WHEN** a theme sets `color.primary` to `{palette.brand.orange}`
- **THEN** the built value is that primitive's value (`#ff5f1f`) and the alias is recorded in `tokens.json`

#### Scenario: A one-off value
- **WHEN** a value is used by one role only, such as a cost category tint
- **THEN** the theme MAY give it as a raw value instead of a primitive alias

### Requirement: Primitive groups
The primitives SHALL include: `palette.white` and `palette.black`; The Means' greys (`palette.gray.*`); statusboard's greys (`palette.slate.*`); ways-means.co's greys (`palette.neutral.*`: 100 `#e4e4e4`, 300 `#bbbbbb`, 350 `#aaaaaa`, 400 `#999999`, 600 `#666666`); `palette.blue|amber|red|green.*`; the stage colours (`palette.stage.lilac|gold|sky|pewter`); the frosted bar fills (`palette.glass.light|dark`); the modal backdrops (`palette.scrim.light` black at 30%, `palette.scrim.dark` black at 50%); the Ways & Means palette (`palette.brand.green #008000`, `blue #0000ff`, `orange #ff5f1f`, `yellow #ffff00`, `purple #800080`, `red #d71e28`); space steps 1–24px; radius steps 2–12px and `pill` (999px); type sizes `xs`–`3xl` (11–28px, `base` 13px); line heights `tight` 1.2 and `normal` 1.4; letter spacings `size.tracking.tight` −0.02em, `wide` 0.04em and `caps` 0.06em; and typefaces `system`, `system-mono`, `helvetica`, `jetbrains-mono`, `inter` and `areal`. A typeface primitive MAY exist without any theme using it, as an option to try (see change-intake).

#### Scenario: Brand palette values
- **WHEN** `tokens.json` is read
- **THEN** `palette.brand.orange` is `#ff5f1f` and `palette.brand.red` is `#d71e28`

#### Scenario: Areal is an option, not a default
- **WHEN** `tokens.json` is read
- **THEN** `typeface.areal` is a font stack starting with `ABC Areal` and ending in `sans-serif`, and no theme appearance's `font.sans` or `font.mono` aliases it
