## MODIFIED Requirements

### Requirement: Pages
Storybook SHALL have an Introduction (tiers, direction of truth, how to propose a change) and token pages: Colour roles (excluding stage, event, brand and category roles), Stage and calendar colours, Brand palette, Cost categories (pills and swatches), Type, Space/radius/shadow (with control heights, layers and motion), and Token mapping (every role with its path, CSS, Tailwind v4, shadcn, Swift and old The Means name, and its value now).

#### Scenario: Mapping table
- **WHEN** Token mapping is opened
- **THEN** it lists all roles, with "—" where a role has no Tailwind, shadcn, Swift or old name

#### Scenario: Calendar colours
- **WHEN** Stage and calendar colours is opened
- **THEN** it shows the four stage colours and the eleven `color.event.*` colours
