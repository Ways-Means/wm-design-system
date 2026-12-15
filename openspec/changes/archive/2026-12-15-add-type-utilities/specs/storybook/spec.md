# Spec Delta

## MODIFIED Requirements

### Requirement: Pages
Storybook SHALL have an Introduction (tiers, direction of truth, how to propose a change), token pages, component pages and a Writing page.
- The token pages are Colour roles (excluding stage, event, brand and category roles), Stage and calendar colours, Brand palette, Cost categories (pills and swatches), Type (each text role with its size, its utility and a sample, then the tracking roles), Space/radius/shadow (with control heights, layers and motion), and Token mapping (every role with its path, CSS, Tailwind v4, shadcn, Swift and old The Means name, and its value now).
- Each component in `@ways-means/ui` SHALL have a page with its props table generated from its TypeScript types, a story for every variant and state, and guidance on when to use it, when not to, and its accessibility.
- The Writing page SHALL describe the interface voice: plain, sentence-like labels and messages, with examples.

#### Scenario: Mapping table
- **WHEN** Token mapping is opened
- **THEN** it lists all roles, with "—" where a role has no Tailwind, shadcn, Swift or old name

#### Scenario: Calendar colours
- **WHEN** Stage and calendar colours is opened
- **THEN** it shows the four stage colours and the eleven `color.event.*` colours

#### Scenario: Button page
- **WHEN** Components → Button is opened
- **THEN** it shows the props table, every variant and size, the disabled state, and the button guidelines

#### Scenario: Type page
- **WHEN** Type is opened
- **THEN** it lists `text-caption` through `text-display` with `text-body` in its place, each with its size, and `tracking-heading`, `tracking-label` and `tracking-caps` with a sample
