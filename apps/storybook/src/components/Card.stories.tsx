import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, userEvent } from "storybook/test";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  RadioGroup,
  RadioGroupItem,
} from "@ways-means/ui";

const meta = {
  title: "Components/Card",
  component: Card,
  parameters: { layout: "padded" },
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Tandem Bikes "Full Circle"</CardTitle>
        <CardDescription>Production · shoot 14–16 January</CardDescription>
      </CardHeader>
      <CardContent>Two scenarios, the second awarded.</CardContent>
      <CardFooter>
        <Button size="sm">Open</Button>
      </CardFooter>
    </Card>
  ),
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

const templates = [
  { name: "Commercial (AICP)", about: "AICP sections A to P, with the usual fringes" },
  { name: "Music video", about: "A short form, with crew on day rates" },
  { name: "Blank", about: "No sections or lines" },
];

// The new budget's template: each card is a label around its radio.
function Templates() {
  const [chosen, setChosen] = useState("0");
  return (
    <RadioGroup aria-label="Template" value={chosen} onValueChange={setChosen} className="w-96 gap-1.5">
      {templates.map((t, i) => (
        <Card key={t.name} asChild className="flex-row items-start gap-2.5">
          <label>
            <RadioGroupItem value={String(i)} className="mt-0.5" />
            <CardHeader>
              <CardTitle>{t.name}</CardTitle>
              <CardDescription>{t.about}</CardDescription>
            </CardHeader>
          </label>
        </Card>
      ))}
    </RadioGroup>
  );
}

export const Choice: Story = {
  name: "A choice of cards",
  render: () => <Templates />,
  play: async ({ canvas }) => {
    const cards = canvasCards(canvas.getByRole("radiogroup"));
    const chosenEdge = getComputedStyle(cards[0]).borderTopColor;
    await expect(chosenEdge).not.toBe(getComputedStyle(cards[1]).borderTopColor);
    // Clicking anywhere on a card checks its radio, and the chosen look follows.
    await userEvent.click(canvas.getByText("A short form, with crew on day rates"));
    await expect(canvas.getByRole("radio", { name: /Music video/ })).toBeChecked();
    await expect(getComputedStyle(cards[1]).borderTopColor).toBe(chosenEdge);
    await expect(getComputedStyle(cards[0]).borderTopColor).not.toBe(chosenEdge);
  },
};

function canvasCards(group: HTMLElement) {
  return Array.from(group.querySelectorAll<HTMLElement>("[data-slot=card]"));
}
