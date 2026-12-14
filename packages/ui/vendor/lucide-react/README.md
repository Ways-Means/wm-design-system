# lucide-react 1.75.0, vendored

The whole lucide icon set (2402 icons) as `lucide-react@1.75.0` publishes
its ESM build, copied in by `packages/ui/scripts/vendor-lucide.ts`. Don't edit
these files: run the script with a newer version instead, through a change.

Only the icons `packages/ui/src/icons.ts` exports reach `@ways-means/ui`.
To add one, export it there (see `openspec/specs/icons`).

Changed from the published files: source maps and their `sourceMappingURL`
comments are left out; the typings (`dist/lucide-react.d.ts`) sit beside the
barrel as `dist/esm/lucide-react.d.mts`; `package.json` keeps only name,
version, licence, homepage and `"sideEffects": false`.

Licence: ISC, with the MIT notice for icons derived from Feather (see LICENSE).
