# Spec Delta

## MODIFIED Requirements

### Requirement: Pages
Storybook SHALL have an Introduction (tiers, direction of truth, how to propose a change, how to install), token pages, component pages, a Writing page and a Use in an artifact page.
- The token pages are Colour roles (excluding stage, event, brand and category roles), Stage and calendar colours, Brand palette, Cost categories (pills and swatches), Type (each text role with its size, its utility and a sample, then the tracking roles, then each shipped typeface, Inter and JetBrains Mono, at its weights, upright and italic), Space/radius/shadow (with control heights, layers and motion), and Token mapping (every role with its path, CSS, Tailwind v4, shadcn and Swift names, and its value now).
- Each component in `@ways-means/ui` SHALL have a page with its props table generated from its TypeScript types, a story for every variant and state, and guidance on when to use it, when not to, and its accessibility.
- The Writing page SHALL describe the interface voice: plain, sentence-like labels and messages, with examples.
- The Use in an artifact page SHALL give a complete static HTML page that loads the tokens, fonts, compiled component CSS and components from jsDelivr, pinned to the versions Storybook was built from, and show how to choose a theme and appearance.

#### Scenario: Mapping table
- **WHEN** Token mapping is opened
- **THEN** it lists all roles, with "—" where a role has no Tailwind, shadcn or Swift name, and has no column for The Means' old names

#### Scenario: Calendar colours
- **WHEN** Stage and calendar colours is opened
- **THEN** it shows the four stage colours and the eleven `color.event.*` colours

#### Scenario: Button page
- **WHEN** Components → Button is opened
- **THEN** it shows the props table, every variant and size, the disabled state, and the button guidelines

#### Scenario: Artifact snippet
- **WHEN** the snippet on Use in an artifact is copied into an empty HTML file and opened
- **THEN** it shows a styled component with no build step

#### Scenario: Type page
- **WHEN** Type is opened
- **THEN** it lists `text-caption` through `text-display` with `text-body` in its place, each with its size, and `tracking-heading`, `tracking-label` and `tracking-caps` with a sample

## ADDED Requirements

### Requirement: About the design system, not one app
Storybook's prose (the Introduction, the Writing page, token page titles and introductions, and each component's guidance) SHALL describe the design system and its components on their own terms, without referring to The Means' internals: its CSS classes, its components, its issues, its Mac app or its dials. Token and theme descriptions shown on the pages SHALL describe the value or theme, not the app it came from. Sample content inside stories (budgets, costs, messages) MAY keep its production-company subject matter.

#### Scenario: Component guidance
- **WHEN** the built Storybook's docs pages, Introduction and Writing page are searched for "The Means" and "the-means"
- **THEN** there are no matches outside story sample content and the theme id `means`

#### Scenario: Sample data kept
- **WHEN** Components → Dialog is opened
- **THEN** its stories still show budgets and their sharing, as before
