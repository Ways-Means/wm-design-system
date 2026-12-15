# Spec Delta

## MODIFIED Requirements

### Requirement: Components use only the tokens
Every colour, radius, shadow, control height, type size, letter spacing, layer and duration in a component SHALL come from a utility or variable that resolves to a `--wm-*` variable. Components SHALL NOT contain literal colours (hex, `rgb`, `hsl`, `oklch`), Tailwind's default palette (`bg-blue-500`, `text-neutral-400`, …), variables other than `--wm-*` and Tailwind theme variables, `dark:` variants, or arbitrary type sizes and letter spacing (`text-[length:…]`, `tracking-[…]`); sizes and spacing come from the `text-*` and `tracking-*` utilities of the roles. The one exception is the measurements Radix sets on an overlay (`--radix-*`: available height, trigger width, transform origin), which size and place it but never colour it. Appearance and theme SHALL come only from the variables, so a component follows `data-theme`, `data-wm-theme` and the dev dials with no re-render.

#### Scenario: Switching theme
- **WHEN** a page with a `primary` Button switches from `data-wm-theme="means"` to `"site"`
- **THEN** the button's background changes from The Means' blue to `#ff5f1f` with no change to the component

#### Scenario: A literal colour sneaks in
- **WHEN** a component's source or built output contains `#0071e3`, `bg-blue-600` or `dark:bg-muted`
- **THEN** `npm test` fails naming the component

#### Scenario: A menu sized by Radix
- **WHEN** a DropdownMenu's content uses `max-h-(--radix-dropdown-menu-content-available-height)`
- **THEN** the rules tests pass, and they fail for `bg-(--brand-blue)` or any other variable that is neither `--wm-*` nor `--radix-*`

#### Scenario: An arbitrary size sneaks in
- **WHEN** a component's source or built output contains `text-[length:var(--wm-size-text-xs)]` or `tracking-[0.06em]`
- **THEN** `npm test` fails naming the component, and `text-caption` or `tracking-caps` passes
