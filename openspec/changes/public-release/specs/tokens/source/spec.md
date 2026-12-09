# Spec Delta

## ADDED Requirements

### Requirement: Primitive set
The primitives SHALL include: `palette.white` and `palette.black`; The Means' greys (`palette.gray.*`); statusboard's greys (`palette.slate.*`); ways-means.co's greys (`palette.neutral.*`: 100 `#e4e4e4`, 300 `#bbbbbb`, 350 `#aaaaaa`, 400 `#999999`, 600 `#666666`); `palette.blue|amber|red|green.*`; the stage colours (`palette.stage.lilac|gold|sky|pewter`); the frosted bar fills (`palette.glass.light|dark`); the modal backdrops (`palette.scrim.light` black at 30%, `palette.scrim.dark` black at 50%); the Ways & Means palette (`palette.brand.green #008000`, `blue #0000ff`, `orange #ff5f1f`, `yellow #ffff00`, `purple #800080`, `red #d71e28`); space steps 1–24px; radius steps 2–12px and `pill` (999px); type sizes `xs`–`3xl` (11–28px, `base` 13px); line heights `tight` 1.2 and `normal` 1.4; and typefaces `system`, `system-mono`, `helvetica`, `jetbrains-mono` and `inter`. A typeface primitive MAY exist without any theme using it, as an option to try (see change-intake). Every typeface primitive SHALL name only typefaces that the package ships or that are on the device (system faces); no primitive SHALL name a typeface the package may not redistribute.

#### Scenario: Brand palette values
- **WHEN** `tokens.json` is read
- **THEN** `palette.brand.orange` is `#ff5f1f` and `palette.brand.red` is `#d71e28`

#### Scenario: Typefaces
- **WHEN** `tokens.json` is read
- **THEN** its typeface primitives are exactly `system`, `system-mono`, `helvetica`, `jetbrains-mono` and `inter`, `typeface.jetbrains-mono` starts with `JetBrains Mono` and ends in `monospace`, and there is no `typeface.areal`

## REMOVED Requirements

### Requirement: Primitive groups
**Reason**: Replaced by "Primitive set", which drops `typeface.areal` (ABC Areal can't be redistributed publicly) and requires every typeface primitive to be shipped or on the device.
**Migration**: Use `typeface.inter` or `font.sans` in place of `typeface.areal` / `--wm-typeface-areal`.
