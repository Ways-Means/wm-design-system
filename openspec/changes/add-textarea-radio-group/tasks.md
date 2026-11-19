# Tasks

## 1. Components

- [x] 1.1 Add Textarea to `packages/ui` on `controlClasses` (no fixed height, `min-h-16`, `py-1.5`, `resize-y`), wired with `useFieldControl`. Export it with its props type. Verify the type check and the rules tests.
- [x] 1.2 Add RadioGroup and RadioGroupItem with the shadcn CLI (CSS to a scratch file, deleted after), rewritten to the roles (`border-strong`, `card`, `primary`, the focus ring, `aria-invalid`), with `orientation`, and wired with `useFieldControl`. Export them with their props types. Verify the type check and the rules tests.

## 2. Storybook

- [x] 2.1 Story files and MDX pages for Textarea and RadioGroup (use, writing, accessibility), with play tests: Textarea keeps two lines and is described by its Field's hint; RadioGroup chooses by click and by the arrow keys, and Tab leaves it in one stop. Verify the story tests and a11y checks pass in means light and dark.

## 3. Release

- [ ] 3.1 Bump `packages/ui` to 0.3.0 and the README's install line. Verify `openspec validate add-textarea-radio-group --strict`, `npm test`, the Storybook build and the story tests pass. Open a pull request (with the user's go-ahead); after merge, confirm 0.3.0 is published.
