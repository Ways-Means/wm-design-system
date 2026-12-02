import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";
import {
  Button,
  Page,
  PageActions,
  PageBody,
  PageDescription,
  PageHeader,
  PageHeading,
  PageTitle,
} from "@ways-means/ui";

const vendors = Array.from({ length: 30 }, (_, i) => `Vendor ${i + 1}`);

// The company's vendors, a page of their own in place of the start page.
function Vendors() {
  return (
    <div className="flex h-96 flex-col rounded-panel border border-border">
      <Page>
        <PageHeader>
          <Button variant="ghost">‹ Budgets</Button>
          <PageHeading>
            <PageTitle>Vendors</PageTitle>
            <PageDescription>Everyone the company pays. A vendor added in a budget's purchase orders shows here.</PageDescription>
          </PageHeading>
          <PageActions>
            <Button>Import…</Button>
            <Button variant="primary">New vendor</Button>
          </PageActions>
        </PageHeader>
        <PageBody>
          {vendors.map((v) => (
            <div key={v}>{v}</div>
          ))}
        </PageBody>
      </Page>
    </div>
  );
}

const meta = {
  title: "Components/Page",
  component: Page,
  parameters: { layout: "padded" },
  render: () => <Vendors />,
} satisfies Meta<typeof Page>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "A list page",
  play: async ({ canvas }) => {
    const page = canvas.getByRole("main", { name: "Vendors" });
    await expect(canvas.getByRole("heading", { level: 1, name: "Vendors" })).toBeVisible();
    // The header stays at the top as the body scrolls.
    const header = page.querySelector<HTMLElement>("[data-slot=page-header]")!;
    const top = header.getBoundingClientRect().top;
    page.scrollTop = 400;
    await waitFor(() => expect(page.scrollTop).toBeGreaterThan(0));
    await expect(header.getBoundingClientRect().top).toBeCloseTo(top, 0);
    await expect(canvas.getByText("Vendor 1").getBoundingClientRect().bottom).toBeLessThan(top);
  },
};
