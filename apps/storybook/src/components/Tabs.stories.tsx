import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor } from "storybook/test";
import { Num, Tabs, TabsContent, TabsList, TabsTrigger, Text } from "@ways-means/ui";

// History's three panels, with the count of past jobs on the first trigger.
function History(props: { activationMode?: "automatic" | "manual"; size?: "md" | "sm" }) {
  return (
    <Tabs defaultValue="jobs" activationMode={props.activationMode} className="w-96">
      <TabsList aria-label="History" size={props.size}>
        <TabsTrigger value="jobs">
          Past jobs <Num>12</Num>
        </TabsTrigger>
        <TabsTrigger value="rates">Rates</TabsTrigger>
        <TabsTrigger value="savings">Over and under</TabsTrigger>
      </TabsList>
      <TabsContent value="jobs">
        <Text variant="hint">Twelve jobs kept for looking back.</Text>
      </TabsContent>
      <TabsContent value="rates">
        <Text variant="hint">What each line has cost, job by job.</Text>
      </TabsContent>
      <TabsContent value="savings">
        <Text variant="hint">Where jobs came in over or under their bid.</Text>
      </TabsContent>
    </Tabs>
  );
}

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  parameters: { layout: "padded" },
  render: (args) => <History activationMode={args.activationMode} />,
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const jobs = canvas.getByRole("tab", { name: /Past jobs/ });
    const rates = canvas.getByRole("tab", { name: "Rates" });
    await expect(jobs).toHaveAttribute("aria-selected", "true");
    // A click opens a panel, named by its trigger.
    await userEvent.click(rates);
    await expect(canvas.getByRole("tabpanel", { name: "Rates" })).toBeVisible();
    // The arrow keys move and open. Radix moves focus a moment after the key
    // goes down, as when a person presses it, so the key is held.
    await userEvent.keyboard("{ArrowRight>}");
    const savings = canvas.getByRole("tab", { name: "Over and under" });
    await waitFor(() => expect(savings).toHaveFocus());
    await userEvent.keyboard("{/ArrowRight}");
    await expect(savings).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Over and under" })).toBeVisible();
    // Home goes to the first.
    await userEvent.keyboard("{Home>}");
    await waitFor(() => expect(jobs).toHaveFocus());
    await userEvent.keyboard("{/Home}");
    // The list is one stop: Tab goes into the open panel.
    await userEvent.tab();
    await expect(canvas.getByRole("tabpanel", { name: /Past jobs/ })).toHaveFocus();
  },
};

// A zero-height box sits with its top on the baseline of the line it's in.
function baseline(el: HTMLElement) {
  const mark = document.createElement("span");
  mark.style.cssText = "display:inline-block;width:0;height:0";
  el.append(mark);
  const y = mark.getBoundingClientRect().top;
  mark.remove();
  return y;
}

export const Count: Story = {
  name: "A count on a trigger",
  play: async ({ canvas }) => {
    const jobs = canvas.getByRole("tab", { name: /Past jobs/ });
    const count = jobs.querySelector<HTMLElement>("[data-slot=num]")!;
    // The count is the label's size, on the label's baseline.
    await expect(getComputedStyle(count).fontSize).toBe(getComputedStyle(jobs).fontSize);
    await expect(Math.abs(baseline(count) - baseline(count.parentElement!))).toBeLessThan(0.5);
  },
};

// A panel laid out with flex is still hidden while closed, even kept mounted.
export const FlexPanels: Story = {
  name: "Panels with a display",
  render: () => (
    <Tabs defaultValue="rates" className="w-96">
      <TabsList aria-label="History">
        <TabsTrigger value="rates">Rates</TabsTrigger>
        <TabsTrigger value="savings">Over and under</TabsTrigger>
      </TabsList>
      <TabsContent value="rates" forceMount className="flex flex-col gap-2">
        <Text variant="hint">What each line has cost, job by job.</Text>
      </TabsContent>
      <TabsContent value="savings" forceMount className="flex flex-col gap-2">
        <Text variant="hint">Where jobs came in over or under their bid.</Text>
      </TabsContent>
    </Tabs>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("What each line has cost, job by job.")).toBeVisible();
    await expect(canvas.getByText("Where jobs came in over or under their bid.")).not.toBeVisible();
  },
};

export const Manual: Story = {
  name: "Opening on Enter",
  args: { activationMode: "manual" },
  play: async ({ canvas }) => {
    const jobs = canvas.getByRole("tab", { name: /Past jobs/ });
    const rates = canvas.getByRole("tab", { name: "Rates" });
    jobs.focus();
    await userEvent.keyboard("{ArrowRight>}");
    await waitFor(() => expect(rates).toHaveFocus());
    await userEvent.keyboard("{/ArrowRight}");
    // Focus moved, but the first panel is still shown until Enter.
    await expect(jobs).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: /Past jobs/ })).toBeVisible();
    await userEvent.keyboard("{Enter}");
    await expect(rates).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Rates" })).toBeVisible();
  },
};

export const Small: Story = { render: () => <History size="sm" /> };

// The proposal's side panel: the list spreads its triggers over the width.
export const FullWidth: Story = {
  name: "Full width",
  render: () => (
    <Tabs defaultValue="picked" className="w-80">
      <TabsList aria-label="Change the proposal" className="w-full">
        <TabsTrigger value="picked">Layout</TabsTrigger>
        <TabsTrigger value="look">Type & colour</TabsTrigger>
        <TabsTrigger value="details">Bid details</TabsTrigger>
      </TabsList>
      <TabsContent value="picked">
        <Text variant="hint">Which pages go in, and in what order.</Text>
      </TabsContent>
      <TabsContent value="look">
        <Text variant="hint">The typeface and colours.</Text>
      </TabsContent>
      <TabsContent value="details">
        <Text variant="hint">The firm bid, the shoot and the terms.</Text>
      </TabsContent>
    </Tabs>
  ),
};
