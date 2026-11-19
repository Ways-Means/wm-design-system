# Tasks

## 1. Package scaffold

- [x] 1.1 Create `packages/ui`:
  - `package.json`: name `@ways-means/ui`, version `0.1.0`, `type: module`, exports `.` and `./styles.css`, `files`, `publishConfig`, peers `react`/`react-dom` ^19 and `@ways-means/tokens` ^0.5.0
  - dependencies: `radix-ui`, `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`
  - dev dependencies: `typescript`, `tsup`, `vitest`, `tailwindcss`, `shadcn`
  - strict `tsconfig.json`, `tsup.config.ts`, `components.json` (radix-nova, aliases into `src/`)
  - `styles.css`, `src/index.ts`

  Verify `npm install` at the root links the workspace and `npm run build -w @ways-means/ui` writes `dist/index.js` and `dist/index.d.ts`.
- [x] 1.2 Add `src/lib/cn.ts`, with tailwind-merge extended for `text-body`, `rounded-control|panel`, `shadow-panel|raised|popover|dialog` and `h-control-*`, and its unit tests. Verify `npm test -w @ways-means/ui` passes.
- [x] 1.3 Wire the root scripts so `npm run build` and `npm test` cover the ui package (typecheck, build, tests). Update CLAUDE.md (TypeScript in `packages/ui`; the new commands) and the README (installing the components, the stylesheet imports, Actions access). Verify `npm test` at the root passes.

## 2. Components

- [x] 2.1 Run `npx shadcn@4 add button badge input native-select checkbox label field separator kbd` in `packages/ui`, sending its CSS to a scratch file that is deleted afterwards. Verify the component files exist under `src/components`.
- [x] 2.2 Make Button and Badge match the spec:
  - Button: variants `default|primary|destructive|ghost|link`, sizes `md|sm|xs|icon|icon-sm` on `h-control-*`, `asChild`, and `aria-label` required for icon sizes
  - Badge: tones, plus a `category` map that covers the tokens

  Strip `dark:` and unprefixed variables. Verify the rules and type tests pass.
- [x] 2.3 Make the form controls match the spec: Input and NativeSelect (`border-strong`, `card`, `h-control-md`, `aria-invalid`), Checkbox, Label, Separator and Kbd. Add Field with `FieldContext` (label, hint, error) that the controls read. Verify by type check and the rules tests.
- [x] 2.4 Write Text (`body|hint|label`) and Num (mono, tabular, right-aligned, `tone` `over|under`, display only). Export everything from `src/index.ts`. Verify by type check, build, and the exports test.
- [x] 2.5 Add the rules tests:
  - no literal colours, default palette, `dark:`, or foreign `var(--` in `src/` and `dist/`
  - every component is exported and has a story
  - Badge categories equal the tokens' categories
  - `test/types.ts` with `@ts-expect-error` cases for an unknown variant and for an icon button with no name

  Verify the tests pass, and fail when a `#0071e3` is put into a component on purpose (then removed).

## 3. Storybook

- [x] 3.1 Before changing anything, take screenshots of every token page in means light and dark, as a baseline.
- [x] 3.2 Add Tailwind (`tailwindcss`, `@tailwindcss/vite`) and the `@ways-means/ui` source alias in `.storybook/main.ts`. Add `src/app.css` (Tailwind, tokens, fonts, ui styles, `@source` for the ui source) and import it from `preview.tsx`. Adjust `page.css` for preflight. Verify the token pages match the baseline screenshots.
- [x] 3.3 Add a story file and an MDX guideline page for each component (autodocs, every variant, size and state, `play` checks for Button click, Checkbox toggle and Field wiring), and the Writing page. Set the sidebar order to Introduction, Writing, Tokens, Components. Verify `npm run build -w @ways-means/storybook` passes and the pages are checked in the browser in means light and dark, plus board and site.
- [x] 3.4 Add `@storybook/addon-a11y` (`a11y.test: "error"`) and `@storybook/addon-vitest`, with Vitest browser projects for means light and dark and a `test-storybook` script. Verify every story passes, and that an intentionally low-contrast story fails (then removed).

## 4. CI and publishing

- [x] 4.1 Changes to the workflows:
  - `check.yml`: install Playwright Chromium and run the story tests
  - `publish.yml`: trigger on `packages/ui/**` too, and publish each package whose version is new
  - `storybook.yml`: add `packages/ui/**` to its paths

  Verify by `npm pack -w @ways-means/ui --dry-run` (dist, declarations, `styles.css` included) and an actionlint-style read of the YAML.
- [x] 4.2 Distribution check: pack `@ways-means/ui` and `@ways-means/tokens`, install both into a scratch Vite + React 19 + Tailwind v4 app with the three stylesheet imports, and render a primary Button and a Field. Verify the build succeeds, the button's computed background is the means primary, and the types resolve.

## 5. Release

- [x] 5.1 Verify `openspec validate add-ui-package --strict`, `npm test`, the Storybook build and the story tests all pass.
- [x] 5.2 Open a pull request (with the user's go-ahead) and confirm the Check workflow and the Storybook preview pass. After merge, confirm `@ways-means/ui@0.1.0` is published, and grant the package Actions access for `Ways-Means/the-means` (or note it for the user if that needs the org settings UI).
