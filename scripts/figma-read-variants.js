// Run through the Figma MCP's use_figma (read-only), once per component page,
// with PAGE_ID set to the page's id. It returns that page's components and
// their variant properties. Merge the `sets` from every page into one JSON
// object and pass it to compare-figma-variants.mjs with the release's
// packages/ui/dist/variants.json. See README → Releasing.
const page = await figma.getNodeByIdAsync(PAGE_ID);
await figma.setCurrentPageAsync(page);
const area = page.children.find((n) => n.name === "Components");
const sets = {};
for (const n of area.children) {
  if (n.type === "COMPONENT_SET")
    sets[n.name] = Object.fromEntries(
      Object.entries(n.componentPropertyDefinitions)
        .filter(([, d]) => d.type === "VARIANT")
        .map(([k, d]) => [k, d.variantOptions]),
    );
  else if (n.type === "COMPONENT") sets[n.name] = {};
}
return { page: page.name, sets };
