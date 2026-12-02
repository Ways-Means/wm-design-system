import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { X } from "lucide-react";
import { expect } from "storybook/test";
import { Button, Panel, PanelActions, PanelBody, PanelHeader, PanelTitle, ResizeHandle } from "@ways-means/ui";

function DockedPanel(props: { title: string; lines: string[] }) {
  return (
    <Panel className="flex-1">
      <PanelHeader grip>
        <PanelTitle>{props.title}</PanelTitle>
        <PanelActions>
          <Button variant="ghost" size="icon-sm" aria-label={`Hide ${props.title}`}>
            <X />
          </Button>
        </PanelActions>
      </PanelHeader>
      <PanelBody className="gap-1 px-4 pb-3">
        {props.lines.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </PanelBody>
    </Panel>
  );
}

// Fringes and Globals docked one above the other, with the edge of the dock beside them.
function Docked() {
  const [width, setWidth] = useState(280);
  return (
    <div className="flex h-80 rounded-panel border border-border">
      <div className="flex-1 p-3 text-muted-foreground">The budget</div>
      <ResizeHandle
        aria-label="Width of the panels on the right"
        value={width}
        min={220}
        max={420}
        reverse
        onValueChange={setWidth}
      />
      <div className="flex flex-col divide-y divide-border border-l border-border" style={{ width }}>
        <DockedPanel title="Fringes" lines={["Payroll taxes 18.5%", "Union P&H 21%", "Workers' comp 3.2%"]} />
        <DockedPanel title="Globals" lines={["Shoot days 3", "Prep days 2"]} />
      </div>
    </div>
  );
}

const meta = {
  title: "Components/Panel",
  component: Panel,
  parameters: { layout: "padded" },
  render: () => <Docked />,
} satisfies Meta<typeof Panel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Docked",
  play: async ({ canvas }) => {
    // Each panel is a region named by its title.
    const fringes = canvas.getByRole("region", { name: "Fringes" });
    await expect(fringes).toBeVisible();
    await expect(canvas.getByRole("region", { name: "Globals" })).toBeVisible();
    await expect(canvas.getByRole("heading", { level: 2, name: "Fringes" })).toBeVisible();
    // The grip is only a picture of one.
    await expect(fringes.querySelector("[aria-hidden=true]")).toHaveTextContent("⠿");
    await expect(canvas.getByRole("button", { name: "Hide Fringes" })).toBeVisible();
  },
};
