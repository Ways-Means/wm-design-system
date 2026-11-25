# Proposal

## Why

Phase E of the-means#3 starts with the controls that switch what a place shows. The Means builds them five ways, and the markup is inconsistent:
- **`.tabs`:** the bar of views (Project, Budget, Costs …). It marks the current view with `aria-current="page"` and shows a count beside some labels.
- **`.proposal-tabs`:** the proposal's side panel (Layout, Type & colour, Bid details). It has `role="tablist"` but no tab panels and no arrow keys.
- **`.segmented` used as tabs:** the admin lists (People, Budgets) and the History window (Past jobs, Rates, Over and under). Here `role="tab"` sits on bare buttons, and History's buttons also carry `aria-pressed`.
- **`.segmented` used as a choice:** History's "Compare by" and "Group by". These are `aria-pressed` buttons in a `role="group"`.
- **`.layout`:** a budget's "Stacked / Side by side" and an order window's "Left / Right / Above / Below". These are also `aria-pressed` buttons in a group.

Two looks cover all five. Most are a pill track on `secondary`, with the chosen item lifted onto `card` by `shadow.raised`. The proposal's tabs are the exception: they use an `accent` wash.

Two things share the pill look but behave differently:
- **Tabs** switch between panels.
- **A segmented choice** picks one mode of the same content.

The editor toolbars (Cover, Letter and Pages) have Bold, Italic and alignment buttons with `aria-pressed`. These are toggles and groups of toggles. They will sit in a Toolbar in the next change.

## What Changes

- **Tabs, TabsList, TabsTrigger and TabsContent**, on Radix:
  - A list of triggers. Each one shows its own panel.
  - The left and right arrow keys move between triggers, and Home and End go to the first and last.
  - The list is one Tab stop. From it, Tab goes into the open panel.
  - The panel is labelled by its trigger.
  - `activationMode` is `automatic` by default: arrowing to a trigger opens its panel. With `manual`, it waits for Enter or Space. Use `manual` where opening a panel is costly.
  - **The look:**
    - The list is a track on `secondary`, with `radius.lg`.
    - A trigger is transparent and `foreground`. A chosen trigger is on `card` with `shadow.raised`.
    - `size` is `md` (default) or `sm`. The `sm` size is for small bars like History's "Group by".
  - A list given full width spreads its triggers evenly, as the proposal's side panel needs.
  - A trigger can hold a count after its label. The count is a `Num` in the trigger's own colour, since `muted-foreground` on the `secondary` track misses 4.5:1 contrast.
- **Toggle:** a single on/off button, such as Bold. It has `aria-pressed`, and takes Button's `ghost` look and `size` values. When on, it is on `accent` with `accent-foreground`.
- **ToggleGroup and ToggleGroupItem**, on Radix:
  - **`type="single"`** picks one item, like "By section / By line". Clicking the chosen item leaves it chosen, so the group always has a value.
  - **`type="multiple"`** turns each item on or off, like Bold, Italic and Underline.
  - The arrow keys move between items, and the group is one Tab stop. A single group is read as a radio group, its chosen item as checked. A multiple group's items are read as pressed.
  - It is named with `aria-label`.
  - **`variant`:**
    - `segmented` (default) has the same track and lifted item as Tabs, so a choice beside tabs looks the same.
    - `ghost` has Toggle's look, for toolbars.
  - `size` is `md` or `sm`.
- **Storybook:** a page for each, with play tests:
  - Tabs: the arrow keys move and open, manual activation waits for Enter, and Tab goes from the list into the panel.
  - ToggleGroup single: it can't be emptied, and it's read as a radio group.
  - ToggleGroup multiple: it turns items on and off.
  - Toggle: it reports `aria-pressed`.
  - The Tabs page says when to use Tabs rather than a single ToggleGroup. Tabs show a different panel. The ToggleGroup changes how one panel is shown.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `components`: Tabs, Toggle and ToggleGroup join the components in this version. Their keyboard and naming behaviour is added to "Accessible by default".

## Impact

- **Consumers:**
  - **The Means:** the five styles above move onto these components in their own PRs against `staging`. Raw buttons go down in `check:ui`, and the legacy CSS for `.tabs`, `.segmented`, `.layout`, `.history-tabs` and `.proposal-tabs` is removed.
  - **The view bar:** it becomes Tabs, probably with `activationMode="manual"`, because opening a view can be slow. The Means' PR decides.
  - **The editor toolbars:** they wait for the Toolbar change.
  - **Storybook:** three new component pages.
  - **Figma, statusboard and ways-means.co:** none.
- **Visible values:** no tokens change. In The Means, a chosen item stays the same weight (`font-medium`), where today it turns semibold. This keeps the bar from shifting as the choice moves. The proposal's side-panel tabs change from the accent wash to the shared pill look.
- **Version:** `@ways-means/ui` goes from 0.4.2 to 0.5.0. That is a minor bump, for new components. `@ways-means/tokens` is unchanged.
