# Tasks

## 1. Components

- [x] 1.1 Add Alert, AlertTitle, AlertDescription and AlertActions with the shadcn CLI (CSS to a scratch file, deleted after), rewritten with `tone` (`info`, `warn`, `destructive`, `neutral`), `variant` (`band`, `inset`), a role from the tone that a `role` prop overrides, and the restyle of a `default` Button inside. Export them with their props types. Verify the type check and the rules tests.
- [x] 1.2 Add Empty (`p` by default, `asChild`). Export it with its props type.
- [x] 1.3 Add Card, CardHeader, CardTitle, CardDescription, CardContent and CardFooter with the shadcn CLI, rewritten onto the roles, with `asChild` on Card and the chosen look from a checked RadioGroupItem or Checkbox inside. Export them with their props types. Verify the type check and the rules tests.
- [x] 1.4 Add Toolbar, ToolbarButton (Button's variants and types), ToolbarToggleGroup (ToggleGroup's `type`, `variant`, `size`, and the single group that can't be emptied, sharing ToggleGroup's code), ToolbarToggleItem and ToolbarSeparator on Radix Toolbar. Icon-only ToolbarButtons require `aria-label`; a tool named by `aria-label` shows it in a Tooltip. Export them with their props types. Verify the type check and the rules tests.
- [x] 1.5 TabsContent: a closed panel isn't displayed whatever display classes it's given.

## 2. Storybook

- [x] 2.1 Add story files and MDX pages for Alert, Empty, Card and Toolbar, covering use, writing and accessibility. The Alert page shows each tone, both variants and actions; it says when to pass `role="status"` to a warning, and that a live region announces only what appears after it mounts. The Card page shows a choice of templates. The Toolbar page shows the Title page's tools.
- [x] 2.2 Add play tests:
  - An Alert's role follows its tone, and a `role` overrides it; a `default` Button inside has no fill.
  - Empty as a table cell keeps its `colSpan`.
  - Clicking a Card's label checks its radio and shows that Card chosen, and the other not.
  - In a Toolbar, the arrow keys cross from a toggle group to the next button, Home and End reach the ends, a toggle group is a `group`, and one Tab leaves.
  - A closed TabsContent with `flex` isn't displayed.

  Verify that the story tests and the a11y checks pass in means light and dark.

## 3. Release

- [x] 3.1 Bump `packages/ui` to 0.6.0 and the README's install line.
  - Verify these pass: `openspec validate add-alert-empty-card-toolbar --strict`, `npm test`, the Storybook build and the story tests.
  - Open a pull request, with the user's go-ahead.
  - After the merge, confirm that 0.6.0 is published.
