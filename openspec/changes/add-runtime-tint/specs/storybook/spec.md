# Spec Delta

## ADDED Requirements

### Requirement: Runtime colour
Storybook SHALL have a Tint story that shows:
- Badge's `tint` in at least four colours, in Light and Dark;
- the `tint` utilities composed into a solid swatch, a soft fill with an edge and its hover, and a dashed outline;
- the guidance on where a tint may carry text.

The Token mapping page SHALL list `--color-tint` and the `--wm-tint` input, read from `tokens.json`.

#### Scenario: Tint in Dark
- **WHEN** the Tint story is shown with the appearance set to Dark
- **THEN** each tinted Badge shows its colour at 16% behind `foreground` text on the dark card
